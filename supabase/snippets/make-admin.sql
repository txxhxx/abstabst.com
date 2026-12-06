-- Give a staff member access to /portal/admin.
-- 1. Create the user first: Supabase dashboard → Authentication → Users → Add user.
-- 2. Run this in the SQL Editor with their email.
-- app_metadata (raw_app_meta_data) is server-only, so users can't grant this to themselves.
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role": "admin"}'::jsonb
where email = 'staff@example.com';

-- Remove access:
-- update auth.users set raw_app_meta_data = raw_app_meta_data - 'role' where email = 'staff@example.com';
