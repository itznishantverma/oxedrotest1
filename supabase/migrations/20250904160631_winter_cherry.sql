/*
  # Educational ERP Database Schema

  1. New Tables
    - `institutes`
      - `id` (uuid, primary key) 
      - `name` (text) - Institute name
      - `subdomain` (text, unique) - Subdomain for the institute
      - `logo_url` (text) - Logo URL
      - `primary_color` (text) - Brand primary color
      - `secondary_color` (text) - Brand secondary color  
      - `description` (text) - Institute description
      - `address` (text) - Institute address
      - `phone` (text) - Contact phone
      - `email` (text) - Contact email
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `profiles`
      - `id` (uuid, primary key, references auth.users)
      - `email` (text)
      - `first_name` (text)
      - `last_name` (text)  
      - `role` (user_role enum)
      - `institute_id` (uuid, references institutes)
      - `phone` (text)
      - `address` (text)
      - `avatar_url` (text)
      - `student_id` (text) - For students
      - `employee_id` (text) - For faculty/staff
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `students`
      - `id` (uuid, primary key)
      - `profile_id` (uuid, references profiles)
      - `institute_id` (uuid, references institutes)
      - `student_id` (text, unique per institute)
      - `class` (text) - Current class/grade
      - `section` (text) - Section within class
      - `admission_date` (date)
      - `parent_id` (uuid, references profiles)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `teachers`
      - `id` (uuid, primary key)
      - `profile_id` (uuid, references profiles)
      - `institute_id` (uuid, references institutes)  
      - `employee_id` (text, unique per institute)
      - `department` (text)
      - `subjects` (text[]) - Array of subjects taught
      - `qualification` (text)
      - `experience_years` (integer)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for role-based access control
    - Ensure users can only access data from their institute
    - Superadmins can access all institutes
    - Institute admins can access their institute data
    - Students/parents can only access their own data

  3. Enums
    - Create user_role enum for role management
*/

-- Create custom types
CREATE TYPE user_role AS ENUM (
  'superadmin',
  'admin', 
  'teacher',
  'student',
  'parent',
  'staff',
  'accountant'
);

-- Create institutes table
CREATE TABLE IF NOT EXISTS institutes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  subdomain text UNIQUE NOT NULL,
  logo_url text,
  primary_color text DEFAULT '#3B82F6',
  secondary_color text DEFAULT '#6366F1',
  description text,
  address text,
  phone text,
  email text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  first_name text NOT NULL,
  last_name text NOT NULL,
  role user_role NOT NULL DEFAULT 'student',
  institute_id uuid REFERENCES institutes(id) ON DELETE CASCADE,
  phone text,
  address text,
  avatar_url text,
  student_id text,
  employee_id text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create students table
CREATE TABLE IF NOT EXISTS students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  institute_id uuid REFERENCES institutes(id) ON DELETE CASCADE,
  student_id text NOT NULL,
  class text NOT NULL,
  section text,
  admission_date date DEFAULT CURRENT_DATE,
  parent_id uuid REFERENCES profiles(id),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(institute_id, student_id)
);

-- Create teachers table  
CREATE TABLE IF NOT EXISTS teachers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  institute_id uuid REFERENCES institutes(id) ON DELETE CASCADE,
  employee_id text NOT NULL,
  department text NOT NULL,
  subjects text[] DEFAULT '{}',
  qualification text,
  experience_years integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(institute_id, employee_id)
);

-- Enable Row Level Security
ALTER TABLE institutes ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE teachers ENABLE ROW LEVEL SECURITY;

-- RLS Policies for institutes
CREATE POLICY "Superadmins can manage all institutes"
  ON institutes
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE profiles.id = auth.uid() 
      AND profiles.role = 'superadmin'
    )
  );

CREATE POLICY "Institute admins can read their institute"
  ON institutes
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE profiles.id = auth.uid() 
      AND profiles.institute_id = institutes.id
      AND profiles.role = 'admin'
    )
  );

-- RLS Policies for profiles
CREATE POLICY "Users can read their own profile"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Superadmins can manage all profiles"
  ON profiles
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE profiles.id = auth.uid() 
      AND profiles.role = 'superadmin'
    )
  );

CREATE POLICY "Institute admins can manage institute profiles"
  ON profiles
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p1 
      WHERE p1.id = auth.uid() 
      AND p1.role = 'admin'
      AND p1.institute_id = profiles.institute_id
    )
  );

-- RLS Policies for students
CREATE POLICY "Students can read their own data"
  ON students
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE profiles.id = auth.uid() 
      AND profiles.id = students.profile_id
    )
  );

CREATE POLICY "Institute staff can manage their institute students"
  ON students
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE profiles.id = auth.uid() 
      AND profiles.institute_id = students.institute_id
      AND profiles.role IN ('admin', 'teacher', 'staff', 'accountant')
    )
  );

CREATE POLICY "Parents can read their children's data"
  ON students
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE profiles.id = auth.uid() 
      AND profiles.id = students.parent_id
    )
  );

-- RLS Policies for teachers
CREATE POLICY "Teachers can read their own data"
  ON teachers
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE profiles.id = auth.uid() 
      AND profiles.id = teachers.profile_id
    )
  );

CREATE POLICY "Institute admins can manage teachers"
  ON teachers
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE profiles.id = auth.uid() 
      AND profiles.institute_id = teachers.institute_id
      AND profiles.role = 'admin'
    )
  );

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_profiles_email ON profiles(email);
CREATE INDEX IF NOT EXISTS idx_profiles_institute_role ON profiles(institute_id, role);
CREATE INDEX IF NOT EXISTS idx_students_institute ON students(institute_id);
CREATE INDEX IF NOT EXISTS idx_students_class_section ON students(institute_id, class, section);
CREATE INDEX IF NOT EXISTS idx_teachers_institute ON teachers(institute_id);
CREATE INDEX IF NOT EXISTS idx_institutes_subdomain ON institutes(subdomain);

-- Insert sample institute
INSERT INTO institutes (name, subdomain, description, email, phone) 
VALUES (
  'Springfield University',
  'springfield',
  'A premier educational institution committed to academic excellence and student development.',
  'admin@springfield.edu',
  '+1 (555) 123-4567'
) ON CONFLICT (subdomain) DO NOTHING;