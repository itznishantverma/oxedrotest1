'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Users, 
  BookOpen, 
  Calendar, 
  ClipboardCheck,
  TrendingUp,
  Clock,
  FileText,
  User
} from 'lucide-react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { getCurrentUser, getUserProfile } from '@/lib/auth'

export default function TeacherDashboard() {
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

  const todayClasses = [
    { class: "Grade 10A - Mathematics", time: "09:00 AM", room: "Room 101", students: 28 },
    { class: "Grade 10B - Mathematics", time: "11:00 AM", room: "Room 101", students: 30 },
    { class: "Grade 11A - Advanced Math", time: "02:00 PM", room: "Room 203", students: 25 }
  ]

  const pendingTasks = [
    { task: "Grade Math Test - Grade 10A", priority: "high", due: "Today" },
    { task: "Prepare Lesson Plan - Week 4", priority: "medium", due: "Tomorrow" },
    { task: "Submit Monthly Report", priority: "low", due: "Jan 30" }
  ]

  const classPerformance = [
    { class: "Grade 10A", avgScore: 85, attendance: 94 },
    { class: "Grade 10B", avgScore: 78, attendance: 91 },
    { class: "Grade 11A", avgScore: 92, attendance: 97 }
  ]

  return (
    <DashboardLayout role="teacher">
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-emerald-600 to-blue-600 rounded-2xl p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                Good morning, {userProfile?.first_name ? `Prof. ${userProfile.first_name}` : 'Professor'}!
              </h1>
              <p className="text-emerald-100">You have 3 classes scheduled for today</p>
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
            { label: "Total Students", value: "83", icon: Users, color: "blue" },
            { label: "Classes Today", value: "3", icon: BookOpen, color: "emerald" },
            { label: "Pending Grades", value: "12", icon: FileText, color: "amber" },
            { label: "Attendance Rate", value: "94%", icon: ClipboardCheck, color: "indigo" }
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
                <Calendar className="h-5 w-5 text-emerald-600" />
                <span>Today's Classes</span>
              </CardTitle>
              <Button variant="ghost" size="sm">View Full Schedule</Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {todayClasses.map((class_, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div>
                    <h4 className="font-semibold text-gray-900">{class_.class}</h4>
                    <p className="text-sm text-gray-600">{class_.room} • {class_.students} students</p>
                  </div>
                  <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                    {class_.time}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Class Performance */}
          <Card className="border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-blue-600" />
                <span>Class Performance</span>
              </CardTitle>
              <Button variant="ghost" size="sm">Detailed Report</Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {classPerformance.map((class_, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-gray-900">{class_.class}</h4>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Avg Score</p>
                      <p className="text-lg font-bold text-emerald-600">{class_.avgScore}%</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Attendance</p>
                      <p className="text-lg font-bold text-blue-600">{class_.attendance}%</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Pending Tasks */}
        <Card className="border-0 bg-white/70 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-amber-600" />
              <span>Pending Tasks</span>
            </CardTitle>
            <Button variant="ghost" size="sm">View All Tasks</Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {pendingTasks.map((task, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div>
                  <h4 className="font-semibold text-gray-900">{task.task}</h4>
                  <p className="text-sm text-gray-600">Due: {task.due}</p>
                </div>
                <Badge className={
                  task.priority === 'high' ? 'bg-red-100 text-red-800' :
                  task.priority === 'medium' ? 'bg-amber-100 text-amber-800' :
                  'bg-green-100 text-green-800'
                }>
                  {task.priority}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}