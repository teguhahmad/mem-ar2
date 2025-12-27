/*
  # Fix Admin Users RLS Policy

  Update RLS policy to allow anonymous/public users to read admin credentials
  for login verification purposes.
*/

-- Drop the restrictive policy
DROP POLICY IF EXISTS "Service role only access" ON admin_users;

-- Add policy to allow anyone to read admin user (only username and password_hash needed for login)
CREATE POLICY "Allow read for login"
  ON admin_users
  FOR SELECT
  USING (true);

-- Keep updates restricted to service role only (no direct client updates)
CREATE POLICY "No direct updates"
  ON admin_users
  FOR UPDATE
  USING (false);