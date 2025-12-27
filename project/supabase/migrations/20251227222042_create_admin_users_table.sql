/*
  # Create Admin Users Table

  1. New Tables
    - `admin_users`
      - `id` (uuid, primary key) - Unique identifier for admin
      - `username` (text, unique) - Username untuk login
      - `password_hash` (text) - Password yang sudah di-hash
      - `email` (text, unique) - Email admin
      - `is_active` (boolean) - Status aktif/nonaktif
      - `last_login` (timestamptz) - Waktu login terakhir
      - `created_at` (timestamptz) - Waktu pembuatan record
      - `updated_at` (timestamptz) - Waktu update terakhir

  2. Security
    - Enable RLS on `admin_users` table
    - Add policy for service role only (very restrictive)
    
  3. Initial Data
    - Insert dummy admin user (username: admin, password akan diisi manual)
    
  Note: Password harus di-hash sebelum disimpan. Gunakan bcrypt atau algoritma hash yang aman.
*/

-- Create admin_users table
CREATE TABLE IF NOT EXISTS admin_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  username text UNIQUE NOT NULL,
  password_hash text,
  email text UNIQUE NOT NULL,
  is_active boolean DEFAULT true,
  last_login timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Create restrictive policy - only service role can access
-- This ensures maximum security for admin credentials
CREATE POLICY "Service role only access"
  ON admin_users
  FOR ALL
  USING (false);

-- Create index for faster username lookup
CREATE INDEX IF NOT EXISTS idx_admin_users_username ON admin_users(username);
CREATE INDEX IF NOT EXISTS idx_admin_users_email ON admin_users(email);

-- Insert dummy admin (password hash will be NULL, admin can update via Supabase dashboard)
INSERT INTO admin_users (username, email, password_hash)
VALUES ('admin', 'admin@affily.com', NULL)
ON CONFLICT (username) DO NOTHING;

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_admin_users_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for updated_at
DROP TRIGGER IF EXISTS admin_users_updated_at ON admin_users;
CREATE TRIGGER admin_users_updated_at
  BEFORE UPDATE ON admin_users
  FOR EACH ROW
  EXECUTE FUNCTION update_admin_users_updated_at();