'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Sparkles, 
  RefreshCw,
  TrendingUp,
  MapPin,
  Bed,
  Bath,
  Square,
  DollarSign,
  Star,
  Info
} from 'lucide-react'
import Link from 'next/link'

interface Recommendation {
  property: any
  score: number
  reasons: string[]
  matchLevel: 'low' | 'medium' | 'high'
}

interface UserProfile {
  budget: number
  preferredLocation: string
  preferredType: string
  bedrooms: number
  mustHaveFeatures: string[]
  lifestyle: string
}

export default function PropertyRecommendations() {
  const { data: session } = useSession()
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [showCustomProfile, setShowCustomProfile] = useState(false)

  useEffect(() => {
    if (session) {
      fetchRecommendations()
    }
  }, [session])

  const fetchRecommendations = async (customProfile?: UserProfile) => {
    setIsLoading(true)
    setError('')

    try {
      const response = await fetch('/api/ai/recommendations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-email': session?.user?.email || ''
        },
        body: JSON.stringify({
          userProfile: customProfile || {
            budget: 50000,
            preferredLocation: 'Nairobi',
            preferredType: 'Apartment',
            bedrooms: 2,
            mustHaveFeatures: [],
            lifestyle: 'Standard'
          },
          limit: 10
        })
      })

      if (response.ok) {
        const data = await response.json()
        setRecommendations(data.recommendations || [])
        setUserProfile(data.userProfile)
      } else {
        const errorData = await response.json()
        setError(errorData.error || 'Failed to get recommendations')
      }
    } catch (error) {
      console.error('Error fetching recommendations:', error)
      setError('Failed to get recommendations. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const getMatchLevelColor = (level: string) => {
    switch (level) {
      case 'high': return 'bg-green-100 text-green-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  if (!session) return null

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center">
              <Sparkles className="h-5 w-5 mr-2 text-purple-600" />
              AI Property Recommendations
            </CardTitle>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowCustomProfile(!showCustomProfile)}
              >
                <Info className="h-4 w-4 mr-1" />
                {showCustomProfile ? 'Hide' : 'Customize'} Profile
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => fetchRecommendations()}
                disabled={isLoading}
              >
                <RefreshCw className={`h-4 w-4 mr-1 ${isLoading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {userProfile && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Your Profile</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Budget:</span>
                  <p className="font-medium">KES {userProfile.budget.toLocaleString()}</p>
                </div>
                <div>
                  <span className="text-gray-600">Location:</span>
                  <p className="font-medium">{userProfile.preferredLocation}</p>
                </div>
                <div>
                  <span className="text-gray-600">Type:</span>
                  <p className="font-medium">{userProfile.preferredType}</p>
                </div>
                <div>
                  <span className="text-gray-600">Bedrooms:</span>
                  <p className="font-medium">{userProfile.bedrooms}</p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Custom Profile Form */}
      {showCustomProfile && (
        <Card>
          <CardHeader>
            <CardTitle>Customize Your Preferences</CardTitle>
          </CardHeader>
          <CardContent>
            <CustomProfileForm
              currentProfile={userProfile || undefined}
              onSubmit={(profile) => fetchRecommendations(profile)}
            />
          </CardContent>
        </Card>
      )}

      {/* Error */}
      {error && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <p className="text-red-600">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* Loading */}
      {isLoading && (
        <Card>
          <CardContent className="p-8 text-center">
            <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-600" />
            <p>AI is analyzing properties for you...</p>
          </CardContent>
        </Card>
      )}

      {/* Recommendations */}
      {recommendations.length > 0 && !isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendations.map((rec, index) => (
            <Card key={rec.property.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Badge className={getMatchLevelColor(rec.matchLevel)}>
                    {rec.matchLevel.toUpperCase()} MATCH
                  </Badge>
                  <div className="flex items-center">
                    <TrendingUp className={`h-4 w-4 mr-1 ${getScoreColor(rec.score)}`} />
                    <span className={`font-bold ${getScoreColor(rec.score)}`}>
                      {rec.score}%
                    </span>
                  </div>
                </div>
                <CardTitle className="text-lg">{rec.property.title}</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Property Image */}
                {rec.property.images && rec.property.images.length > 0 && (
                  <div className="mb-4">
                    <img
                      src={rec.property.images[0].url}
                      alt={rec.property.title}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                )}

                {/* Property Details */}
                <div className="space-y-3">
                  <div className="flex items-center text-gray-600">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="text-sm">{rec.property.location}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Bed className="h-4 w-4 mr-1" />
                        <span>{rec.property.bedrooms}</span>
                      </div>
                      <div className="flex items-center">
                        <Bath className="h-4 w-4 mr-1" />
                        <span>{rec.property.bathrooms}</span>
                      </div>
                      <div className="flex items-center">
                        <Square className="h-4 w-4 mr-1" />
                        <span>{rec.property.size}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <DollarSign className="h-4 w-4 mr-1 text-green-600" />
                      <span className="font-bold text-green-600">
                        KES {rec.property.price.toLocaleString()}/mo
                      </span>
                    </div>
                    {rec.property.agent?.isVerified && (
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                        <Star className="h-3 w-3 mr-1" />
                        Verified Agent
                      </Badge>
                    )}
                  </div>

                  {/* AI Reasons */}
                  {rec.reasons.length > 0 && (
                    <div className="bg-purple-50 p-3 rounded-lg">
                      <p className="text-sm font-medium text-purple-800 mb-2">
                        Why this matches:
                      </p>
                      <ul className="text-xs text-purple-700 space-y-1">
                        {rec.reasons.slice(0, 3).map((reason, idx) => (
                          <li key={idx} className="flex items-start">
                            <span className="mr-1">•</span>
                            <span>{reason}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex space-x-2 pt-3">
                    <Link href={`/properties/${rec.property.id}`} className="flex-1">
                      <Button size="sm" className="w-full">
                        View Details
                      </Button>
                    </Link>
                    <Link href={`/messages?agent=${rec.property.agentId}`} className="flex-1">
                      <Button size="sm" variant="outline" className="w-full">
                        Contact Agent
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* No Recommendations */}
      {recommendations.length === 0 && !isLoading && !error && (
        <Card>
          <CardContent className="p-8 text-center">
            <Sparkles className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No Recommendations Yet
            </h3>
            <p className="text-gray-600">
              Start browsing properties and we'll learn your preferences to provide personalized recommendations.
            </p>
            <Link href="/properties" className="mt-4 inline-block">
              <Button>Browse Properties</Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

function CustomProfileForm({ 
  currentProfile, 
  onSubmit 
}: { 
  currentProfile?: UserProfile
  onSubmit: (profile: UserProfile) => void 
}) {
  const [profile, setProfile] = useState<UserProfile>(
    currentProfile || {
      budget: 50000,
      preferredLocation: 'Nairobi',
      preferredType: 'Apartment',
      bedrooms: 2,
      mustHaveFeatures: [],
      lifestyle: 'Standard'
    }
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(profile)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Budget (KES)</label>
          <input
            type="number"
            value={profile.budget}
            onChange={(e) => setProfile(prev => ({ ...prev, budget: parseInt(e.target.value) || 0 }))}
            className="w-full p-2 border rounded-md"
            min="1000"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Preferred Location</label>
          <input
            type="text"
            value={profile.preferredLocation}
            onChange={(e) => setProfile(prev => ({ ...prev, preferredLocation: e.target.value }))}
            className="w-full p-2 border rounded-md"
            placeholder="e.g., Nairobi, Westlands"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Property Type</label>
          <select
            value={profile.preferredType}
            onChange={(e) => setProfile(prev => ({ ...prev, preferredType: e.target.value }))}
            className="w-full p-2 border rounded-md"
          >
            <option value="Apartment">Apartment</option>
            <option value="House">House</option>
            <option value="Townhouse">Townhouse</option>
            <option value="Studio">Studio</option>
            <option value="Penthouse">Penthouse</option>
            <option value="Villa">Villa</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Bedrooms</label>
          <input
            type="number"
            value={profile.bedrooms}
            onChange={(e) => setProfile(prev => ({ ...prev, bedrooms: parseInt(e.target.value) || 1 }))}
            className="w-full p-2 border rounded-md"
            min="1"
            max="10"
          />
        </div>
      </div>

      <Button type="submit" className="w-full">
        Get Recommendations
      </Button>
    </form>
  )
}
