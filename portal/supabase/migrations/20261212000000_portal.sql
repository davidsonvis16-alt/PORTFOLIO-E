-- Tessy client portal: one developer per client, one chat per client.
-- Runs on the same Supabase project as tessy.co.ke. It extends the
-- existing public.profiles table (full_name, phone, business) instead of
-- replacing it, so the site's /account page keeps working.
-- Paste into Supabase → SQL Editor and run once. Safe to re-run.

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text,
  created_at timestamptz not null default now()
);

alter table public.profiles add column if not exists avatar_url text;
alter table public.profiles add column if not exists role text not null default 'client';
alter table public.profiles add column if not exists last_seen_at timestamptz;
alter table public.profiles drop constraint if exists profiles_role_check;
alter table public.profiles add constraint profiles_role_check check (role in ('client', 'developer', 'admin'));

create table if not exists public.clients (
  profile_id uuid primary key references public.profiles on delete cascade,
  assigned_dev_id uuid references public.profiles on delete set null,
  company_name text,
  created_at timestamptz not null default now()
);
create index if not exists clients_assigned_dev_idx on public.clients (assigned_dev_id);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients (profile_id) on delete cascade,
  sender_id uuid not null references public.profiles on delete cascade,
  body text not null default '' check (char_length(body) <= 4000),
  attachment_path text,
  read_at timestamptz,
  created_at timestamptz not null default now(),
  constraint messages_not_empty check (char_length(body) > 0 or attachment_path is not null)
);
create index if not exists messages_client_created_idx on public.messages (client_id, created_at);
create index if not exists messages_unread_idx on public.messages (client_id) where read_at is null;

-- When we last emailed someone about unread messages in a chat, so a burst
-- of messages sends one email, not ten. Written only by the server.
create table if not exists public.chat_alerts (
  recipient_id uuid not null references public.profiles on delete cascade,
  client_id uuid not null references public.clients (profile_id) on delete cascade,
  last_sent_at timestamptz not null default now(),
  primary key (recipient_id, client_id)
);

