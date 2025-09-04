import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Card, CardContent } from '@/components/ui/card'
import { Users, BookOpen, DollarSign, MessageSquare, Calendar, FileText, BarChart3, Shield } from 'lucide-react'

export default function Features() {
  const features = [
    {
      icon: Users,
      title: "Student Information System",
      description: "Comprehensive student profiles, enrollment tracking, and academic history management",
      features: ["Student enrollment & registration", "Academic records management", "Attendance tracking", "Performance analytics"]
    },
    {
      icon: BookOpen,
      title: "Academic Management",
      description: "Complete curriculum and course management with scheduling capabilities",
      features: ["Course catalog management", "Timetable scheduling", "Exam management", "Grade book integration"]
    },
    {
      icon: DollarSign,
      title: "Financial Management",
      description: "Streamlined fee collection, budgeting, and financial reporting",
      features: ["Fee structure management", "Payment tracking", "Financial reports", "Budget planning"]
    },
    {
      icon: MessageSquare,
      title: "Communication Portal",
      description: "Seamless communication between students, parents, teachers, and staff",
      features: ["Instant messaging", "Announcement system", "Parent notifications", "Event updates"]
    },
    {
      icon: Calendar,
      title: "Event & Schedule Management",
      description: "Organize events, manage schedules, and coordinate activities efficiently",
      features: ["Event planning", "Resource booking", "Calendar integration", "Automated reminders"]
    },
    {
      icon: FileText,
      title: "Document Management",
      description: "Centralized document storage with secure access and version control",
      features: ["Document repository", "Digital certificates", "Report generation", "Secure sharing"]
    },
    {
      icon: BarChart3,
      title: "Analytics & Reporting",
      description: "Data-driven insights for informed decision making",
      features: ["Performance dashboards", "Custom reports", "Trend analysis", "Predictive analytics"]
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      description: "Enterprise-grade security with role-based access control",
      features: ["Multi-factor authentication", "Data encryption", "Audit trails", "Compliance tracking"]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      
      <main className="pt-24 pb-20">
        <div className="max-w-6xl mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center space-y-6 mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
              Powerful Features for{' '}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Modern Education
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover how Oxedro ERP can transform your educational institute with cutting-edge features 
              designed for efficiency, security, and growth.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 bg-white/70 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                      <feature.icon className="h-8 w-8 text-white" />
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-2xl font-bold text-gray-900">{feature.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                      <ul className="space-y-2">
                        {feature.features.map((item, idx) => (
                          <li key={idx} className="flex items-center text-gray-600">
                            <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}