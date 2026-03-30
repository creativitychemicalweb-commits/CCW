/*
  # Blog CMS: Create blogs table and configure storage

  ## Summary
  Sets up the complete blogging backend for the Creativity Chemical Solution CMS.

  ## New Tables

  ### `blogs`
  - `id` (uuid, primary key) — Unique identifier
  - `title` (text, not null) — Post title
  - `slug` (text, unique, not null) — URL-friendly identifier
  - `content` (text) — HTML content from rich text editor
  - `cover_image` (text) — URL of the cover image stored in Supabase Storage
  - `excerpt` (text) — Short plain-text excerpt for listing pages
  - `published` (boolean, default false) — Draft vs published state
  - `created_at` (timestamptz) — Creation timestamp
  - `updated_at` (timestamptz) — Last update timestamp

  ## Security

  ### Row Level Security
  - SELECT: Public can read published posts only (published = true)
  - INSERT: Only authenticated users (admins) can create posts
  - UPDATE: Only authenticated users (admins) can update posts
  - DELETE: Only authenticated users (admins) can delete posts

  ## Storage
  - Creates `blog-images` storage bucket (public)
  - Authenticated users can upload/delete images
  - Public can read images
*/

CREATE TABLE IF NOT EXISTS blogs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL DEFAULT '',
  slug text UNIQUE NOT NULL DEFAULT '',
  content text DEFAULT '',
  cover_image text DEFAULT '',
  excerpt text DEFAULT '',
  published boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read published posts"
  ON blogs FOR SELECT
  USING (published = true);

CREATE POLICY "Authenticated users can insert posts"
  ON blogs FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update posts"
  ON blogs FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete posts"
  ON blogs FOR DELETE
  TO authenticated
  USING (true);

INSERT INTO storage.buckets (id, name, public)
VALUES ('blog-images', 'blog-images', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public can view blog images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'blog-images');

CREATE POLICY "Authenticated users can upload blog images"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'blog-images');

CREATE POLICY "Authenticated users can delete blog images"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'blog-images');
