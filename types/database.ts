export interface Institute {
  id: string
  name: string
  subdomain: string
  logo_url?: string
  primary_color?: string
  secondary_color?: string
  description?: string
  address?: string
  phone?: string
  email?: string
  created_at: string
  updated_at: string
}

export interface Profile {
  id: string
  email: string
  first_name: string
  last_name: string
  role: UserRole
  institute_id?: string
  phone?: string
  address?: string
  avatar_url?: string
  student_id?: string
  employee_id?: string
  created_at: string
  updated_at: string
}

export type UserRole = 
  | 'superadmin'
  | 'admin'
  | 'teacher'
  | 'student'
  | 'parent'
  | 'staff'
  | 'accountant'

export interface Student {
  id: string
  profile_id: string
  institute_id: string
  student_id: string
  class: string
  section: string
  admission_date: string
  parent_id?: string
  created_at: string
  updated_at: string
}

export interface Teacher {
  id: string
  profile_id: string
  institute_id: string
  employee_id: string
  department: string
  subjects: string[]
  qualification: string
  experience_years: number
  created_at: string
  updated_at: string
}