'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { mockAgents } from '@/data'
import { 
  Search, 
  MapPin, 
  Phone, 
  Mail, 
  Star, 
  CheckCircle, 
  Clock,
  User,
  Building,
  Filter
} from 'lucide-react'

interface Agent {
  id: string
  name: string
  email: string
  phone?: string
  bio?: string
  businessName?: string
  businessRegNo?: string
  kraPin?: string
  role: 'AGENT' | 'ADMIN'
  isVerified: boolean
  isApproved: boolean
  avatar?: string
  properties?: {
    _count: number
  }
  createdAt: string
  averageRating?: number
  totalReviews?: number
}

export default function AgentsPage() {
  const { data: session } = useSession()
  const router = useRouter()
  const [agents, setAgents] = useState<Agent[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [filter, setFilter] = useState<'all' | 'verified' | 'approved'>('all')
  const [sortBy, setSortBy] = useState<'name' | 'rating' | 'properties'>('name')

  useEffect(() => {
    fetchAgents()
  }, [searchQuery, filter, sortBy])

  const fetchAgents = async () => {
    try {
      setLoading(true)
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Use mock agents with additional properties for display
      const agentsWithDetails = mockAgents.map(agent => ({
        ...agent,
        role: 'AGENT' as const,
        isVerified: true,
        isApproved: true,
        avatar: `/images/agents/${agent.name.toLowerCase().replace(' ', '-')}.jpg`,
        properties: { _count: Math.floor(Math.random() * 20) + 5 },
        averageRating: 4.5 + Math.random() * 0.5,
        totalReviews: Math.floor(Math.random() * 50) + 10,
        bio: `Professional real estate agent with expertise in the Kenyan property market. Specialized in residential and commercial properties across Nairobi and surrounding areas.`,
        createdAt: new Date().toISOString()
      }))
      
      setAgents(agentsWithDetails)
    } catch (error) {
      console.error('Error fetching agents:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleContactAgent = (agentId: string) => {
    if (!session) {
      router.push('/auth/signin')
      return
    }
    router.push(`/messages?agent=${agentId}`)
  }

  const filteredAgents = agents.filter(agent => {
    const matchesSearch = !searchQuery || 
      agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.businessName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.bio?.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesFilter = filter === 'all' || 
      (filter === 'verified' && agent.isVerified) ||
      (filter === 'approved' && agent.isApproved)
    
    return matchesSearch && matchesFilter
  })

  const sortedAgents = [...filteredAgents].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name)
      case 'rating':
        return (b.averageRating || 0) - (a.averageRating || 0)
      case 'properties':
        return (b.properties?._count || 0) - (a.properties?._count || 0)
      default:
        return 0
    }
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <User className="h-6 w-6 text-blue-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Property Agents</h1>
                <p className="text-sm text-gray-600">Connect with verified real estate professionals</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link href="/properties" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                Browse Properties
              </Link>
              {session && (
                <Button onClick={() => router.push('/agents/become-agent')}>
                  Become an Agent
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">Agents</span>
        </nav>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search agents by name, business, or expertise..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Filters */}
              <div className="flex gap-2">
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value as any)}
                  className="px-3 py-2 border border-gray-300 rounded-md bg-white text-sm"
                >
                  <option value="all">All Agents</option>
                  <option value="verified">Verified Only</option>
                  <option value="approved">Approved Only</option>
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-3 py-2 border border-gray-300 rounded-md bg-white text-sm"
                >
                  <option value="name">Sort by Name</option>
                  <option value="rating">Sort by Rating</option>
                  <option value="properties">Sort by Properties</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Featured Agents Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Featured Agents</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedAgents.slice(0, 3).map((agent) => (
              <Card key={agent.id} className="hover:shadow-lg transition-shadow cursor-pointer group">
                <div className="relative">
                  {/* Agent Avatar */}
                  <div className="h-48 bg-gradient-to-br from-blue-100 to-blue-200 rounded-t-lg flex items-center justify-center">
                    {agent.avatar ? (
                      <img
                        src={agent.avatar}
                        alt={agent.name}
                        className="w-20 h-20 rounded-full border-4 border-white shadow-lg object-cover"
                        onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                          const target = e.target as HTMLImageElement
                          target.src = 'https://images.unsplash.com/photo-1507003217690-6b9c6b9b9b9f?w=80&h=80&fit=crop&crop=face'
                        }}
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center">
                        <User className="h-10 w-10 text-white" />
                      </div>
                    )}
                  </div>

                  {/* Status Badges */}
                  <div className="absolute top-4 right-4 flex gap-2">
                    {agent.isVerified && (
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                    {agent.isApproved && (
                      <Badge className="bg-blue-100 text-blue-800">
                        <Building className="h-3 w-3 mr-1" />
                        Approved
                      </Badge>
                    )}
                  </div>
                </div>

                <CardContent className="p-6">
                  {/* Agent Info */}
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      <Link href={`/agents/${agent.id}`} className="hover:text-blue-600 transition-colors">
                        {agent.name}
                      </Link>
                    </h3>
                    {agent.businessName && (
                      <p className="text-sm text-gray-600 mb-2">
                        {agent.businessName}
                      </p>
                    )}
                    {agent.bio && (
                      <p className="text-sm text-gray-700 line-clamp-3">
                        {agent.bio}
                      </p>
                    )}
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-2 mb-4">
                    {agent.phone && (
                      <div className="flex items-center text-sm text-gray-600">
                        <Phone className="h-4 w-4 mr-2" />
                        {agent.phone}
                      </div>
                    )}
                    <div className="flex items-center text-sm text-gray-600">
                      <Mail className="h-4 w-4 mr-2" />
                      {agent.email}
                    </div>
                    {agent.properties && (
                      <div className="flex items-center text-sm text-gray-600">
                        <Building className="h-4 w-4 mr-2" />
                        {agent.properties._count} properties
                      </div>
                    )}
                  </div>

                  {/* Rating */}
                  {agent.averageRating && (
                    <div className="flex items-center mb-4">
                      <Star className="h-4 w-4 text-yellow-500 mr-1" />
                      <span className="text-sm font-medium text-gray-900">
                        {agent.averageRating.toFixed(1)}
                      </span>
                      {agent.totalReviews && (
                        <span className="text-sm text-gray-600 ml-1">
                          ({agent.totalReviews} reviews)
                        </span>
                      )}
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => router.push(`/agents/${agent.id}`)}
                      className="flex-1"
                    >
                      View Profile
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleContactAgent(agent.id)}
                      className="flex-1"
                    >
                      <Phone className="h-4 w-4 mr-1" />
                      Contact
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* All Agents Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">All Agents</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedAgents.slice(3).map((agent) => (
              <Card key={agent.id} className="hover:shadow-lg transition-shadow cursor-pointer group">
                <div className="relative">
                  {/* Agent Avatar */}
                  <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 rounded-t-lg flex items-center justify-center">
                    {agent.avatar ? (
                      <img
                        src={agent.avatar}
                        alt={agent.name}
                        className="w-20 h-20 rounded-full border-4 border-white shadow-lg object-cover"
                        onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                          const target = e.target as HTMLImageElement
                          target.src = 'https://images.unsplash.com/photo-1507003217690-6b9c6b9b9b9f?w=80&h=80&fit=crop&crop=face'
                        }}
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-full bg-gray-600 flex items-center justify-center">
                        <User className="h-10 w-10 text-white" />
                      </div>
                    )}
                  </div>

                  {/* Status Badges */}
                  <div className="absolute top-4 right-4 flex gap-2">
                    {agent.isVerified && (
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                    {agent.isApproved && (
                      <Badge className="bg-blue-100 text-blue-800">
                        <Building className="h-3 w-3 mr-1" />
                        Approved
                      </Badge>
                    )}
                  </div>
                </div>

                <CardContent className="p-6">
                  {/* Agent Info */}
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      <Link href={`/agents/${agent.id}`} className="hover:text-blue-600 transition-colors">
                        {agent.name}
                      </Link>
                    </h3>
                    {agent.businessName && (
                      <p className="text-sm text-gray-600 mb-2">
                        {agent.businessName}
                      </p>
                    )}
                    {agent.bio && (
                      <p className="text-sm text-gray-700 line-clamp-3">
                        {agent.bio}
                      </p>
                    )}
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-2 mb-4">
                    {agent.phone && (
                      <div className="flex items-center text-sm text-gray-600">
                        <Phone className="h-4 w-4 mr-2" />
                        {agent.phone}
                      </div>
                    )}
                    <div className="flex items-center text-sm text-gray-600">
                      <Mail className="h-4 w-4 mr-2" />
                      {agent.email}
                    </div>
                    {agent.properties && (
                      <div className="flex items-center text-sm text-gray-600">
                        <Building className="h-4 w-4 mr-2" />
                        {agent.properties._count} properties
                      </div>
                    )}
                  </div>

                  {/* Rating */}
                  {agent.averageRating && (
                    <div className="flex items-center mb-4">
                      <Star className="h-4 w-4 text-yellow-500 mr-1" />
                      <span className="text-sm font-medium text-gray-900">
                        {agent.averageRating.toFixed(1)}
                      </span>
                      {agent.totalReviews && (
                        <span className="text-sm text-gray-600 ml-1">
                          ({agent.totalReviews} reviews)
                        </span>
                      )}
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => router.push(`/agents/${agent.id}`)}
                      className="flex-1"
                    >
                      View Profile
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleContactAgent(agent.id)}
                      className="flex-1"
                    >
                      <Phone className="h-4 w-4 mr-1" />
                      Contact
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <div className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">KenyaRentals</h3>
              <p className="text-gray-300 text-sm">
                Your trusted partner in finding the perfect rental property
              </p>
              <div className="flex space-x-4 mt-4">
                <Link href="/" className="text-gray-300 hover:text-white">
                  Home
                </Link>
                <Link href="/properties" className="text-gray-300 hover:text-white">
                  Properties
                </Link>
                <Link href="/agents" className="text-gray-300 hover:text-white">
                  Agents
                </Link>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <div className="space-y-2">
                <Link href="/properties?type=apartment" className="text-gray-300 hover:text-white text-sm">
                  Apartments
                </Link>
                <Link href="/properties?type=house" className="text-gray-300 hover:text-white text-sm">
                  Houses
                </Link>
                <Link href="/agents/become-agent" className="text-gray-300 hover:text-white text-sm">
                  Become an Agent
                </Link>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <div className="space-y-2">
                <Link href="/auth/signin" className="text-gray-300 hover:text-white text-sm">
                  Sign In
                </Link>
                <Link href="/auth/signup" className="text-gray-300 hover:text-white text-sm">
                  Sign Up
                </Link>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Legal</h3>
              <div className="space-y-2">
                <Link href="/privacy" className="text-gray-300 hover:text-white text-sm">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="text-gray-300 hover:text-white text-sm">
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
