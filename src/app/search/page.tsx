'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { PropertyCard } from '@/components/PropertyCard'
import { PropertyFilters } from '@/components/PropertyFilters'
import { Layout } from '@/components/Layout'
import { Property } from '@/types'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Search, 
  Sparkles, 
  Brain,
  Filter,
  SlidersHorizontal,
  TrendingUp
} from 'lucide-react'

export default function SearchPage() {
  const searchParams = useSearchParams()
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    query: searchParams.get('q') || '',
    type: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    neighborhood: '',
    furnished: false,
    parking: false
  })
  const [aiRecommendations, setAiRecommendations] = useState<Property[]>([])
  const [isAiLoading, setIsAiLoading] = useState(false)
  const [showAiSuggestions, setShowAiSuggestions] = useState(false)

  useEffect(() => {
    searchProperties()
  }, [filters])

  const searchProperties = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      Object.entries(filters).forEach(([key, value]) => {
        if (value) {
          params.append(key, value.toString())
        }
      })

      const response = await fetch(`/api/properties?${params.toString()}`)
      const data = await response.json()
      setProperties(data.properties || [])
    } catch (error) {
      console.error('Error searching properties:', error)
    } finally {
      setLoading(false)
    }
  }

  const getAiRecommendations = async () => {
    setIsAiLoading(true)
    try {
      // Get user's search preferences from localStorage or session
      const userProfile = {
        budget: filters.maxPrice ? parseInt(filters.maxPrice) : 50000,
        preferredLocation: filters.neighborhood,
        preferredType: filters.type,
        bedrooms: filters.bedrooms ? parseInt(filters.bedrooms) : 2,
        mustHaveFeatures: []
      }

      const response = await fetch('/api/ai/recommendations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-email': 'user@example.com' // This should come from session
        },
        body: JSON.stringify({
          userProfile,
          properties: properties.slice(0, 10) // Send current search results for better recommendations
        })
      })

      if (response.ok) {
        const data = await response.json()
        setAiRecommendations(data.recommendations || [])
        setShowAiSuggestions(true)
      } else {
        console.error('Failed to get AI recommendations')
      }
    } catch (error) {
      console.error('Error getting AI recommendations:', error)
    } finally {
      setIsAiLoading(false)
    }
  }

  const handleAiSearch = async () => {
    if (!filters.query.trim()) return
    
    setIsAiLoading(true)
    try {
      const response = await fetch('/api/ai/property-search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-email': 'user@example.com'
        },
        body: JSON.stringify({
          query: filters.query,
          filters: {
            type: filters.type,
            minPrice: filters.minPrice,
            maxPrice: filters.maxPrice,
            bedrooms: filters.bedrooms,
            neighborhood: filters.neighborhood
          }
        })
      })

      if (response.ok) {
        const data = await response.json()
        setProperties(data.properties || [])
        setShowAiSuggestions(true)
      } else {
        console.error('Failed to get AI search results')
      }
    } catch (error) {
      console.error('Error in AI search:', error)
    } finally {
      setIsAiLoading(false)
    }
  }

  const clearAiSuggestions = () => {
    setAiRecommendations([])
    setShowAiSuggestions(false)
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <PropertyFilters onFiltersChange={setFilters} />
            
            {/* AI Suggestions */}
            <div className="mt-6">
              <Button
                onClick={getAiRecommendations}
                disabled={isAiLoading || properties.length === 0}
                className="w-full"
                variant="outline"
              >
                {isAiLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
                    Getting AI Recommendations...
                  </>
                ) : (
                  <>
                    <Brain className="h-4 w-4 mr-2" />
                    Get AI Recommendations
                  </>
                )}
              </Button>
              
              {showAiSuggestions && (
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-blue-900">AI-Powered Suggestions</h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={clearAiSuggestions}
                    >
                      <Sparkles className="h-4 w-4 mr-1" />
                      Clear
                    </Button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {aiRecommendations.map((property, index) => (
                      <div key={property.id} className="border border-blue-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <Badge className="mb-2 bg-blue-100 text-blue-800">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          AI Suggestion #{index + 1}
                        </Badge>
                        <h4 className="font-semibold text-gray-900">{property.title}</h4>
                        <p className="text-sm text-gray-600 mb-2">{property.address}</p>
                        <div className="text-sm text-gray-700">
                          {property.bedrooms} bed • {property.bathrooms} bath • {property.area} sq ft
                        </div>
                        <div className="font-bold text-green-600">
                          KES {property.price.toLocaleString()}/mo
                        </div>
                        <Button
                          size="sm"
                          onClick={() => window.location.href = `/properties/${property.id}`}
                        >
                          View Details
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Search Results */}
          <div className="lg:col-span-3">
            {/* AI Search Option */}
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">
                Search Results {properties.length > 0 && `(${properties.length})`}
              </h2>
              <Button
                onClick={handleAiSearch}
                disabled={isAiLoading || !filters.query.trim()}
                variant="outline"
                className="flex items-center"
              >
                <Brain className="h-4 w-4 mr-2" />
                {isAiLoading ? 'AI Searching...' : 'AI Enhanced Search'}
              </Button>
            </div>

            {/* Properties Grid */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-gray-200 rounded-lg h-64"></div>
                  </div>
                ))}
              </div>
            ) : properties.length === 0 ? (
              <div className="text-center py-12">
                <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {showAiSuggestions ? 'No AI suggestions found' : 'No properties found'}
                </h3>
                <p className="text-gray-600">
                  {showAiSuggestions 
                    ? 'Try adjusting your search criteria to get better AI recommendations.'
                    : 'Try adjusting your search criteria or filters.'
                  }
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            )}
            
            {/* Clear Filters Button */}
            {Object.values(filters).some(value => value !== '' && value !== false) && (
              <div className="mt-6 text-center">
                <button
                  onClick={() => setFilters({
                    query: '',
                    type: '',
                    minPrice: '',
                    maxPrice: '',
                    bedrooms: '',
                    neighborhood: '',
                    furnished: false,
                    parking: false
                  })}
                  className="text-blue-600 hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  )
}
