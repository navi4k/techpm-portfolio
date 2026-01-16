import { createClient } from '@supabase/supabase-js';

/**
 * SUPABASE CONFIGURATION - SELF-HOSTED
 * 
 * URL: http://46.202.177.237
 * Key: PGRST_DB_ANON_KEY
 */

export const SUPABASE_URL = (typeof process !== 'undefined' && process.env.NEXT_PUBLIC_SUPABASE_URL) || 'http://46.202.177.237';
export const SUPABASE_ANON_KEY = (typeof process !== 'undefined' && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlzcyI6InN1cGFiYXNlIiwiaWF0IjoxNzM2MDQwMDAwLCJleHAiOjE5OTAwMDAwMDB9.zcMGVluP7l1SWc1l00wE4ZvSdMFiwNGEmCh9MvIQfKQ';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  db: {
    schema: 'public',
  },
  global: {
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
    }
  }
});