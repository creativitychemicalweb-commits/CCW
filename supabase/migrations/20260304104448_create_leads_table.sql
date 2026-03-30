/*
  # Create Leads Table for TDS Download Requests

  1. New Tables
    - `leads`
      - `id` (uuid, primary key) - Unique identifier for each lead
      - `name` (text, not null) - Full name of the requester
      - `email` (text, not null) - Email address for sending TDS
      - `company_name` (text, nullable) - Optional company name
      - `phone` (text, nullable) - Optional phone number
      - `product_category` (text, not null) - Product category requested
      - `request_type` (text, not null) - Type of request (tds/sample/quote)
      - `created_at` (timestamptz) - Timestamp of submission

  2. Security
    - Enable RLS on `leads` table
    - Add policy for anonymous users to insert leads (public form submission)
    - No select/update/delete policies (admin-only access via service role)

  3. Important Notes
    - This table captures lead information from the TDS download form
    - Leads are write-only from the public interface for security
    - Admin access is handled via Supabase dashboard or service role key
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  company_name text,
  phone text,
  product_category text NOT NULL,
  request_type text NOT NULL DEFAULT 'tds',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous lead submissions"
  ON leads
  FOR INSERT
  TO anon
  WITH CHECK (
    name IS NOT NULL AND
    name != '' AND
    email IS NOT NULL AND
    email != '' AND
    product_category IS NOT NULL AND
    product_category != '' AND
    request_type IN ('tds', 'sample', 'quote')
  );
