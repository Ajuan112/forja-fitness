import { createClient } from '@supabase/supabase-js';

// Lê as chaves públicas do Supabase a partir das variáveis de ambiente.
// Nunca coloque a chave secreta (service_role) neste arquivo ou no frontend.
const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || 'https://axywrwmwjtquqjcdzfoe.supabase.co';

const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'sb_publishable_0by5Ymnz1TmO0F_XFDBMqg_y7YbZYYI';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
});
