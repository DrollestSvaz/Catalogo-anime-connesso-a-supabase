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
    PostgrestVersion: "14.18"
  }
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      anime: {
        Row: {
          commento: string | null
          formato: Database["public"]["Enums"]["anime_formato"]
          id_anime: number
          id_opera: number | null
          "Immagine-Position": string | null
          specificazione: string | null
          stato: Database["public"]["Enums"]["anime_stato"]
          studio: number | null
          voto: number | null
        }
        Insert: {
          commento?: string | null
          formato?: Database["public"]["Enums"]["anime_formato"]
          id_anime?: number
          id_opera?: number | null
          "Immagine-Position"?: string | null
          specificazione?: string | null
          stato?: Database["public"]["Enums"]["anime_stato"]
          studio?: number | null
          voto?: number | null
        }
        Update: {
          commento?: string | null
          formato?: Database["public"]["Enums"]["anime_formato"]
          id_anime?: number
          id_opera?: number | null
          "Immagine-Position"?: string | null
          specificazione?: string | null
          stato?: Database["public"]["Enums"]["anime_stato"]
          studio?: number | null
          voto?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "anime_visti_opere_fk"
            columns: ["id_opera"]
            isOneToOne: false
            referencedRelation: "opere"
            referencedColumns: ["id_opera"]
          },
          {
            foreignKeyName: "anime_visti_studi_di_animazione_fk"
            columns: ["studio"]
            isOneToOne: false
            referencedRelation: "studi_di_animazione"
            referencedColumns: ["id_studio"]
          },
        ]
      }
      autori: {
        Row: {
          cognome: string | null
          id_autore: number
          nome: string | null
          "Nome_d'arte": string | null
        }
        Insert: {
          cognome?: string | null
          id_autore?: number
          nome?: string | null
          "Nome_d'arte"?: string | null
        }
        Update: {
          cognome?: string | null
          id_autore?: number
          nome?: string | null
          "Nome_d'arte"?: string | null
        }
        Relationships: []
      }
      generi: {
        Row: {
          id_genere: number
          nome: string
        }
        Insert: {
          id_genere?: number
          nome: string
        }
        Update: {
          id_genere?: number
          nome?: string
        }
        Relationships: []
      }
      manga: {
        Row: {
          autore: number | null
          id_manga: number
          id_opera: number
          stato: Database["public"]["Enums"]["manga_stato"]
          stato_manga: Database["public"]["Enums"]["manga_stato_manga"]
          target: Database["public"]["Enums"]["manga_target"]
          titolo_extra: string | null
        }
        Insert: {
          autore?: number | null
          id_manga?: number
          id_opera: number
          stato?: Database["public"]["Enums"]["manga_stato"]
          stato_manga?: Database["public"]["Enums"]["manga_stato_manga"]
          target: Database["public"]["Enums"]["manga_target"]
          titolo_extra?: string | null
        }
        Update: {
          autore?: number | null
          id_manga?: number
          id_opera?: number
          stato?: Database["public"]["Enums"]["manga_stato"]
          stato_manga?: Database["public"]["Enums"]["manga_stato_manga"]
          target?: Database["public"]["Enums"]["manga_target"]
          titolo_extra?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "manga_letti_autori_fk"
            columns: ["autore"]
            isOneToOne: false
            referencedRelation: "autori"
            referencedColumns: ["id_autore"]
          },
          {
            foreignKeyName: "manga_letti_opere_fk"
            columns: ["id_opera"]
            isOneToOne: false
            referencedRelation: "opere"
            referencedColumns: ["id_opera"]
          },
        ]
      }
      opere: {
        Row: {
          id_opera: number
          titolo_originale: string
        }
        Insert: {
          id_opera?: number
          titolo_originale: string
        }
        Update: {
          id_opera?: number
          titolo_originale?: string
        }
        Relationships: []
      }
      opere_generi: {
        Row: {
          id_genere: number
          id_opera: number
        }
        Insert: {
          id_genere: number
          id_opera: number
        }
        Update: {
          id_genere?: number
          id_opera?: number
        }
        Relationships: [
          {
            foreignKeyName: "opere_generi_generi_fk"
            columns: ["id_genere"]
            isOneToOne: false
            referencedRelation: "generi"
            referencedColumns: ["id_genere"]
          },
          {
            foreignKeyName: "opere_generi_opere_fk"
            columns: ["id_opera"]
            isOneToOne: false
            referencedRelation: "opere"
            referencedColumns: ["id_opera"]
          },
        ]
      }
      studi_di_animazione: {
        Row: {
          id_studio: number
          nome_studio: string
        }
        Insert: {
          id_studio?: number
          nome_studio: string
        }
        Update: {
          id_studio?: number
          nome_studio?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      anime_formato: "TV" | "OVA" | "Movie" | "Special" | "ONA"
      anime_stato: "Planning" | "Watching" | "Completed" | "Dropped"
      manga_stato: "Planning" | "Reading" | "Completed" | "Dropped"
      manga_stato_manga: "In corso" | "Finito" | "Cancellato"
      manga_target: "Shonen" | "Shojo" | "Seinen"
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
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      anime_formato: ["TV", "OVA", "Movie", "Special", "ONA"],
      anime_stato: ["Planning", "Watching", "Completed", "Dropped"],
      manga_stato: ["Planning", "Reading", "Completed", "Dropped"],
      manga_stato_manga: ["In corso", "Finito", "Cancellato"],
      manga_target: ["Shonen", "Shojo", "Seinen"],
    },
  },
} as const
