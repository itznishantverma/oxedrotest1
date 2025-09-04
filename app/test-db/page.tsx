'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { testDatabaseConnection, getInstituteBySubdomain } from '@/lib/auth'

export default function TestDatabase() {
  const [connectionResult, setConnectionResult] = useState<any>(null)
  const [instituteResult, setInstituteResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const testConnection = async () => {
    setLoading(true)
    try {
      console.log('Testing database connection...')
      const result = await testDatabaseConnection()
      setConnectionResult(result)
      
      console.log('Testing institute lookup...')
      const instituteTest = await getInstituteBySubdomain('springfield')
      setInstituteResult(instituteTest)
    } catch (err) {
      console.error('Test error:', err)
      setConnectionResult({ error: err })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    testConnection()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-gray-900">Database Connection Test</h1>
        
        <Card>
          <CardHeader>
            <CardTitle>Connection Test</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={testConnection} disabled={loading}>
              {loading ? 'Testing...' : 'Test Connection'}
            </Button>
            
            {connectionResult && (
              <div className="bg-gray-100 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">Connection Result:</h3>
                <pre className="text-sm overflow-auto">
                  {JSON.stringify(connectionResult, null, 2)}
                </pre>
              </div>
            )}
            
            {instituteResult && (
              <div className="bg-gray-100 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">Institute Lookup Result:</h3>
                <pre className="text-sm overflow-auto">
                  {JSON.stringify(instituteResult, null, 2)}
                </pre>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}