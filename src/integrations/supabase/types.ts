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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      authors: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          id: string
          name: string
          role: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          id?: string
          name: string
          role?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          id?: string
          name?: string
          role?: string | null
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          author: string | null
          category: string
          content: string
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          id: string
          published: boolean | null
          read_time: string | null
          slug: string
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          category?: string
          content: string
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          id?: string
          published?: boolean | null
          read_time?: string | null
          slug: string
          title: string
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          category?: string
          content?: string
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          id?: string
          published?: boolean | null
          read_time?: string | null
          slug?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      deck_requests: {
        Row: {
          company: string
          created_at: string
          email: string
          full_name: string
          id: string
          partnership_interest: string | null
          role: string | null
        }
        ComputedFields: never
        Insert: {
          company: string
          created_at?: string
          email: string
          full_name: string
          id?: string
          partnership_interest?: string | null
          role?: string | null
        }
        Update: {
          company?: string
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          partnership_interest?: string | null
          role?: string | null
        }
        Relationships: []
      }
      diagnostic_leads: {
        Row: {
          annual_revenue: string | null
          business_model: string | null
          capital_needs: string | null
          capital_use_plan: string[] | null
          challenge: string | null
          challenges: string[] | null
          company_name: string
          created_at: string | null
          decision_role: string | null
          email: string
          full_name: string | null
          geographic_market: string | null
          growth_stage: string | null
          id: string
          industry: string | null
          long_term_ambition: string | null
          phone: string | null
          startup_category: string | null
          team_size: string | null
          technologies: string[] | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          annual_revenue?: string | null
          business_model?: string | null
          capital_needs?: string | null
          capital_use_plan?: string[] | null
          challenge?: string | null
          challenges?: string[] | null
          company_name: string
          created_at?: string | null
          decision_role?: string | null
          email: string
          full_name?: string | null
          geographic_market?: string | null
          growth_stage?: string | null
          id?: string
          industry?: string | null
          long_term_ambition?: string | null
          phone?: string | null
          startup_category?: string | null
          team_size?: string | null
          technologies?: string[] | null
          website?: string | null
        }
        Update: {
          annual_revenue?: string | null
          business_model?: string | null
          capital_needs?: string | null
          capital_use_plan?: string[] | null
          challenge?: string | null
          challenges?: string[] | null
          company_name?: string
          created_at?: string | null
          decision_role?: string | null
          email?: string
          full_name?: string | null
          geographic_market?: string | null
          growth_stage?: string | null
          id?: string
          industry?: string | null
          long_term_ambition?: string | null
          phone?: string | null
          startup_category?: string | null
          team_size?: string | null
          technologies?: string[] | null
          website?: string | null
        }
        Relationships: []
      }
      enquiries: {
        Row: {
          calculator_data: Json | null
          created_at: string
          email: string
          id: string
          message: string | null
          name: string
          phone: string | null
          pillar_interest: string | null
        }
        ComputedFields: never
        Insert: {
          calculator_data?: Json | null
          created_at?: string
          email: string
          id?: string
          message?: string | null
          name: string
          phone?: string | null
          pillar_interest?: string | null
        }
        Update: {
          calculator_data?: Json | null
          created_at?: string
          email?: string
          id?: string
          message?: string | null
          name?: string
          phone?: string | null
          pillar_interest?: string | null
        }
        Relationships: []
      }
      leads: {
        Row: {
          challenge: string | null
          company: string
          created_at: string | null
          details: string | null
          email: string
          full_name: string
          id: string
          source: string | null
        }
        ComputedFields: never
        Insert: {
          challenge?: string | null
          company: string
          created_at?: string | null
          details?: string | null
          email: string
          full_name: string
          id?: string
          source?: string | null
        }
        Update: {
          challenge?: string | null
          company?: string
          created_at?: string | null
          details?: string | null
          email?: string
          full_name?: string
          id?: string
          source?: string | null
        }
        Relationships: []
      }
      posts: {
        Row: {
          author_id: string | null
          category: string
          content: string
          cover_image_url: string | null
          created_at: string
          excerpt: string | null
          id: string
          lang: string
          published_at: string | null
          seo_description: string | null
          seo_title: string | null
          slug: string
          status: string
          tags: string[]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          category?: string
          content?: string
          cover_image_url?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          lang?: string
          published_at?: string | null
          seo_description?: string | null
          seo_title?: string | null
          slug: string
          status?: string
          tags?: string[]
          title: string
          updated_at?: string
        }
        Update: {
          author_id?: string | null
          category?: string
          content?: string
          cover_image_url?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          lang?: string
          published_at?: string | null
          seo_description?: string | null
          seo_title?: string | null
          slug?: string
          status?: string
          tags?: string[]
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "posts_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "authors"
            referencedColumns: ["id"]
          },
        ]
      }
      startup_applications: {
        Row: {
          created_at: string | null
          description: string | null
          email: string
          founder_name: string
          funding_stage: string | null
          id: string
          industry: string
          pitch_deck_url: string | null
          startup_name: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          email: string
          founder_name: string
          funding_stage?: string | null
          id?: string
          industry: string
          pitch_deck_url?: string | null
          startup_name: string
          website?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          email?: string
          founder_name?: string
          funding_stage?: string | null
          id?: string
          industry?: string
          pitch_deck_url?: string | null
          startup_name?: string
          website?: string | null
        }
        Relationships: []
      }
      tour_bookings: {
        Row: {
          company: string | null
          created_at: string
          email: string
          id: string
          language: string
          name: string
          notes: string | null
          phone: string | null
          visit_date: string
          visit_time: string
          visitors: number
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          created_at?: string
          email: string
          id?: string
          language?: string
          name: string
          notes?: string | null
          phone?: string | null
          visit_date: string
          visit_time: string
          visitors?: number
        }
        Update: {
          company?: string | null
          created_at?: string
          email?: string
          id?: string
          language?: string
          name?: string
          notes?: string | null
          phone?: string | null
          visit_date?: string
          visit_time?: string
          visitors?: number
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vault_access: {
        Row: {
          created_at: string | null
          email: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email: string
          id?: string
        }
        Update: {
          created_at?: string | null
          email?: string
          id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      check_vault_email: { Args: { p_email: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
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
    Enums: {
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
