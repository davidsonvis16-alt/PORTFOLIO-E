import { initials } from "@/lib/format";

// A person's photo from avatar_url; their initials until they add one.
export function Avatar({ name, url, size = 44, online }: { name: string | null; url: string | null; size?: number; online?: boolean }) {
  return (
    <span className="relative inline-block shrink-0" style={{ width: size, height: size }}>
      {url ? (
        // eslint-disable-next-line @next/next/no-img-element -- avatars live in Supabase Storage or anywhere the admin points
        <img src={url} alt="" width={size} height={size} className="h-full w-full rounded-full object-cover" />
      ) : (
        <span className="grid h-full w-full place-items-center rounded-full bg-ink font-display font-extrabold text-white" style={{ fontSize: size * 0.36 }} aria-hidden="true">
          {initials(name)}
        </span>
      )}
      {online !== undefined && (
        <span
          className={`absolute right-0 bottom-0 block rounded-full ring-2 ring-white ${online ? "bg-online" : "bg-faint"}`}
          style={{ width: size * 0.26, height: size * 0.26 }}
          aria-label={online ? "Online" : "Offline"}
          role="img"
        />
      )}
    </span>
  );
}
