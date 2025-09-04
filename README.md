# Oxedro Educational ERP System

A comprehensive educational management system built with Next.js and Supabase, designed for modern educational institutes.

## Features

### Main Website (oxedro.tech)
- Beautiful marketing website with features, pricing, about, and contact pages
- Admin login portal for superadmins and institute admins
- Responsive design with modern UI/UX

### Institute Portals (institute.oxedro.tech)
- Multi-tenant architecture supporting multiple institutes
- Role-based authentication system
- Separate dashboards for different user roles:
  - Students: Academic progress, schedule, assignments
  - Teachers: Class management, grade book, schedule
  - Parents: Children's academic progress, communication
  - Staff: Student management, attendance tracking
  - Accountants: Fee management, financial reports
  - Admins: Complete institute management
  - Superadmins: Multi-institute oversight

### Security Features
- Row Level Security (RLS) with Supabase
- Role-based access control
- Multi-tenant data isolation
- Secure authentication flow

## Setup Instructions

1. **Clone and Install**
   ```bash
   npm install
   ```

2. **Supabase Setup**
   - Create a new Supabase project
   - Copy your project URL and anon key
   - Create `.env.local` file with your Supabase credentials:
     ```
     NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
     SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
     ```

3. **Database Setup**
   - The migration files will automatically create the necessary tables
   - Run the migrations in your Supabase dashboard

4. **Development**
   ```bash
   npm run dev
   ```

## User Roles & Permissions

### Superadmin (Platform Owner)
- Manage all institutes
- System-wide analytics
- Billing and subscription management

### Admin (Institute Head)
- Complete institute management
- User management within institute
- Academic and financial oversight

### Teacher
- Class and student management
- Grade book and assessment tools
- Schedule and curriculum planning

### Student
- Academic progress tracking
- Assignment submission
- Communication portal

### Parent
- Children's academic monitoring
- Fee payment and tracking
- Communication with teachers

### Staff
- Student information management
- Attendance tracking
- Administrative support

### Accountant
- Fee structure management
- Financial reporting
- Payment tracking

## Architecture

- **Frontend**: Next.js 14 with TypeScript
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **UI**: shadcn/ui + Tailwind CSS
- **State Management**: React hooks
- **Security**: Row Level Security (RLS)

## Multi-tenant Structure

Each institute gets its own subdomain and isolated data access while sharing the same application infrastructure.