'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { GraduationCap, Users, UserCheck, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { signInWithInstitute, getInstituteBySubdomain } from '@/lib/auth'
import { testDatabaseConnection } from '@/lib/auth'
import type { Institute } from '@/types/database'

export default function InstitutePortal() {
  const [institute, setInstitute] = useState<Institute | null>(null)
  const [loading, setLoading] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [activeTab, setActiveTab] = useState('student')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  useEffect(() => {
    const loadInstitute = async () => {
      try {
        // Test database connection first
        console.log('Testing database connection...')
        await testDatabaseConnection()
        
        // Extract subdomain from hostname or URL
        const hostname = window.location.hostname
        let instituteSubdomain = 'springfield' // Default for development
        
        if (hostname !== 'localhost' && hostname !== '127.0.0.1') {
          // Production: extract subdomain
          const parts = hostname.split('.')
          if (parts.length > 2) {
            instituteSubdomain = parts[0]
          }
        } else {
          // Development: check if we're on a specific path or use default
          const pathname = window.location.pathname
          if (pathname.includes('/institute/')) {
            const pathParts = pathname.split('/')
            const instituteIndex = pathParts.indexOf('institute')
            if (pathParts[instituteIndex + 1]) {
              instituteSubdomain = pathParts[instituteIndex + 1]
            }
          }
        }
        
        const { data, error } = await getInstituteBySubdomain(instituteSubdomain)
        
        if (error || !data) {
          setError(`Institute "${instituteSubdomain}" not found. Please check the URL or contact support.`)
        } else {
          setInstitute(data)
        }
      } catch (err) {
        setError('Failed to load institute information. Please try again.')
        console.error('Institute loading error:', err)
      } finally {
        setLoading(false)
      }
    }

    loadInstitute()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!institute) return
    
    setIsLoading(true)
    setError('')
    
    try {
      // Map tab selection to actual user roles
      const expectedRoleType = activeTab === 'student' ? 'student' : undefined
      const result = await signInWithInstitute(email, password, institute.id, expectedRoleType)
      
      if (result.success && result.profile) {
        // Redirect to appropriate dashboard
        router.push(`/dashboard/${result.profile.role}`)
      } else {
        setError(result.error || 'Invalid credentials')
      }
    } catch (err) {
      setError('An error occurred during login. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center animate-pulse">
            <GraduationCap className="h-8 w-8 text-white" />
          </div>
          <p className="text-gray-600">Loading institute information...</p>
        </div>
      </div>
    )
  }

  if (error && !institute) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50 flex items-center justify-center p-4">
        <Card className="border-0 bg-white/80 backdrop-blur-md shadow-2xl max-w-md w-full">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-2xl flex items-center justify-center">
              <AlertCircle className="h-8 w-8 text-red-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Institute Not Found</h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <Link href="/">
              <Button>Back to Oxedro</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50 flex items-center justify-center p-4">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-lg space-y-8 relative z-10">
        {/* Logo */}
        <div className="text-center">
          <Link href="/" className="inline-flex items-center space-x-2">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
              <GraduationCap className="h-7 w-7 text-white" />
            </div>
            <span className="text-3xl font-bold text-gray-900">Oxedro</span>
          </Link>
        </div>

        {/* Institute Info Card */}
        <Card className="border-0 bg-white/80 backdrop-blur-md shadow-2xl">
          <CardContent className="p-8">
            <div className="text-center space-y-4 mb-8">
              <div className="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center overflow-hidden">
                {institute?.logo_url ? (
                  <img 
                    src={institute.logo_url} 
                    alt={`${institute.name} logo`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center">
                    <GraduationCap className="h-10 w-10 text-white" />
                  </div>
                )}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{institute?.name}</h1>
                <p className="text-gray-600">{institute?.description || 'Educational Excellence'}</p>
              </div>
            </div>

            {error && (
              <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-3 rounded-lg mb-6">
                <AlertCircle className="h-5 w-5 flex-shrink-0" />
                <p className="text-sm">{error}</p>
              </div>
            )}

            {/* Login Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="student" className="flex items-center space-x-2">
                  <Users className="h-4 w-4" />
                  <span>Student</span>
                </TabsTrigger>
                <TabsTrigger value="faculty" className="flex items-center space-x-2">
                  <UserCheck className="h-4 w-4" />
                  <span>Faculty/Staff</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="student" className="space-y-6">
                <div className="text-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Student Login</h3>
                  <p className="text-sm text-gray-600">Access your academic portal</p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Student Email or ID
                    </label>
                    <Input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={`student@${institute?.subdomain}.edu or S12345`}
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Password
                    </label>
                    <Input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      required
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-blue-600 hover:bg-blue-700 py-3"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Signing In...' : 'Sign In as Student'}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="faculty" className="space-y-6">
                <div className="text-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Faculty/Staff Login</h3>
                  <p className="text-sm text-gray-600">Access your management portal</p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={`faculty@${institute?.subdomain}.edu`}
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Password
                    </label>
                    <Input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      required
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-indigo-600 hover:bg-indigo-700 py-3"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Signing In...' : 'Sign In as Faculty/Staff'}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>

            {/* Help Section */}
            <div className="border-t border-gray-200 pt-6 space-y-4">
              <div className="flex items-center space-x-2 text-amber-600 bg-amber-50 p-3 rounded-lg">
                <AlertCircle className="h-5 w-5 flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-medium">Need an account?</p>
                  <p>Contact your administration for new account creation.</p>
                </div>
              </div>
              
              <div className="text-center">
                <Link 
                  href="/institute/forgot-password" 
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  Forgot your password?
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Back to Main Site */}
        <div className="text-center">
          <Link href="/" className="text-gray-600 hover:text-gray-900 text-sm font-medium">
            ← Back to Oxedro.tech
          </Link>
        </div>
      </div>
    </div>
  )
}