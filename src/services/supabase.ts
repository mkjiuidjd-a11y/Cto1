import { createClient } from '@supabase/supabase-js';
import { envConfig } from '../utils/env';

export const supabase = createClient(envConfig.supabase.url, envConfig.supabase.anonKey);