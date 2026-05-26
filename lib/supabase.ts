import { createClient } from "@supabase/supabase-js";

const supabaseUrl = typeof window !== "undefined" ? (window as any).__env_supabase_url || process.env.NEXT_PUBLIC_SUPABASE_URL : process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = typeof window !== "undefined" ? (window as any).__env_supabase_anon || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY : process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Fully functional dummy client to prevent runtime crash when keys aren't configured yet
const createMockSupabase = () => {
  return {
    auth: {
      getSession: async () => ({ data: { session: null }, error: null }),
      onAuthStateChange: (callback: any) => {
        // Simple mock trigger
        return { data: { subscription: { unsubscribe: () => {} } } };
      },
      signInWithPassword: async () => ({ data: { user: { email: "guest@bytescript.io" } }, error: null }),
      signUp: async () => ({ data: { user: { email: "guest@bytescript.io" } }, error: null }),
      signOut: async () => ({ error: null }),
    },
    storage: {
      from: (bucket: string) => ({
        upload: async (path: string, file: any) => ({ data: { path }, error: null }),
        getPublicUrl: (path: string) => ({ data: { publicUrl: `https://mockstorage.io/${bucket}/${path}` } }),
      })
    }
  } as any;
};

export const supabase = supabaseUrl && supabaseAnonKey && supabaseUrl !== "" 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : createMockSupabase();
