import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { FaGraduationCap, FaClock, FaBook, FaBuilding } from 'react-icons/fa'

const Degree = () => {
    const [searchQuery, setSearchQuery] = useState('')

    // Mock data for now
    const degrees = [
        {
            id: '1',
            name: 'Computer Science',
            type: 'Bachelor',
            department: 'Engineering',
            duration: '4 years',
            credits: 120,
            description: 'Comprehensive program in computer science and software engineering'
        },
        {
            id: '2',
            name: 'Business Administration',
            type: 'Master',
            department: 'Business',
            duration: '2 years',
            credits: 60,
            description: 'Advanced business management and leadership program'
        },
        {
            id: '3',
            name: 'Psychology',
            type: 'Bachelor',
            department: 'Liberal Arts',
            duration: '4 years',
            credits: 120,
            description: 'Study of human behavior and mental processes'
        }
    ]

    const filteredDegrees = degrees.filter(degree =>
        degree.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        degree.department.toLowerCase().includes(searchQuery.toLowerCase())
    )

    return (
        <div className="container mx-auto p-6 space-y-6">
            <div className="flex flex-col space-y-4">
                <h1 className="text-3xl font-bold">Degree Programs</h1>
                <p className="text-muted-foreground">Explore our comprehensive degree programs</p>

                {/* Search */}
                <div className="w-full max-w-sm">
                    <Input
                        placeholder="Search degrees..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full"
                    />
                </div>
            </div>

            {/* Degrees Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDegrees.map((degree) => (
                    <Card key={degree.id} className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <div className="flex items-center space-x-2">
                                <FaGraduationCap className="text-primary h-5 w-5" />
                                <CardTitle className="text-lg">{degree.name}</CardTitle>
                            </div>
                            <CardDescription>{degree.description}</CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                <Badge variant="secondary">{degree.type}</Badge>
                                <Badge variant="outline">{degree.department}</Badge>
                            </div>

                            <div className="space-y-2 text-sm text-muted-foreground">
                                <div className="flex items-center space-x-2">
                                    <FaClock className="h-4 w-4" />
                                    <span>{degree.duration}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <FaBook className="h-4 w-4" />
                                    <span>{degree.credits} credits</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <FaBuilding className="h-4 w-4" />
                                    <span>{degree.department}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {filteredDegrees.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-muted-foreground">No degrees found matching your search.</p>
                </div>
            )}
        </div>
    )
}

export default Degree
