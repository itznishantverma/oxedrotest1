/*
  # Create Sample Institute and Users

  1. Sample Data
    - Create Springfield University institute
    - Create sample users for testing
    - Create sample student and teacher records

  2. Test Users
    - Admin: admin@springfield.edu / password123
    - Teacher: teacher@springfield.edu / password123  
    - Student: student@springfield.edu / password123
    - Parent: parent@springfield.edu / password123
*/

-- Insert sample institute
INSERT INTO institutes (
  id,
  name, 
  subdomain, 
  description, 
  email, 
  phone,
  address,
  logo_url
) VALUES (
  'f47ac10b-58cc-4372-a567-0e02b2c3d479',
  'Springfield University',
  'springfield',
  'A premier educational institution committed to academic excellence and student development.',
  'admin@springfield.edu',
  '+1 (555) 123-4567',
  '123 Education Street, Springfield, IL 62701',
  'https://images.pexels.com/photos/207692/pexels-photo-207692.jpeg?auto=compress&cs=tinysrgb&w=200'
) ON CONFLICT (subdomain) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  email = EXCLUDED.email,
  phone = EXCLUDED.phone,
  address = EXCLUDED.address,
  logo_url = EXCLUDED.logo_url;

-- Note: In a real application, you would create users through Supabase Auth
-- This is just for reference of the user structure needed

-- Sample profile structure (these would be created when users sign up through Supabase Auth)
/*
Sample users that should be created through Supabase Auth:

1. Institute Admin:
   - Email: admin@springfield.edu
   - Password: password123
   - Role: admin
   - Institute: Springfield University

2. Teacher:
   - Email: teacher@springfield.edu  
   - Password: password123
   - Role: teacher
   - Institute: Springfield University

3. Student:
   - Email: student@springfield.edu
   - Password: password123
   - Role: student
   - Institute: Springfield University

4. Parent:
   - Email: parent@springfield.edu
   - Password: password123
   - Role: parent
   - Institute: Springfield University

5. Staff:
   - Email: staff@springfield.edu
   - Password: password123
   - Role: staff
   - Institute: Springfield University

6. Accountant:
   - Email: accountant@springfield.edu
   - Password: password123
   - Role: accountant
   - Institute: Springfield University
*/