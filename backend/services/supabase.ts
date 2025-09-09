import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import path from 'path';

// Explicitly point to the .env.local file in the project root
dotenv.config({ path: path.resolve(__dirname, '../../.env.local') });
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Supabase URL or Key not found. Make sure SUPABASE_URL and SUPABASE_KEY are set in your .env.local file.');
}

const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;

