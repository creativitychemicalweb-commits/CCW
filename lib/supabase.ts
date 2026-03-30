import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface LeadSubmission {
  name: string;
  email: string;
  company_name?: string;
  phone?: string;
  product_category: string;
  request_type: 'tds' | 'sample' | 'quote';
}

export async function submitLead(data: LeadSubmission) {
  const { error } = await supabase
    .from('leads')
    .insert([{
      name: data.name,
      email: data.email,
      company_name: data.company_name || null,
      phone: data.phone || null,
      product_category: data.product_category,
      request_type: data.request_type,
    }]);

  if (error) {
    throw new Error(error.message);
  }

  return { success: true };
}
