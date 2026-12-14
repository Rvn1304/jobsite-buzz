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
            jobs: {
                Row: {
                    id: string
                    title: string
                    description: string
                    employment_type: "FULL_TIME" | "PART_TIME" | "CONTRACTOR" | "TEMPORARY" | "INTERN"
                    company_name: string
                    company_website: string | null
                    company_logo: string | null
                    address_locality: string
                    address_region: string | null
                    address_country: string
                    is_remote: boolean | null
                    salary_min: number | null
                    salary_max: number | null
                    salary_currency: string | null
                    salary_unit: "HOUR" | "DAY" | "WEEK" | "MONTH" | "YEAR" | null
                    valid_through: string | null
                    qr_code: string | null
                    created_by: string
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    title: string
                    description: string
                    employment_type?: "FULL_TIME" | "PART_TIME" | "CONTRACTOR" | "TEMPORARY" | "INTERN"
                    company_name: string
                    company_website?: string | null
                    company_logo?: string | null
                    address_locality: string
                    address_region?: string | null
                    address_country?: string
                    is_remote?: boolean | null
                    salary_min?: number | null
                    salary_max?: number | null
                    salary_currency?: string | null
                    salary_unit?: "HOUR" | "DAY" | "WEEK" | "MONTH" | "YEAR" | null
                    valid_through?: string | null
                    qr_code?: string | null
                    created_by: string
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    title?: string
                    description?: string
                    employment_type?: "FULL_TIME" | "PART_TIME" | "CONTRACTOR" | "TEMPORARY" | "INTERN"
                    company_name?: string
                    company_website?: string | null
                    company_logo?: string | null
                    address_locality?: string
                    address_region?: string | null
                    address_country?: string
                    is_remote?: boolean | null
                    salary_min?: number | null
                    salary_max?: number | null
                    salary_currency?: string | null
                    salary_unit?: "HOUR" | "DAY" | "WEEK" | "MONTH" | "YEAR" | null
                    valid_through?: string | null
                    qr_code?: string | null
                    created_by?: string
                    created_at?: string
                    updated_at?: string
                }
                Relationships: [
                    {
                        foreignKeyName: "jobs_created_by_fkey"
                        columns: ["created_by"]
                        referencedRelation: "profiles"
                        referencedColumns: ["id"]
                    }
                ]
            }
            profiles: {
                Row: {
                    id: string
                    email: string
                    full_name: string | null
                    company_name: string | null
                    role: "user" | "recruiter"
                    is_premium: boolean
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id: string
                    email: string
                    full_name?: string | null
                    company_name?: string | null
                    role?: "user" | "recruiter"
                    is_premium?: boolean
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    email?: string
                    full_name?: string | null
                    company_name?: string | null
                    role?: "user" | "recruiter"
                    is_premium?: boolean
                    created_at?: string
                    updated_at?: string
                }
                Relationships: [
                    {
                        foreignKeyName: "profiles_id_fkey"
                        columns: ["id"]
                        referencedRelation: "users"
                        referencedColumns: ["id"]
                    }
                ]
            }
            users: {
                Row: {
                    id: string
                    role: string | null
                    created_at: string | null
                }
                Insert: {
                    id: string
                    role?: string | null
                    created_at?: string | null
                }
                Update: {
                    id?: string
                    role?: string | null
                    created_at?: string | null
                }
                Relationships: []
            }
            profiles_candidate: {
                Row: {
                    id: string
                    full_name: string | null
                    email: string | null
                    mobile: string | null
                    bio: string | null
                    skills: string[] | null
                    experience_years: number | null
                    resume_url: string | null
                    linkedin_url: string | null
                    education_details: Json[] | null
                    experience_details: Json[] | null
                    certificates: Json[] | null
                    projects: Json[] | null
                    created_at: string | null
                }
                Insert: {
                    id: string
                    full_name?: string | null
                    email?: string | null
                    mobile?: string | null
                    bio?: string | null
                    skills?: string[] | null
                    experience_years?: number | null
                    resume_url?: string | null
                    linkedin_url?: string | null
                    education_details?: Json[] | null
                    experience_details?: Json[] | null
                    certificates?: Json[] | null
                    projects?: Json[] | null
                    created_at?: string | null
                }
                Update: {
                    id?: string
                    full_name?: string | null
                    email?: string | null
                    mobile?: string | null
                    bio?: string | null
                    skills?: string[] | null
                    experience_years?: number | null
                    resume_url?: string | null
                    linkedin_url?: string | null
                    education_details?: Json[] | null
                    experience_details?: Json[] | null
                    certificates?: Json[] | null
                    projects?: Json[] | null
                    created_at?: string | null
                }
                Relationships: [
                    {
                        foreignKeyName: "profiles_candidate_id_fkey"
                        columns: ["id"]
                        referencedRelation: "users"
                        referencedColumns: ["id"]
                    }
                ]
            }
            profiles_recruiter: {
                Row: {
                    id: string
                    full_name: string | null
                    company_name: string | null
                    company_website: string | null
                    is_verified: boolean | null
                    created_at: string | null
                }
                Insert: {
                    id: string
                    full_name?: string | null
                    company_name?: string | null
                    company_website?: string | null
                    is_verified?: boolean | null
                    created_at?: string | null
                }
                Update: {
                    id?: string
                    full_name?: string | null
                    company_name?: string | null
                    company_website?: string | null
                    is_verified?: boolean | null
                    created_at?: string | null
                }
                Relationships: [
                    {
                        foreignKeyName: "profiles_recruiter_id_fkey"
                        columns: ["id"]
                        referencedRelation: "users"
                        referencedColumns: ["id"]
                    }
                ]
            }
            user_roles: {
                Row: {
                    id: string
                    user_id: string
                    role: Database["public"]["Enums"]["app_role"]
                    created_at: string | null
                }
                Insert: {
                    id?: string
                    user_id: string
                    role: Database["public"]["Enums"]["app_role"]
                    created_at?: string | null
                }
                Update: {
                    id?: string
                    user_id?: string
                    role?: Database["public"]["Enums"]["app_role"]
                    created_at?: string | null
                }
                Relationships: [
                    {
                        foreignKeyName: "user_roles_user_id_fkey"
                        columns: ["user_id"]
                        referencedRelation: "users"
                        referencedColumns: ["id"]
                    }
                ]
            }
            saved_jobs: {
                Row: {
                    id: string
                    user_id: string
                    job_id: string
                    created_at: string | null
                }
                Insert: {
                    id?: string
                    user_id: string
                    job_id: string
                    created_at?: string | null
                }
                Update: {
                    id?: string
                    user_id?: string
                    job_id?: string
                    created_at?: string | null
                }
                Relationships: [
                    {
                        foreignKeyName: "saved_jobs_job_id_fkey"
                        columns: ["job_id"]
                        referencedRelation: "jobs"
                        referencedColumns: ["id"]
                    },
                    {
                        foreignKeyName: "saved_jobs_user_id_fkey"
                        columns: ["user_id"]
                        referencedRelation: "users"
                        referencedColumns: ["id"]
                    }
                ]
            }
            job_applications: {
                Row: {
                    id: string
                    user_id: string
                    job_id: string
                    status: string | null
                    cover_letter: string | null
                    resume_url: string | null
                    created_at: string | null
                    updated_at: string | null
                }
                Insert: {
                    id?: string
                    user_id: string
                    job_id: string
                    status?: string | null
                    cover_letter?: string | null
                    resume_url?: string | null
                    created_at?: string | null
                    updated_at?: string | null
                }
                Update: {
                    id?: string
                    user_id?: string
                    job_id?: string
                    status?: string | null
                    cover_letter?: string | null
                    resume_url?: string | null
                    created_at?: string | null
                    updated_at?: string | null
                }
                Relationships: [
                    {
                        foreignKeyName: "job_applications_job_id_fkey"
                        columns: ["job_id"]
                        referencedRelation: "jobs"
                        referencedColumns: ["id"]
                    },
                    {
                        foreignKeyName: "job_applications_user_id_fkey"
                        columns: ["user_id"]
                        referencedRelation: "users"
                        referencedColumns: ["id"]
                    }
                ]
            }
            job_feeds: {
                Row: {
                    id: string
                    name: string
                    feed_url: string
                    feed_type: string
                    is_active: boolean | null
                    last_fetched_at: string | null
                    jobs_count: number | null
                    created_by: string
                    created_at: string | null
                }
                Insert: {
                    id?: string
                    name: string
                    feed_url: string
                    feed_type: string
                    is_active?: boolean | null
                    last_fetched_at?: string | null
                    jobs_count?: number | null
                    created_by: string
                    created_at?: string | null
                }
                Update: {
                    id?: string
                    name?: string
                    feed_url?: string
                    feed_type?: string
                    is_active?: boolean | null
                    last_fetched_at?: string | null
                    jobs_count?: number | null
                    created_by?: string
                    created_at?: string | null
                }
                Relationships: [
                    {
                        foreignKeyName: "job_feeds_created_by_fkey"
                        columns: ["created_by"]
                        referencedRelation: "users"
                        referencedColumns: ["id"]
                    }
                ]
            }
            external_jobs: {
                Row: {
                    id: string
                    feed_id: string
                    external_id: string | null
                    title: string
                    company_name: string | null
                    description: string | null
                    location: string | null
                    salary: string | null
                    employment_type: string | null
                    apply_url: string | null
                    posted_at: string | null
                    fetched_at: string | null
                }
                Insert: {
                    id?: string
                    feed_id: string
                    external_id?: string | null
                    title: string
                    company_name?: string | null
                    description?: string | null
                    location?: string | null
                    salary?: string | null
                    employment_type?: string | null
                    apply_url?: string | null
                    posted_at?: string | null
                    fetched_at?: string | null
                }
                Update: {
                    id?: string
                    feed_id?: string
                    external_id?: string | null
                    title?: string
                    company_name?: string | null
                    description?: string | null
                    location?: string | null
                    salary?: string | null
                    employment_type?: string | null
                    apply_url?: string | null
                    posted_at?: string | null
                    fetched_at?: string | null
                }
                Relationships: [
                    {
                        foreignKeyName: "external_jobs_feed_id_fkey"
                        columns: ["feed_id"]
                        referencedRelation: "job_feeds"
                        referencedColumns: ["id"]
                    }
                ]
            }
        }
        Views: {
            [_ in never]: never
        }
        Functions: {
            [_ in never]: never
        }
        Enums: {
            app_role: "admin" | "recruiter" | "candidate"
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
    TableName extends DefaultSchemaTableNameOrOptions extends {
        schema: keyof DatabaseWithoutInternals
    }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
    TableName extends DefaultSchemaTableNameOrOptions extends {
        schema: keyof DatabaseWithoutInternals
    }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
    TableName extends DefaultSchemaTableNameOrOptions extends {
        schema: keyof DatabaseWithoutInternals
    }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
    EnumName extends DefaultSchemaEnumNameOrOptions extends {
        schema: keyof DatabaseWithoutInternals
    }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
    CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
        schema: keyof DatabaseWithoutInternals
    }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