-- ---------------------------------------------------------------------------
-- Helpers (SECURITY DEFINER so policies don't recurse through each other)
-- ---------------------------------------------------------------------------

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- May the signed-in user read and write this client's chat?
create or replace function public.can_access_chat(p_client uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select auth.uid() is not null and (
    auth.uid() = p_client
    or public.is_admin()
    or exists (select 1 from public.clients c where c.profile_id = p_client and c.assigned_dev_id = auth.uid())
  );
$$;

-- May the signed-in user see this profile? Themselves, their developer,
-- their clients; admin sees everyone.
create or replace function public.can_see_profile(p_profile uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select auth.uid() is not null and (
    auth.uid() = p_profile
    or public.is_admin()
    or exists (select 1 from public.clients c where c.profile_id = auth.uid() and c.assigned_dev_id = p_profile)
    or exists (select 1 from public.clients c where c.profile_id = p_profile and c.assigned_dev_id = auth.uid())
  );
$$;

-- The developer with the fewest clients (ties: the longest-serving).
create or replace function public.least_busy_developer() returns uuid
language sql stable security definer set search_path = public as $$
  select p.id
  from public.profiles p
  left join public.clients c on c.assigned_dev_id = p.id
  where p.role = 'developer'
  group by p.id, p.created_at
  order by count(c.profile_id), p.created_at
  limit 1;
$$;

revoke all on function public.least_busy_developer() from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- Sign-up: profile (role client) + clients row, auto-assigned
-- ---------------------------------------------------------------------------

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, phone, business, role)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'phone',
    new.raw_user_meta_data->>'business',
    'client'
  )
  on conflict (id) do nothing;

  insert into public.clients (profile_id, company_name, assigned_dev_id)
  values (new.id, coalesce(new.raw_user_meta_data->>'company_name', new.raw_user_meta_data->>'business'), public.least_busy_developer())
  on conflict (profile_id) do nothing;

  return new;
end $$;

-- The site's schema.sql created profiles.phone and .business; make sure they
-- exist even on a fresh project so the function above compiles.
alter table public.profiles add column if not exists phone text;
alter table public.profiles add column if not exists business text;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Existing accounts from the site become clients too.
insert into public.clients (profile_id, company_name, assigned_dev_id)
select p.id, p.business, public.least_busy_developer()
from public.profiles p
where p.role = 'client'
on conflict (profile_id) do nothing;

-- ---------------------------------------------------------------------------
-- Guards: nobody changes their own role; only admin moves a client
-- ---------------------------------------------------------------------------

create or replace function public.guard_profile_role() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.role is distinct from old.role and auth.role() <> 'service_role' and not public.is_admin() then
    raise exception 'Only an admin can change roles';
  end if;
  return new;
end $$;

drop trigger if exists profiles_guard_role on public.profiles;
create trigger profiles_guard_role before update on public.profiles
  for each row execute function public.guard_profile_role();

create or replace function public.guard_client_assignment() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.assigned_dev_id is distinct from old.assigned_dev_id and auth.role() <> 'service_role' and not public.is_admin() then
    raise exception 'Only an admin can assign developers';
  end if;
  if new.assigned_dev_id is not null and not exists (select 1 from public.profiles where id = new.assigned_dev_id and role = 'developer') then
    raise exception 'Assigned user is not a developer';
  end if;
  if new.profile_id is distinct from old.profile_id then
    raise exception 'profile_id cannot change';
  end if;
  return new;
end $$;

drop trigger if exists clients_guard_assignment on public.clients;
create trigger clients_guard_assignment before update on public.clients
  for each row execute function public.guard_client_assignment();

-- Staff aren't clients: when someone becomes a developer or admin, their
-- client chat goes (with its messages), so they can't end up messaging themselves.
create or replace function public.drop_staff_client_row() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.role <> 'client' then
    delete from public.clients where profile_id = new.id;
  end if;
  return new;
end $$;

drop trigger if exists profiles_drop_staff_client on public.profiles;
create trigger profiles_drop_staff_client after update of role on public.profiles
  for each row execute function public.drop_staff_client_row();

delete from public.clients c using public.profiles p where p.id = c.profile_id and p.role <> 'client';

-- ---------------------------------------------------------------------------
-- Row level security
-- ---------------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.clients enable row level security;
alter table public.messages enable row level security;
alter table public.chat_alerts enable row level security; -- no policies: server only

-- profiles
drop policy if exists "own profile" on public.profiles;
drop policy if exists "profiles: read related" on public.profiles;
create policy "profiles: read related" on public.profiles
  for select to authenticated using (public.can_see_profile(id));

drop policy if exists "update own profile" on public.profiles;
drop policy if exists "profiles: update own" on public.profiles;
create policy "profiles: update own" on public.profiles
  for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "profiles: admin updates" on public.profiles;
create policy "profiles: admin updates" on public.profiles
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

-- clients
drop policy if exists "clients: read" on public.clients;
create policy "clients: read" on public.clients
  for select to authenticated using (profile_id = auth.uid() or assigned_dev_id = auth.uid() or public.is_admin());

drop policy if exists "clients: client edits own" on public.clients;
create policy "clients: client edits own" on public.clients
  for update to authenticated using (profile_id = auth.uid()) with check (profile_id = auth.uid());

drop policy if exists "clients: admin edits" on public.clients;
create policy "clients: admin edits" on public.clients
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

-- messages
drop policy if exists "messages: read" on public.messages;
create policy "messages: read" on public.messages
  for select to authenticated using (public.can_access_chat(client_id));

drop policy if exists "messages: send" on public.messages;
create policy "messages: send" on public.messages
  for insert to authenticated with check (
    sender_id = auth.uid()
    and public.can_access_chat(client_id)
    and read_at is null
  );

-- Only the recipient side marks as read: the client marks the team's
-- messages, the developer/admin marks the client's.
drop policy if exists "messages: mark read" on public.messages;
create policy "messages: mark read" on public.messages
  for update to authenticated
  using (
    public.can_access_chat(client_id)
    and (
      (auth.uid() = client_id and sender_id <> client_id)
      or (auth.uid() <> client_id and sender_id = client_id)
    )
  )
  with check (public.can_access_chat(client_id));

-- …and only the read_at column.
revoke update on public.messages from authenticated, anon;
grant update (read_at) on public.messages to authenticated;
revoke insert on public.messages from anon;

-- ---------------------------------------------------------------------------
-- Privileges. Newer Supabase projects don't grant these by default; without
-- them RLS never even runs and every read comes back empty.
-- ---------------------------------------------------------------------------

grant usage on schema public to anon, authenticated, service_role;
grant select, update on public.profiles to authenticated;
grant select, update on public.clients to authenticated;
grant select, insert on public.messages to authenticated;
grant all on public.profiles, public.clients, public.messages, public.chat_alerts to service_role;
grant execute on function public.is_admin(), public.can_access_chat(uuid), public.can_see_profile(uuid), public.chat_folder_client(text) to authenticated, service_role;
grant execute on function public.least_busy_developer() to service_role;

-- ---------------------------------------------------------------------------
-- Realtime
-- ---------------------------------------------------------------------------

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'messages'
  ) then
    alter publication supabase_realtime add table public.messages;
  end if;
end $$;

-- ---------------------------------------------------------------------------
-- Storage: private "chat-files", path = <client_id>/<random>-<file name>
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('chat-files', 'chat-files', false, 10485760,
        array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'application/pdf'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

create or replace function public.chat_folder_client(p_name text) returns uuid
language plpgsql immutable as $$
begin
  return (storage.foldername(p_name))[1]::uuid;
exception when others then
  return null;
end $$;

drop policy if exists "chat-files: read" on storage.objects;
create policy "chat-files: read" on storage.objects
  for select to authenticated
  using (bucket_id = 'chat-files' and public.can_access_chat(public.chat_folder_client(name)));

drop policy if exists "chat-files: upload" on storage.objects;
create policy "chat-files: upload" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'chat-files' and owner_id = auth.uid()::text and public.can_access_chat(public.chat_folder_client(name)));

-- ---------------------------------------------------------------------------
-- Make yourself admin (once, with your own email):
--   update public.profiles set role = 'admin'
--   where id = (select id from auth.users where email = 'you@example.com');
--   delete from public.clients where profile_id = (select id from auth.users where email = 'you@example.com');
-- ---------------------------------------------------------------------------
