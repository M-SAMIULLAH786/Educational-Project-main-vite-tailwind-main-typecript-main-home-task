import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

// Simple types for college data
interface College {
  id: number
  name: string
  location: string
  type: string
  students: number
  established: number
  website?: string
}

const Colleges = () => {
  const [colleges, setColleges] = useState<College[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')

  // Simple API URL - change this to your actual API endpoint
  const API_URL = 'http://localhost:3001/api/colleges'

  // Fetch colleges data
  const fetchColleges = async () => {
    try {
      setLoading(true)
      setError(null)

      // Basic axios GET request
      const response = await axios.get('http://localhost:3001/api/colleges')
      setColleges(response.data)
      console.log('Colleges fetched:', response.data)

    } catch (err: any) {
      console.error('Error fetching colleges:', err)

      // If API fails, use mock data for testing
      setError('API not available, showing mock data')
      setColleges(mockColleges)
    } finally {
      setLoading(false)
    }
  }

  // Load data when component mounts
  useEffect(() => {
    fetchColleges()
  }, [])

  // Mock data for testing (when API is not available)
  const mockColleges: College[] = [
    {
      id: 1,
      name: 'Harvard University',
      location: 'Cambridge, MA',
      type: 'Private',
      students: 23000,
      established: 1636,
      website: 'https://harvard.edu'
    },
    {
      id: 2,
      name: 'Stanford University',
      location: 'Stanford, CA',
      type: 'Private',
      students: 17000,
      established: 1885,
      website: 'https://stanford.edu'
    },
    {
      id: 3,
      name: 'MIT',
      location: 'Cambridge, MA',
      type: 'Private',
      students: 11500,
      established: 1861,
      website: 'https://mit.edu'
    },
    {
      id: 4,
      name: 'UC Berkeley',
      location: 'Berkeley, CA',
      type: 'Public',
      students: 45000,
      established: 1868,
      website: 'https://berkeley.edu'
    }
  ]

  // Filter colleges based on search
  const filteredColleges = colleges.filter(college =>
    college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    college.location.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-lg">Loading colleges...</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Colleges Directory</h1>

        {error && (
          <div className="mb-4 p-4 bg-yellow-100 border border-yellow-400 rounded-lg text-yellow-800">
            {error}
          </div>
        )}

        <div className="flex gap-4 mb-6">
          <Input
            placeholder="Search colleges by name or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-md"
          />
          <Button onClick={fetchColleges} variant="outline">
            Refresh Data
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredColleges.map((college) => (
          <Card
            key={college.id}
            className="rounded-2xl border-0 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 shadow-lg hover:shadow-xl transition-all duration-150 hover:scale-[1.02]"
          >
            <CardHeader>
              <CardTitle className="text-xl text-slate-800 dark:text-slate-200">
                {college.name}
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Location:</span>
                <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  {college.location}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Type:</span>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${college.type === 'Private'
                  ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                  : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                  }`}>
                  {college.type}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Students:</span>
                <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  {college.students.toLocaleString()}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Established:</span>
                <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  {college.established}
                </span>
              </div>

              {college.website && (
                <div className="pt-2">
                  <a
                    href={college.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-3 py-1 rounded-xl hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
                  >
                    Visit Website →
                  </a>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredColleges.length === 0 && !loading && (
        <div className="text-center py-12">
          <div className="text-lg text-slate-600 dark:text-slate-400">
            No colleges found matching your search.
          </div>
        </div>
      )}
    </div>
  )
}

export default Colleges