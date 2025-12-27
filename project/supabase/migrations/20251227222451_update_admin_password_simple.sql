/*
  # Update Admin User Password

  Update admin password with properly hashed value using pgcrypto extension.
  Password: @Bismillah1JT$
*/

-- Enable pgcrypto extension if not already enabled
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Update admin password with bcrypt hash using crypt function
UPDATE admin_users 
SET password_hash = crypt('@Bismillah1JT$', gen_salt('bf'))
WHERE username = 'admin';