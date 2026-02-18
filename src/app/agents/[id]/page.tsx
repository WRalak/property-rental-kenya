'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { mockAgents, mockProperties } from '@/data'
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Star, 
  CheckCircle, 
  Building,
  Calendar,
  MessageSquare,
  ArrowLeft,
  Shield,
  FileText,
  Award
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

interface Property {
  id: string
  title: string
  type: string
  location: string
  price: number
  bedrooms: number
  bathrooms: number
  size: number
  status: string
  images: Array<{ url: string }>
  createdAt: string
}

interface Review {
  id: string
  rating: number
  comment: string
  createdAt: string
  user: {
    name: string
    email: string
  }
}

export default function AgentProfilePage() {
  const { data: session } = useSession()
  const router = useRouter()
  const params = useParams()
  const [agent, setAgent] = useState<Agent | null>(null)
  const [properties, setProperties] = useState<Property[]>([])
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('about')

  useEffect(() => {
    if (params.id) {
      fetchAgentData()
    }
  }, [params.id])

  const fetchAgentData = async () => {
    try {
      setLoading(true)
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Find agent from mock data
      const foundAgent = mockAgents.find(agent => agent.id === params.id)
      
      if (!foundAgent) {
        throw new Error('Agent not found')
      }
      
      // Enhance agent with additional properties for display
      const enhancedAgent = {
        ...foundAgent,
        role: 'AGENT' as const,
        isVerified: true,
        isApproved: true,
        avatar: `/images/agents/${foundAgent.name.toLowerCase().replace(' ', '-')}.jpg`,
        properties: { _count: Math.floor(Math.random() * 20) + 5 },
        averageRating: 4.5 + Math.random() * 0.5,
        totalReviews: Math.floor(Math.random() * 50) + 10,
        bio: `Professional real estate agent with expertise in the Kenyan property market. Specialized in residential and commercial properties across Nairobi and surrounding areas.`,
        createdAt: new Date().toISOString()
      }
      
      // Find properties for this agent and adapt to local Property interface
      const agentProperties = mockProperties
        .filter(p => p.agentId === foundAgent.id)
        .map(p => ({
          id: p.id,
          title: p.title,
          type: p.type,
          location: p.location,
          price: p.price,
          bedrooms: p.bedrooms,
          bathrooms: p.bathrooms,
          size: p.area, // Use area as size
          status: p.status,
          images: p.images.map(img => ({ url: img.imageUrl })),
          createdAt: p.createdAt
        }))
      
      // Generate mock reviews
      const mockReviews = [
        {
          id: '1',
          rating: 5,
          comment: 'Excellent service! Found my dream home quickly.',
          createdAt: new Date().toISOString(),
          user: { name: 'John Doe', email: 'john@example.com' }
        },
        {
          id: '2',
          rating: 4,
          comment: 'Very professional and helpful throughout the process.',
          createdAt: new Date().toISOString(),
          user: { name: 'Jane Smith', email: 'jane@example.com' }
        }
      ]
      
      setAgent(enhancedAgent)
      setProperties(agentProperties)
      setReviews(mockReviews)
    } catch (error) {
      console.error('Error fetching agent data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleContactAgent = () => {
    if (!session) {
      router.push('/auth/signin')
      return
    }
    router.push(`/messages?agent=${params.id}`)
  }

  const handleRequestApproval = async () => {
    if (!session) {
      router.push('/auth/signin')
      return
    }

    try {
      const response = await fetch('/api/admin/agents/request-approval', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-email': session.user?.email || ''
        },
        body: JSON.stringify({
          agentId: params.id,
          message: 'Please review and approve my agent application'
        })
      })

      if (response.ok) {
        alert('Approval request sent successfully!')
      }
    } catch (error) {
      console.error('Error sending approval request:', error)
      alert('Failed to send approval request')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!agent) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Agent Not Found</h3>
            <p className="text-gray-600 mb-4">
              The agent you're looking for doesn't exist or has been removed.
            </p>
            <Button onClick={() => router.push('/agents')}>
              Back to Agents
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center">
            <Button
              variant="outline"
              onClick={() => router.push('/agents')}
              className="mr-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Agents
            </Button>
            <h1 className="text-2xl font-bold text-gray-900">{agent.name}</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Agent Info */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  Agent Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Avatar and Basic Info */}
                <div className="text-center">
                  <div className="relative inline-block">
                    {agent.avatar ? (
                      <img
                        src={agent.avatar}
                        alt={agent.name}
                        className="w-24 h-24 rounded-full border-4 border-white shadow-lg"
                      />
                    ) : (
                      <div className="w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center">
                        <User className="h-12 w-12 text-white" />
                      </div>
                    )}
                    
                    {/* Status Badges */}
                    <div className="absolute -bottom-2 -right-2 flex gap-2">
                      {agent.isVerified && (
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Verified
                        </Badge>
                      )}
                      {agent.isApproved && (
                        <Badge className="bg-blue-100 text-blue-800">
                          <Shield className="h-3 w-3 mr-1" />
                          Approved
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <h2 className="text-xl font-bold text-gray-900 mt-4">{agent.name}</h2>
                  {agent.businessName && (
                    <p className="text-lg text-gray-600">{agent.businessName}</p>
                  )}
                </div>

                {/* Contact Information */}
                <div className="space-y-4">
                  <div className="flex items-center text-gray-600">
                    <Mail className="h-4 w-4 mr-3" />
                    <span>{agent.email}</span>
                  </div>
                  
                  {agent.phone && (
                    <div className="flex items-center text-gray-600">
                      <Phone className="h-4 w-4 mr-3" />
                      <span>{agent.phone}</span>
                    </div>
                  )}
                  
                  {agent.createdAt && (
                    <div className="flex items-center text-gray-600">
                      <Calendar className="h-4 w-4 mr-3" />
                      <span>Member since {new Date(agent.createdAt).getFullYear()}</span>
                    </div>
                  )}
                </div>

                {/* Business Details */}
                {(agent.businessRegNo || agent.kraPin) && (
                  <div className="border-t pt-4">
                    <h3 className="font-semibold text-gray-900 mb-3">Business Details</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      {agent.businessRegNo && (
                        <div>
                          <span className="font-medium">Business Reg No:</span> {agent.businessRegNo}
                        </div>
                      )}
                      {agent.kraPin && (
                        <div>
                          <span className="font-medium">KRA PIN:</span> {agent.kraPin}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Bio */}
                {agent.bio && (
                  <div className="border-t pt-4">
                    <h3 className="font-semibold text-gray-900 mb-3">About</h3>
                    <p className="text-gray-700 leading-relaxed">{agent.bio}</p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="border-t pt-4 space-y-3">
                  <Button
                    onClick={handleContactAgent}
                    className="w-full"
                  >
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Contact Agent
                  </Button>
                  
                  {!agent.isApproved && session && (
                    <Button
                      onClick={handleRequestApproval}
                      variant="outline"
                      className="w-full"
                    >
                      <Award className="h-4 w-4 mr-2" />
                      Request Approval
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs Section */}
          <div className="lg:col-span-2">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="about">About</TabsTrigger>
                <TabsTrigger value="properties">Properties ({properties.length})</TabsTrigger>
                <TabsTrigger value="reviews">Reviews ({reviews.length})</TabsTrigger>
              </TabsList>

              {/* About Tab */}
              <TabsContent value="about" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Statistics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-blue-600">
                          {properties.length}
                        </div>
                        <div className="text-sm text-gray-600">Properties Listed</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-green-600">
                          {agent.averageRating?.toFixed(1) || 'N/A'}
                        </div>
                        <div className="text-sm text-gray-600">Average Rating</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-purple-600">
                          {reviews.length}
                        </div>
                        <div className="text-sm text-gray-600">Total Reviews</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-orange-600">
                          {agent.isVerified ? 'Yes' : 'No'}
                        </div>
                        <div className="text-sm text-gray-600">Verified Status</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Properties Tab */}
              <TabsContent value="properties" className="space-y-6">
                {properties.length === 0 ? (
                  <Card>
                    <CardContent className="p-12 text-center">
                      <Building className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No Properties Listed</h3>
                      <p className="text-gray-600">
                        This agent hasn't listed any properties yet.
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {properties.map((property) => (
                      <Card key={property.id} className="hover:shadow-lg transition-shadow">
                        <div className="relative">
                          {property.images && property.images.length > 0 && (
                            <img
                              src={property.images[0].url}
                              alt={property.title}
                              className="w-full h-48 object-cover rounded-t-lg"
                            />
                          )}
                        </div>
                        <CardContent className="p-6">
                          <h3 className="font-semibold text-gray-900 mb-2">{property.title}</h3>
                          <div className="space-y-2 text-sm text-gray-600">
                            <div className="flex items-center">
                              <MapPin className="h-4 w-4 mr-2" />
                              {property.location}
                            </div>
                            <div className="flex items-center">
                              <Building className="h-4 w-4 mr-2" />
                              {property.type} • {property.bedrooms} bed • {property.bathrooms} bath
                            </div>
                            <div className="flex items-center font-bold text-green-600">
                              KES {property.price.toLocaleString()}/month
                            </div>
                          </div>
                          <Button
                            onClick={() => router.push(`/properties/${property.id}`)}
                            className="w-full mt-4"
                          >
                            View Property
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>

              {/* Reviews Tab */}
              <TabsContent value="reviews" className="space-y-6">
                {reviews.length === 0 ? (
                  <Card>
                    <CardContent className="p-12 text-center">
                      <Star className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No Reviews Yet</h3>
                      <p className="text-gray-600">
                        Be the first to leave a review for this agent.
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {reviews.map((review) => (
                      <Card key={review.id}>
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center">
                              <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                                <User className="h-5 w-5 text-gray-600" />
                              </div>
                              <div className="ml-3">
                                <div className="font-medium text-gray-900">
                                  {review.user.name}
                                </div>
                                <div className="text-sm text-gray-600">
                                  {review.user.email}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center">
                              <Star className="h-4 w-4 text-yellow-500 mr-1" />
                              <span className="font-medium">{review.rating.toFixed(1)}</span>
                              <span className="text-sm text-gray-600 ml-2">
                                {new Date(review.createdAt).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                          <p className="text-gray-700 leading-relaxed">{review.comment}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
