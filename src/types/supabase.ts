export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          role: "donor" | "recipient" | "volunteer";
          name: string | null;
          organization_type: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          role?: "donor" | "recipient" | "volunteer";
          name?: string | null;
          organization_type?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          role?: "donor" | "recipient" | "volunteer";
          name?: string | null;
          organization_type?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      donations: {
        Row: {
          id: string;
          donor_id: string;
          name: string;
          phone: string;
          address: string;
          pin_code: string;
          food_description: string;
          quantity: string;
          expiry_time: string;
          pickup_instructions: string | null;
          images: string[] | null;
          status: "available" | "claimed" | "completed";
          claimed_by: string | null;
          claimed_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          donor_id: string;
          name: string;
          phone: string;
          address: string;
          pin_code: string;
          food_description: string;
          quantity: string;
          expiry_time: string;
          pickup_instructions?: string | null;
          images?: string[] | null;
          status?: "available" | "claimed" | "completed";
          claimed_by?: string | null;
          claimed_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          donor_id?: string;
          name?: string;
          phone?: string;
          address?: string;
          pin_code?: string;
          food_description?: string;
          quantity?: string;
          expiry_time?: string;
          pickup_instructions?: string | null;
          images?: string[] | null;
          status?: "available" | "claimed" | "completed";
          claimed_by?: string | null;
          claimed_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
}
