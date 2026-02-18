'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Layout } from '@/components/Layout'
import { PropertyCard } from '@/components/PropertyCard'
import { PropertyFilters } from '@/components/PropertyFilters'
import { Property } from '@/types'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { mockProperties } from '@/data'
import { 
  Plus, 
  Sparkles,
  Brain
} from 'lucide-react'

export default function PropertiesPage() {
  const router = useRouter()
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [showAIGenerator, setShowAIGenerator] = useState(false)
  const [aiDescription, setAiDescription] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [filters, setFilters] = useState({
    query: '',
    type: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    neighborhood: '',
    furnished: false,
    parking: false,
    title: '',
    size: ''
  })
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
    total: 0,
    pages: 0
  })

  useEffect(() => {
    fetchProperties()
  }, [filters, pagination.page])

  const fetchProperties = async () => {
    setLoading(true)
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Filter mock properties based on filters
      let filteredProperties = [...mockProperties]
      
      // Apply filters
      if (filters.query) {
        filteredProperties = filteredProperties.filter(p => 
          p.title.toLowerCase().includes(filters.query.toLowerCase()) ||
          p.description.toLowerCase().includes(filters.query.toLowerCase()) ||
          p.location.toLowerCase().includes(filters.query.toLowerCase())
        )
      }
      
      if (filters.type) {
        filteredProperties = filteredProperties.filter(p => p.type === filters.type)
      }
      
      if (filters.minPrice) {
        filteredProperties = filteredProperties.filter(p => p.price >= parseInt(filters.minPrice))
      }
      
      if (filters.maxPrice) {
        filteredProperties = filteredProperties.filter(p => p.price <= parseInt(filters.maxPrice))
      }
      
      if (filters.bedrooms) {
        filteredProperties = filteredProperties.filter(p => p.bedrooms === parseInt(filters.bedrooms))
      }
      
      if (filters.neighborhood) {
        filteredProperties = filteredProperties.filter(p => 
          p.location.toLowerCase().includes(filters.neighborhood.toLowerCase())
        )
      }
      
      if (filters.furnished) {
        filteredProperties = filteredProperties.filter(p => p.furnished)
      }
      
      if (filters.parking) {
        filteredProperties = filteredProperties.filter(p => p.parking)
      }
      
      // Pagination
      const startIndex = (pagination.page - 1) * pagination.limit
      const endIndex = startIndex + pagination.limit
      const paginatedProperties = filteredProperties.slice(startIndex, endIndex)
      
      setProperties(paginatedProperties)
      setPagination(prev => ({
        ...prev,
        page: pagination.page,
        limit: pagination.limit,
        total: filteredProperties.length,
        pages: Math.ceil(filteredProperties.length / pagination.limit)
      }))
    } catch (error) {
      console.error('Error fetching properties:', error)
    } finally {
      setLoading(false)
    }
  }

  const generateAIDescription = async () => {
    if (!filters.title || !filters.type || !filters.bedrooms || !filters.size) {
      alert('Please fill in property title, type, bedrooms, and size to generate AI description')
      return
    }

    setIsGenerating(true)
    try {
      const response = await fetch('/api/ai/generate-description', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-email': 'user@example.com' // This should come from session
        },
        body: JSON.stringify({
          title: filters.title,
          type: filters.type,
          bedrooms: parseInt(filters.bedrooms),
          size: parseInt(filters.size),
          location: filters.neighborhood,
          features: []
        })
      })

      if (response.ok) {
        const data = await response.json()
        setAiDescription(data.description)
        setShowAIGenerator(true)
      } else {
        alert('Failed to generate AI description')
      }
    } catch (error) {
      console.error('Error generating AI description:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleNewProperty = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const formData = new FormData()
    const propertyData = {
      title: filters.title,
      type: filters.type,
      description: aiDescription || `Beautiful ${filters.type} located in ${filters.neighborhood || 'Kenya'}. This ${filters.bedrooms} bedroom property offers ${filters.size} square feet of modern living space. Perfect for ${filters.type === 'apartment' ? 'individuals' : 'families'} looking for a comfortable home. ${filters.furnished ? 'with modern furnishings' : 'ready to move in'}.`,
      price: parseFloat(filters.maxPrice) || 0,
      bedrooms: parseInt(filters.bedrooms) || 0,
      size: parseInt(filters.size) || 0,
      location: filters.neighborhood,
      furnished: filters.furnished,
      parking: filters.parking,
      status: 'DRAFT'
    }

    Object.entries(propertyData).forEach(([key, value]) => {
      if (value) {
        formData.append(key, value.toString())
      }
    })

    try {
      const response = await fetch('/api/properties', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })

      const responseData = await response.json()
      
      if (response.ok) {
        alert('Property listed successfully!')
        router.push('/dashboard')
      } else {
        alert(responseData.error || 'Failed to create property')
      }
    } catch (error) {
      console.error('Error creating property:', error)
    }
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">List Your Property</h1>
          
          <Button
            onClick={() => router.push('/dashboard')}
            variant="outline"
          >
            Back to Dashboard
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Property Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Property Details</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Property Title *
                  </label>
                  <input
                    type="text"
                    value={filters.title}
                    onChange={(e) => setFilters(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="Enter property title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Property Type *
                  </label>
                  <select
                    value={filters.type}
                    onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  >
                    <option value="">Select type</option>
                    <option value="apartment">Apartment</option>
                    <option value="house">House</option>
                    <option value="townhouse">Townhouse</option>
                    <option value="studio">Studio</option>
                    <option value="penthouse">Penthouse</option>
                    <option value="villa">Villa</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bedrooms *
                  </label>
                  <input
                    type="number"
                    value={filters.bedrooms}
                    onChange={(e) => setFilters(prev => ({ ...prev, bedrooms: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="Number of bedrooms"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Size (sq ft) *
                  </label>
                  <input
                    type="number"
                    value={filters.size}
                    onChange={(e) => setFilters(prev => ({ ...prev, size: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="Property size in square feet"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location *
                  </label>
                  <input
                    type="text"
                    value={filters.neighborhood}
                    onChange={(e) => setFilters(prev => ({ ...prev, neighborhood: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="Enter neighborhood or area"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price Range (KES/month)
                  </label>
                  <div className="flex space-x-4">
                    <input
                      type="number"
                      value={filters.minPrice}
                      onChange={(e) => setFilters(prev => ({ ...prev, minPrice: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      placeholder="Min"
                    />
                    <input
                      type="number"
                      value={filters.maxPrice}
                      onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: e.target.value }))}
                      className="w-full px-3 py-2 border-gray-300 rounded-md"
                      placeholder="Max"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={filters.furnished}
                      onChange={(e) => setFilters(prev => ({ ...prev, furnished: e.target.checked }))}
                      className="mr-2"
                    />
                    <span className="text-sm text-gray-700">Furnished</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={filters.parking}
                      onChange={(e) => setFilters(prev => ({ ...prev, parking: e.target.checked }))}
                      className="mr-2"
                    />
                    <span className="text-sm text-gray-700">Parking</span>
                  </label>
                </div>
              </div>

              {/* AI Description Generator */}
              <div className="border-t pt-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">AI Description Generator</h3>
                  <Button
                    onClick={() => setShowAIGenerator(!showAIGenerator)}
                    variant="outline"
                    size="sm"
                  >
                    {showAIGenerator ? 'Hide' : 'Show'} AI Tools
                  </Button>
                </div>
              </div>

              {showAIGenerator && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Generated Description
                    </label>
                    <textarea
                      value={aiDescription}
                      onChange={(e) => setAiDescription(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      rows={4}
                      placeholder="AI will generate a description based on your property details..."
                    />
                  </div>
                  <Button
                    onClick={generateAIDescription}
                    disabled={isGenerating}
                    className="w-full"
                  >
                    {isGenerating ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
                        Generating...
                      </>
                    ) : (
                      <>
                        <Brain className="h-4 w-4 mr-2" />
                        Generate Description
                      </>
                    )}
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <Button
              onClick={handleNewProperty}
              className="w-full"
              disabled={!filters.title || !filters.type || !filters.bedrooms || !filters.size}
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Property Listing
            </Button>
          </div>
        </div>
      </div>

      {/* Properties Grid */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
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
                <p className="text-gray-600">No properties listed yet. Create your first listing!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Pagination */}
      <div className="container mx-auto px-4 py-8">
        {properties.length > 0 && (
          <div className="flex justify-center mt-8">
            <Button
              onClick={() => {
                setPagination(prev => ({
                  ...prev,
                  page: Math.max(1, pagination.page - 1),
                  limit: pagination.limit
                }))
              }}
              disabled={pagination.page <= 1}
              variant="outline"
            >
              Previous
            </Button>
            <span className="mx-4 text-gray-600">
              Page {pagination.page} of {pagination.pages} ({properties.length} properties)
            </span>
            <Button
              onClick={() => {
                setPagination(prev => ({
                  ...prev,
                  page: Math.min(pagination.pages, pagination.page + 1),
                  limit: pagination.limit
                }))
              }}
              disabled={pagination.page >= pagination.pages}
              variant="outline"
            >
              Next
            </Button>
          </div>
        )}
      </div>
    </Layout>
  )
}
