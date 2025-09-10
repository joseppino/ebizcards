import { createClient } from '@supabase/supabase-js';
import { PUBLIC_SB_PROJECT_URL, PUBLIC_SB_PUBLISHABLE_KEY } from '$env/static/public';

// Create a single supabase client for interacting with your database
const supabase = createClient(PUBLIC_SB_PROJECT_URL, PUBLIC_SB_PUBLISHABLE_KEY);