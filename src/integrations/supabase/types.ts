export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      chat_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          role: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: []
      }
      focus_sessions: {
        Row: {
          completed: boolean
          created_at: string
          id: string
          minutes: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed?: boolean
          created_at?: string
          id?: string
          minutes: number
          user_id: string
        }
        Update: {
          completed?: boolean
          created_at?: string
          id?: string
          minutes?: number
          user_id?: string
        }
        Relationships: []
      }
      group_members: {
        Row: {
          group_id: string
          id: string
          joined_at: string
          last_xp_sync_at: string
          user_id: string
          xp_contributed: number
        }
        ComputedFields: never
        Insert: {
          group_id: string
          id?: string
          joined_at?: string
          last_xp_sync_at?: string
          user_id: string
          xp_contributed?: number
        }
        Update: {
          group_id?: string
          id?: string
          joined_at?: string
          last_xp_sync_at?: string
          user_id?: string
          xp_contributed?: number
        }
        Relationships: [
          {
            foreignKeyName: "group_members_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "study_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      habit_logs: {
        Row: {
          created_at: string
          habit_id: string
          id: string
          log_date: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          habit_id: string
          id?: string
          log_date?: string
          user_id: string
        }
        Update: {
          created_at?: string
          habit_id?: string
          id?: string
          log_date?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "habit_logs_habit_id_fkey"
            columns: ["habit_id"]
            isOneToOne: false
            referencedRelation: "habits"
            referencedColumns: ["id"]
          },
        ]
      }
      habits: {
        Row: {
          active: boolean
          created_at: string
          emoji: string | null
          id: string
          is_preset: boolean
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          emoji?: string | null
          id?: string
          is_preset?: boolean
          name: string
          user_id: string
        }
        Update: {
          active?: boolean
          created_at?: string
          emoji?: string | null
          id?: string
          is_preset?: boolean
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      ip_rate_limits: {
        Row: {
          bucket: string
          count: number
          id: string
          ip_hash: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          bucket: string
          count?: number
          id?: string
          ip_hash: string
          window_start?: string
        }
        Update: {
          bucket?: string
          count?: number
          id?: string
          ip_hash?: string
          window_start?: string
        }
        Relationships: []
      }
      override_audit: {
        Row: {
          case_id: string
          data: NonNullable<Json>
          hash: string
          prev_hash: string
          seq: number
          ts: number
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          case_id?: string
          data?: NonNullable<Json>
          hash: string
          prev_hash: string
          seq?: number
          ts: number
          type: string
          user_id?: string
        }
        Update: {
          case_id?: string
          data?: NonNullable<Json>
          hash?: string
          prev_hash?: string
          seq?: number
          ts?: number
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          email: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          email?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      rate_limits: {
        Row: {
          bucket: string
          count: number
          id: string
          user_id: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          bucket: string
          count?: number
          id?: string
          user_id: string
          window_start?: string
        }
        Update: {
          bucket?: string
          count?: number
          id?: string
          user_id?: string
          window_start?: string
        }
        Relationships: []
      }
      screening_cases: {
        Row: {
          appealed_at: string | null
          approval: Json | null
          categories: string[]
          content_hash: string
          created_at: string
          decision: Json | null
          excerpt: string | null
          id: string
          internal_reasons: string[]
          justification: string | null
          kind: string
          manual_review: boolean
          mode: string
          profile: string
          status: string
          updated_at: string
          user_id: string
          verdict: string
        }
        ComputedFields: never
        Insert: {
          appealed_at?: string | null
          approval?: Json | null
          categories?: string[]
          content_hash: string
          created_at?: string
          decision?: Json | null
          excerpt?: string | null
          id?: string
          internal_reasons?: string[]
          justification?: string | null
          kind: string
          manual_review?: boolean
          mode: string
          profile: string
          status?: string
          updated_at?: string
          user_id: string
          verdict: string
        }
        Update: {
          appealed_at?: string | null
          approval?: Json | null
          categories?: string[]
          content_hash?: string
          created_at?: string
          decision?: Json | null
          excerpt?: string | null
          id?: string
          internal_reasons?: string[]
          justification?: string | null
          kind?: string
          manual_review?: boolean
          mode?: string
          profile?: string
          status?: string
          updated_at?: string
          user_id?: string
          verdict?: string
        }
        Relationships: []
      }
      screening_pdf_receipts: {
        Row: {
          consumed_at: string | null
          created_at: string
          expires_at: string
          extracted_text_hash: string | null
          id: string
          pdf_hash: string
          source_hash: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          consumed_at?: string | null
          created_at?: string
          expires_at: string
          extracted_text_hash?: string | null
          id?: string
          pdf_hash: string
          source_hash: string
          user_id: string
        }
        Update: {
          consumed_at?: string | null
          created_at?: string
          expires_at?: string
          extracted_text_hash?: string | null
          id?: string
          pdf_hash?: string
          source_hash?: string
          user_id?: string
        }
        Relationships: []
      }
      study_groups: {
        Row: {
          created_at: string
          id: string
          join_code: string
          name: string
          owner_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          join_code: string
          name: string
          owner_id: string
        }
        Update: {
          created_at?: string
          id?: string
          join_code?: string
          name?: string
          owner_id?: string
        }
        Relationships: []
      }
      study_kits: {
        Row: {
          created_at: string
          id: string
          materials: NonNullable<Json>
          source_type: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          materials: NonNullable<Json>
          source_type?: string
          title: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          materials?: NonNullable<Json>
          source_type?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      append_override_audit: {
        Args: {
          p_case_id: string
          p_data: Json
          p_type: string
          p_user_id: string
        }
        Returns: number
      }
      consume_ip_rate_limit: {
        Args: {
          _bucket: string
          _ip_hash: string
          _max: number
          _window_seconds: number
        }
        Returns: boolean
      }
      consume_rate_limit: {
        Args: { _bucket: string; _max: number; _window_seconds: number }
        Returns: boolean
      }
      consume_screening_pdf_receipt: {
        Args: {
          p_id: string
          p_pdf_hash: string
          p_source_hash: string
          p_user_id: string
        }
        Returns: boolean
      }
      decide_screening_case: {
        Args: {
          p_approval?: Json
          p_case_id: string
          p_decision: string
          p_note: string
          p_reviewer_id: string
        }
        Returns: Json
      }
      file_screening_appeal: {
        Args: {
          p_auto_approval?: Json
          p_case_id: string
          p_justification: string
          p_user_id: string
        }
        Returns: Json
      }
      is_group_member: {
        Args: { _group_id: string; _user_id: string }
        Returns: boolean
      }
      redeem_screening_case: {
        Args: { p_case_id: string; p_user_id: string }
        Returns: boolean
      }
      sync_group_xp: {
        Args: { _group_id: string; _user_id: string }
        Returns: number
      }
      verify_override_audit: { Args: Record<PropertyKey, never>; Returns: Json }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
