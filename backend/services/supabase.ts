import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env.local') });
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

// --- START OF NEW DEBUGGING CODE ---
console.log('--- Supabase Backend Initializing ---');
console.log('Loaded NEXT_PUBLIC_SUPABASE_URL:', supabaseUrl);
console.log('Loaded SUPABASE_SERVICE_ROLE_KEY (first 10 chars):', supabaseKey?.substring(0, 10));
// --- END OF NEW DEBUGGING CODE ---

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Supabase URL or Key not found. Make sure NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set in your .env.local file.');
}

const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;

