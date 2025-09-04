'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  BookOpen, 
  Calendar, 
  GraduationCap, 
  Clock, 
  TrendingUp, 
  FileText,
  Bell,
  User
} from 'lucide-react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { getCurrentUser, getUserProfile } from '@/lib/auth'

export default function StudentDashboard() {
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

  const upcomingClasses = [
    { subject: "Mathematics", time: "09:00 AM", room: "Room 101", teacher: "Dr. Smith" },
    { subject: "Physics", time: "11:00 AM", room: "Lab 203", teacher: "Prof. Johnson" },
    { subject: "Chemistry", time: "02:00 PM", room: "Lab 105", teacher: "Dr. Brown" }
  ]

  const recentGrades = [
    { subject: "Mathematics", grade: "A", percentage: 92, date: "2024-01-15" },
    { subject: "Physics", grade: "B+", percentage: 88, date: "2024-01-12" },
    { subject: "English", grade: "A-", percentage: 90, date: "2024-01-10" }
  ]

  const announcements = [
    { title: "Midterm Exams Schedule Released", date: "2024-01-20", type: "important" },
    { title: "Library Hours Extended", date: "2024-01-19", type: "info" },
    { title: "Sports Day Registration Open", date: "2024-01-18", type: "event" }
  ]

  return (
    <DashboardLayout role="student">
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                Welcome back, {userProfile?.first_name || 'Student'}!
              </h1>
              <p className="text-blue-100">Ready for another day of learning?</p>
            </div>
            <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center">
              {userProfile?.avatar_url ? (
                <img 
                  src={userProfile.avatar_url} 
                  alt="Profile"
                  className="w-full h-full object-cover rounded-2xl"
                />
              ) : (
                <User className="h-10 w-10" />
              )}
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { label: "Current CGPA", value: "8.9", icon: TrendingUp, color: "emerald" },
            { label: "Attendance", value: "94%", icon: Clock, color: "blue" },
            { label: "Courses", value: "6", icon: BookOpen, color: "indigo" },
            { label: "Assignments", value: "3", icon: FileText, color: "amber" }
          ].map((stat, index) => (
            <Card key={index} className="border-0 bg-white/70 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className={`w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center bg-gradient-to-br from-${stat.color}-500 to-${stat.color}-600`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Today's Schedule */}
          <Card className="border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-blue-600" />
                <span>Today's Schedule</span>
              </CardTitle>
              <Button variant="ghost" size="sm">View All</Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingClasses.map((class_, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div>
                    <h4 className="font-semibold text-gray-900">{class_.subject}</h4>
                    <p className="text-sm text-gray-600">{class_.teacher} • {class_.room}</p>
                  </div>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    {class_.time}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Grades */}
          <Card className="border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-emerald-600" />
                <span>Recent Grades</span>
              </CardTitle>
              <Button variant="ghost" size="sm">View Report Card</Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentGrades.map((grade, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-semibold text-gray-900">{grade.subject}</h4>
                    <p className="text-sm text-gray-600">{grade.date}</p>
                  </div>
                  <div className="text-right">
                    <Badge className={`${
                      grade.percentage >= 90 ? 'bg-emerald-100 text-emerald-800' :
                      grade.percentage >= 80 ? 'bg-blue-100 text-blue-800' :
                      'bg-amber-100 text-amber-800'
                    }`}>
                      {grade.grade}
                    </Badge>
                    <p className="text-sm text-gray-600 mt-1">{grade.percentage}%</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Announcements */}
        <Card className="border-0 bg-white/70 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <Bell className="h-5 w-5 text-amber-600" />
              <span>Latest Announcements</span>
            </CardTitle>
            <Button variant="ghost" size="sm">View All</Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {announcements.map((announcement, index) => (
              <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className={`w-3 h-3 rounded-full mt-2 ${
                  announcement.type === 'important' ? 'bg-red-500' :
                  announcement.type === 'event' ? 'bg-emerald-500' :
                  'bg-blue-500'
                }`} />
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{announcement.title}</h4>
                  <p className="text-sm text-gray-600">{announcement.date}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}