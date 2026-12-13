// Supabase types for the portal's tables. Regenerate after any schema change:
//   npx supabase gen types typescript --project-id onxinxnfqsrnryuaabxe --schema public > src/lib/database.types.ts
// (Kept in the generator's shape so the regenerated file drops straight in.)

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          avatar_url: string | null;
          role: "client" | "developer" | "admin";
          phone: string | null;
          business: string | null;
          last_seen_at: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          avatar_url?: string | null;
          role?: "client" | "developer" | "admin";
          phone?: string | null;
          business?: string | null;
          last_seen_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          role?: "client" | "developer" | "admin";
          phone?: string | null;
          business?: string | null;
          last_seen_at?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      clients: {
        Row: {
          profile_id: string;
          assigned_dev_id: string | null;
          company_name: string | null;
          created_at: string;
        };
        Insert: {
          profile_id: string;
          assigned_dev_id?: string | null;
          company_name?: string | null;
          created_at?: string;
        };
        Update: {
          profile_id?: string;
          assigned_dev_id?: string | null;
          company_name?: string | null;
          created_at?: string;
        };
        Relationships: [
          { foreignKeyName: "clients_profile_id_fkey"; columns: ["profile_id"]; isOneToOne: true; referencedRelation: "profiles"; referencedColumns: ["id"] },
          { foreignKeyName: "clients_assigned_dev_id_fkey"; columns: ["assigned_dev_id"]; isOneToOne: false; referencedRelation: "profiles"; referencedColumns: ["id"] },
        ];
      };
      messages: {
        Row: {
          id: string;
          client_id: string;
          sender_id: string;
          body: string;
          attachment_path: string | null;
          read_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          client_id: string;
          sender_id: string;
          body?: string;
          attachment_path?: string | null;
          read_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          client_id?: string;
          sender_id?: string;
          body?: string;
          attachment_path?: string | null;
          read_at?: string | null;
          created_at?: string;
        };
        Relationships: [
          { foreignKeyName: "messages_client_id_fkey"; columns: ["client_id"]; isOneToOne: false; referencedRelation: "clients"; referencedColumns: ["profile_id"] },
          { foreignKeyName: "messages_sender_id_fkey"; columns: ["sender_id"]; isOneToOne: false; referencedRelation: "profiles"; referencedColumns: ["id"] },
        ];
      };
      chat_alerts: {
        Row: { recipient_id: string; client_id: string; last_sent_at: string };
        Insert: { recipient_id: string; client_id: string; last_sent_at?: string };
        Update: { recipient_id?: string; client_id?: string; last_sent_at?: string };
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: {
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean };
      can_access_chat: { Args: { p_client: string }; Returns: boolean };
      can_see_profile: { Args: { p_profile: string }; Returns: boolean };
      least_busy_developer: { Args: Record<PropertyKey, never>; Returns: string | null };
    };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};

type PublicSchema = Database["public"];
export type Tables<T extends keyof PublicSchema["Tables"]> = PublicSchema["Tables"][T]["Row"];
export type TablesInsert<T extends keyof PublicSchema["Tables"]> = PublicSchema["Tables"][T]["Insert"];
export type TablesUpdate<T extends keyof PublicSchema["Tables"]> = PublicSchema["Tables"][T]["Update"];

export type Profile = Tables<"profiles">;
export type Role = Profile["role"];
export type Client = Tables<"clients">;
export type Message = Tables<"messages">;
