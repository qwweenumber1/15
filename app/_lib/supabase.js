import { createClient } from "@supabase/supabase-js";

// Ключі беруться з файлу .env.local (див. .env.local.example)
export const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);
