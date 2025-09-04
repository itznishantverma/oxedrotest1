'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  GraduationCap,
  Home,
  BookOpen,
  Users,
  Calendar,
  FileText,
  Settings,
  LogOut,
  Bell,
  User,
  Menu,
  X,
  BarChart3,
  DollarSign
} from 'lucide-react'
import type { UserRole } from '@/types/database'
import { signOut, getCurrentUser, getUserProfile } from '@/lib/auth'

interface DashboardLayoutProps {
  children: React.ReactNode
  role: UserRole
}

export default function DashboardLayout({ children, role }: DashboardLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [userProfile, setUserProfile] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    const loadUserProfile = async () => {
      const user = await getCurrentUser()
      if (user) {
        const { data: profile } = await getUserProfile(user.id)
        setUserProfile(profile)
      }
    }
    
    loadUserProfile()
  }, [])

  const handleSignOut = async () => {
    await signOut()
    router.push('/institute')
  }

  const getNavigationItems = (userRole: UserRole) => {
    const commonItems = [
      { href: `/dashboard/${userRole}`, label: 'Dashboard', icon: Home },
      { href: `/dashboard/${userRole}/profile`, label: 'Profile', icon: User },
      { href: `/dashboard/${userRole}/settings`, label: 'Settings', icon: Settings },
    ]

    const roleSpecificItems = {
      student: [
        { href: '/dashboard/student/courses', label: 'My Courses', icon: BookOpen },
        { href: '/dashboard/student/grades', label: 'Grades', icon: BarChart3 },
        { href: '/dashboard/student/schedule', label: 'Schedule', icon: Calendar },
        { href: '/dashboard/student/assignments', label: 'Assignments', icon: FileText },
      ],
      teacher: [
        { href: '/dashboard/teacher/classes', label: 'My Classes', icon: BookOpen },
        { href: '/dashboard/teacher/students', label: 'Students', icon: Users },
        { href: '/dashboard/teacher/grades', label: 'Grade Book', icon: BarChart3 },
        { href: '/dashboard/teacher/schedule', label: 'Schedule', icon: Calendar },
      ],
      admin: [
        { href: '/dashboard/admin/students', label: 'Students', icon: Users },
        { href: '/dashboard/admin/teachers', label: 'Teachers', icon: Users },
        { href: '/dashboard/admin/courses', label: 'Courses', icon: BookOpen },
        { href: '/dashboard/admin/finance', label: 'Finance', icon: DollarSign },
        { href: '/dashboard/admin/reports', label: 'Reports', icon: BarChart3 },
      ],
      parent: [
        { href: '/dashboard/parent/children', label: 'My Children', icon: Users },
        { href: '/dashboard/parent/grades', label: 'Academic Progress', icon: BarChart3 },
        { href: '/dashboard/parent/attendance', label: 'Attendance', icon: Calendar },
        { href: '/dashboard/parent/fees', label: 'Fee Status', icon: DollarSign },
      ],
      staff: [
        { href: '/dashboard/staff/students', label: 'Students', icon: Users },
        { href: '/dashboard/staff/attendance', label: 'Attendance', icon: Calendar },
        { href: '/dashboard/staff/reports', label: 'Reports', icon: FileText },
      ],
      accountant: [
        { href: '/dashboard/accountant/fees', label: 'Fee Management', icon: DollarSign },
        { href: '/dashboard/accountant/expenses', label: 'Expenses', icon: FileText },
        { href: '/dashboard/accountant/reports', label: 'Financial Reports', icon: BarChart3 },
      ],
      superadmin: [
        { href: '/dashboard/superadmin/institutes', label: 'Institutes', icon: GraduationCap },
        { href: '/dashboard/superadmin/users', label: 'Users', icon: Users },
        { href: '/dashboard/superadmin/analytics', label: 'Analytics', icon: BarChart3 },
        { href: '/dashboard/superadmin/billing', label: 'Billing', icon: DollarSign },
      ]
    }

    return [...(roleSpecificItems[userRole] || []), ...commonItems]
  }

  const navigationItems = getNavigationItems(role)

  const getRoleColor = (userRole: UserRole) => {
    const colors = {
      student: 'bg-blue-100 text-blue-800',
      teacher: 'bg-emerald-100 text-emerald-800',
      admin: 'bg-purple-100 text-purple-800',
      parent: 'bg-amber-100 text-amber-800',
      staff: 'bg-cyan-100 text-cyan-800',
      accountant: 'bg-rose-100 text-rose-800',
      superadmin: 'bg-indigo-100 text-indigo-800',
    }
    return colors[userRole] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Top Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="px-4 lg:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden"
            >
              <Menu className="h-6 w-6" />
            </Button>
            
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Oxedro</span>
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <Badge className={getRoleColor(role)} variant="secondary">
              {role.charAt(0).toUpperCase() + role.slice(1)}
            </Badge>
            <Button variant="ghost" size="sm">
              <Bell className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white/80 backdrop-blur-sm border-r border-gray-200 transform transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}>
          <div className="flex flex-col h-full">
            <div className="p-6 border-b border-gray-200">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-3 overflow-hidden">
                  {userProfile?.institutes?.logo_url ? (
                    <img 
                      src={userProfile.institutes.logo_url} 
                      alt="Institute logo"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center">
                      <GraduationCap className="h-8 w-8 text-white" />
                    </div>
                  )}
                </div>
                <h2 className="font-bold text-gray-900">
                  {userProfile?.institutes?.name || 'Institute Portal'}
                </h2>
                <p className="text-sm text-gray-600">
                  {role.charAt(0).toUpperCase() + role.slice(1)} Portal
                </p>
              </div>
            </div>

            <nav className="flex-1 p-4 space-y-2">
              {navigationItems.map((item, index) => (
                <Link key={index} href={item.href}>
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-blue-50 hover:text-blue-700 transition-colors group">
                    <item.icon className="h-5 w-5 text-gray-600 group-hover:text-blue-700" />
                    <span className="font-medium text-gray-700 group-hover:text-blue-700">
                      {item.label}
                    </span>
                  </div>
                </Link>
              ))}
            </nav>
          </div>
        </aside>

        {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}