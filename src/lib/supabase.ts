import { createClient, SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

// For server-side operations (webhooks, API routes)
export const supabaseAdmin: SupabaseClient = (() => {
  if (!supabaseUrl || !supabaseServiceKey || 
      supabaseUrl === 'your_supabase_url_here' || 
      supabaseServiceKey === 'your_supabase_service_key_here') {
    // Return a mock client during build time or when env vars are not set
    return {} as SupabaseClient
  }
  return createClient(supabaseUrl, supabaseServiceKey)
})()

// Database types
export interface InventoryRow {
  id: number
  item_type: 'top' | 'bottom'
  size: string
  quantity: number
  updated_at: string
} 