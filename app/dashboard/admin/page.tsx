'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Users, 
  BookOpen, 
  DollarSign, 
  TrendingUp,
  GraduationCap,
  UserCheck,
  Calendar,
  FileText,
  User
} from 'lucide-react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { getCurrentUser, getUserProfile } from '@/lib/auth'

export default function AdminDashboard() {
  const [userProfile, setUserProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadProfile = async () => {
      const user = await getCurrentUser()
      if (user) {
        const { data: profile } = await getUserProfile(user.id)
        setUserProfile(profile)
      }
      setLoading(false)
    }
    
    loadProfile()
  }, [])

  const stats = [
    { label: "Total Students", value: "1,245", icon: Users, change: "+12", color: "blue" },
    { label: "Total Teachers", value: "89", icon: UserCheck, change: "+3", color: "emerald" },
    { label: "Active Courses", value: "156", icon: BookOpen, change: "+5", color: "indigo" },
    { label: "Monthly Revenue", value: "$125K", icon: DollarSign, change: "+8%", color: "green" }
  ]

  const recentActivity = [
    { action: "New student enrolled", user: "John Doe", time: "2 hours ago" },
    { action: "Fee payment received", user: "Sarah Wilson", time: "3 hours ago" },
    { action: "Grade submitted", user: "Prof. Johnson", time: "4 hours ago" },
    { action: "New course created", user: "Dr. Smith", time: "5 hours ago" }
  ]

  const upcomingEvents = [
    { event: "Parent-Teacher Meeting", date: "Jan 25, 2024", time: "10:00 AM" },
    { event: "Mid-term Examinations", date: "Feb 1-15, 2024", time: "All Day" },
    { event: "Annual Sports Day", date: "Feb 20, 2024", time: "9:00 AM" }
  ]

  return (
    <DashboardLayout role="admin">
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                Welcome, {userProfile?.first_name ? `${userProfile.first_name}` : 'Admin'}!
              </h1>
              <p className="text-purple-100">
                Manage {userProfile?.institutes?.name || 'your institute'} efficiently
              </p>
            </div>
            <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center">
              {userProfile?.avatar_url ? (
                <img 
                  src={userProfile.avatar_url} 
                  alt="Profile"
                  className="w-full h-full object-cover rounded-2xl"
                />
              ) : (
                <GraduationCap className="h-10 w-10" />
              )}
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="border-0 bg-white/70 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-${stat.color}-500 to-${stat.color}-600`}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-green-600 text-sm font-medium">{stat.change}</span>
                </div>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <Card className="border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-blue-600" />
                <span>Recent Activity</span>
              </CardTitle>
              <Button variant="ghost" size="sm">View All</Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                    <User className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{activity.action}</p>
                    <p className="text-sm text-gray-600">{activity.user} • {activity.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card className="border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-emerald-600" />
                <span>Upcoming Events</span>
              </CardTitle>
              <Button variant="ghost" size="sm">Manage Events</Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-900">{event.event}</h4>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-sm text-gray-600">{event.date}</p>
                    <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                      {event.time}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="border-0 bg-white/70 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Add Student", icon: Users, color: "blue" },
                { label: "Create Course", icon: BookOpen, color: "emerald" },
                { label: "Schedule Event", icon: Calendar, color: "indigo" },
                { label: "Generate Report", icon: FileText, color: "amber" }
              ].map((action, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="h-20 flex-col space-y-2 hover:shadow-md transition-all duration-300"
                >
                  <action.icon className={`h-6 w-6 text-${action.color}-600`} />
                  <span className="text-sm font-medium">{action.label}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}