'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { PropertyDetail } from '@/components/PropertyDetail'
import { Property } from '@/types'
import { mockProperties } from '@/data'
import { PropertyMap } from '@/components/PropertyMap'
import ChatBot from '@/components/ai/ChatBot'
import { MapPin, Bed, Bath, Square } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { formatPrice, formatArea } from '@/lib/utils'
import { property } from 'zod'

export default function PropertyPage() {
  const params = useParams()
  const [property, setProperty] = useState<Property | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showAIChat, setShowAIChat] = useState(false)

  useEffect(() => {
    fetchProperty()
  }, [params.id])

  const fetchProperty = async () => {
    try {
      setLoading(true)
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Find property from mock data
      const foundProperty = mockProperties.find(p => p.id === params.id)
      
      if (!foundProperty) {
        throw new Error('Property not found')
      }
      
      setProperty(foundProperty)
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to load property')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-96 bg-gray-200 rounded-lg mb-8"></div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="h-8 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-32 bg-gray-200 rounded"></div>
            </div>
            <div className="space-y-6">
              <div className="h-48 bg-gray-200 rounded"></div>
              <div className="h-32 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !property) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Property Not Found
          </h1>
          <p className="text-gray-600 mb-8">
            The property you're looking for doesn't exist or has been removed.
          </p>
          <a
            href="/properties"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
          >
            Browse All Properties
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <PropertyDetail property={property} />
      
      {/* Map Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Location</h2>
          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center text-gray-600 mb-2">
              <MapPin className="h-5 w-5 mr-2" />
              {property.address}
            </div>
            <div className="flex items-center text-gray-600">
              <MapPin className="h-5 w-5 mr-2" />
              {property.neighborhood}, {property.city}
            </div>
          </div>
        </div>
        
        {property.latitude && property.longitude && (
          <PropertyMap
            properties={[{
              id: property.id,
              title: property.title,
              address: property.address,
              latitude: property.latitude,
              longitude: property.longitude,
              price: property.price,
              bedrooms: property.bedrooms,
              type: property.type
            }]}
            centerLat={property.latitude}
            centerLng={property.longitude}
            height="400px"
          />
        )}
      </div>
      
      {/* Nearby Properties */}
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Nearby Properties</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockProperties
              .filter(p => p.id !== property.id)
              .filter(p => {
                const latDiff = Math.abs((p.latitude || 0) - (property.latitude || 0))
                const lngDiff = Math.abs((p.longitude || 0) - (property.longitude || 0))
                return latDiff < 0.05 && lngDiff < 0.05
              })
              .slice(0, 6)
              .map(nearbyProperty => (
                <div key={nearbyProperty.id} className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow cursor-pointer">
                  <Link href={`/properties/${nearbyProperty.id}`}>
                    <div className="relative h-32 w-full mb-3 overflow-hidden rounded-lg">
                      {nearbyProperty.images && nearbyProperty.images[0] ? (
                        <Image
                          src={nearbyProperty.images[0].imageUrl}
                          alt={nearbyProperty.title}
                          fill
                          className="object-cover"
                          onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                            const target = e.target as HTMLImageElement
                            target.src = 'https://images.unsplash.com/photo-1560444815-6508b724f6c9?w=400&h=300&fit=crop'
                          }}
                        />
                      ) : (
                        <div className="h-full w-full bg-gray-200 flex items-center justify-center">
                          <span className="text-gray-400">No Image</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex flex-col">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900">{nearbyProperty.title}</h3>
                        <span className="text-sm text-gray-600">{formatPrice(nearbyProperty.price)}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Bed className="h-4 w-4 mr-1" />
                        <span>{nearbyProperty.bedrooms} beds</span>
                        <Bath className="h-4 w-4 mr-1" />
                        <span>{nearbyProperty.bathrooms} baths</span>
                        <Square className="h-4 w-4 mr-1" />
                        <span>{formatArea(nearbyProperty.area)}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>{nearbyProperty.neighborhood}, {nearbyProperty.city}</span>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
          </div>
        </div>
      </div>
      
      {/* AI Chat Assistant */}
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={() => setShowAIChat(!showAIChat)}
          className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 1.66-.67 3-1.5 3-3.5S18.67 6.5 17 8.5c0-1.5.67-3 1.5-3.5S19.33 8.5 21 8.5a3.5 3.5 0 01-4.95 2.19 4.95 4.95c0 .83.42 1.64 1.53 2.31l-.38 3.76-2.19 4.95-4.95 4.95z" />
          </svg>
        </button>
      </div>

      {showAIChat && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[80vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-lg font-semibold text-gray-900">AI Property Assistant</h3>
              <button
                onClick={() => setShowAIChat(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="h-[60vh] overflow-y-auto">
              <ChatBot 
                propertyContext={property}
                onClose={() => setShowAIChat(false)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
