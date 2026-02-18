'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { PropertyCard } from '@/components/PropertyCard'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Heart, Home, Search, ArrowLeft } from 'lucide-react'

interface Property {
  id: string
  title: string
  description: string
  price: number
  currency: string
  type: string
  bedrooms: number
  bathrooms: number
  area: number
  furnished: boolean
  parking: boolean
  status: string
  featured: boolean
  address: string
  neighborhood: string
  city: string
  latitude?: number
  longitude?: number
  agentId: string
  createdAt: string
  updatedAt: string
  images: PropertyImage[]
  agent?: Agent
  amenities?: PropertyAmenity[]
}

interface PropertyImage {
  id: string
  propertyId: string
  imageUrl: string
  publicId: string
  order: number
}

interface Agent {
  id: string
  name: string
  email: string
  phone?: string
  businessName?: string
}

interface PropertyAmenity {
  id: string
  propertyId: string
  amenityId: string
  amenity: Amenity
}

interface Amenity {
  id: string
  name: string
  icon: string
  category: string
}

export default function FavoritesPage() {
  const { data: session } = useSession()
  const router = useRouter()
  const [favorites, setFavorites] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!session) {
      router.push('/auth/signin')
      return
    }
    fetchFavorites()
  }, [session])

  const fetchFavorites = async () => {
    try {
      const response = await fetch('/api/favorites')
      if (response.ok) {
        const data = await response.json()
        setFavorites(data.properties || [])
      }
    } catch (error) {
      console.error('Error fetching favorites:', error)
    } finally {
      setLoading(false)
    }
  }

  const removeFavorite = async (propertyId: string) => {
    try {
      const response = await fetch(`/api/favorites/${propertyId}`, {
        method: 'DELETE'
      })
      
      if (response.ok) {
        setFavorites(prev => prev.filter(p => p.id !== propertyId))
      }
    } catch (error) {
      console.error('Error removing favorite:', error)
    }
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <Heart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Sign In Required</h2>
            <p className="text-gray-600 mb-4">
              Please sign in to view your favorite properties.
            </p>
            <Button onClick={() => router.push('/auth/signin')}>
              Sign In
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              onClick={() => router.back()}
              className="flex items-center"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center">
                <Heart className="h-8 w-8 mr-3 text-red-500" />
                My Favorites
              </h1>
              <p className="text-gray-600 mt-1">
                Properties you've saved for later
              </p>
            </div>
          </div>

          <Button
            onClick={() => router.push('/properties')}
            variant="outline"
            className="flex items-center"
          >
            <Search className="h-4 w-4 mr-2" />
            Browse More
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Favorites</p>
                  <p className="text-2xl font-bold text-gray-900">{favorites.length}</p>
                </div>
                <Heart className="h-8 w-8 text-red-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Average Price</p>
                  <p className="text-2xl font-bold text-gray-900">
                KES {favorites.length > 0 
                  ? Math.round(favorites.reduce((sum, p) => sum + p.price, 0) / favorites.length).toLocaleString()
                  : '0'}
              </p>
                </div>
                <Home className="h-8 w-8 text-[#25671E]" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Property Types</p>
                  <p className="text-2xl font-bold text-gray-900">
                {new Set(favorites.map(p => p.type)).size}
              </p>
                </div>
                <Search className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Favorites Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 rounded-lg h-64"></div>
              </div>
            ))}
          </div>
        ) : favorites.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Favorites Yet</h3>
              <p className="text-gray-600 mb-6">
                Start exploring properties and save your favorites to see them here.
              </p>
              <div className="space-x-4">
                <Button onClick={() => router.push('/properties')}>
                  Browse Properties
                </Button>
                <Button variant="outline" onClick={() => router.push('/search')}>
                  Advanced Search
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favorites.map((property) => (
                <div key={property.id} className="relative">
                  <PropertyCard property={property} />
                  <Button
                    variant="destructive"
                    size="sm"
                    className="absolute top-2 right-2"
                    onClick={() => removeFavorite(property.id)}
                  >
                    <Heart className="h-4 w-4 fill-current" />
                  </Button>
                </div>
              ))}
            </div>

            {/* Tips Section */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Tips for Your Favorites</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">Compare Properties</h4>
                    <p className="text-gray-600 text-sm">
                      Use your favorites list to compare different properties side by side.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Contact Owners</h4>
                    <p className="text-gray-600 text-sm">
                      Reach out to property owners directly through our messaging system.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Schedule Viewings</h4>
                    <p className="text-gray-600 text-sm">
                      Book property viewings for your favorite listings to see them in person.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  )
}
