import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    const missing = [
        !supabaseUrl ? 'EXPO_PUBLIC_SUPABASE_URL' : null,
        !supabaseAnonKey ? 'EXPO_PUBLIC_SUPABASE_ANON_KEY' : null,
    ]
        .filter(Boolean)
        .join(', ');

    throw new Error(
        `Missing environment variable(s): ${missing}.\n` +
        `Create a .env file in the project root with:\n` +
        `EXPO_PUBLIC_SUPABASE_URL=your_project_url\n` +
        `EXPO_PUBLIC_SUPABASE_ANON_KEY=your_anon_key\n`
    );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);