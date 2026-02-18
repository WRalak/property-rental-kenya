'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Heart, Share2, MapPin, Bed, Bath, Square, Phone, Mail, Calendar } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { formatPrice, formatArea } from '@/lib/utils'
import { Property } from '@/types'

interface PropertyDetailProps {
  property: Property
}

export function PropertyDetail({ property }: PropertyDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [message, setMessage] = useState('')
  const [isFavorited, setIsFavorited] = useState(false)

  const handleSendMessage = async () => {
    if (!message.trim()) return
    
    // TODO: Implement message sending
    console.log('Sending message:', message)
    setMessage('')
  }

  const handleToggleFavorite = async () => {
    // TODO: Implement favorite toggle
    setIsFavorited(!isFavorited)
  }

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: property.title,
        text: property.description,
        url: window.location.href
      })
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Image Gallery */}
          <div className="relative">
            <div className="relative h-96 w-full rounded-lg overflow-hidden">
              {property.images[selectedImage] ? (
                <Image
                  src={property.images[selectedImage].imageUrl}
                  alt={property.title}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="h-full w-full bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-400">No Image</span>
                </div>
              )}
            </div>
            
            <div className="absolute top-4 right-4 flex space-x-2">
              <Button
                size="icon"
                variant="secondary"
                onClick={handleToggleFavorite}
                className={isFavorited ? 'bg-red-500 text-white' : ''}
              >
                <Heart className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="secondary" onClick={handleShare}>
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Image Thumbnails */}
          {property.images.length > 1 && (
            <div className="flex space-x-2 overflow-x-auto">
              {property.images.map((image, index) => (
                <button
                  key={image.id}
                  onClick={() => setSelectedImage(index)}
                  className={`relative h-20 w-20 rounded overflow-hidden flex-shrink-0 border-2 ${
                    selectedImage === index ? 'border-primary' : 'border-transparent'
                  }`}
                >
                  <Image
                    src={image.imageUrl}
                    alt={`${property.title} ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Property Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{property.title}</CardTitle>
              <div className="flex items-center text-gray-600">
                <MapPin className="h-4 w-4 mr-1" />
                <span>{property.address}, {property.neighborhood}, {property.city}</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-primary">
                    {formatPrice(property.price)}
                  </p>
                  <p className="text-gray-500">per month</p>
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Bed className="h-4 w-4 mr-1" />
                    <span>{property.bedrooms} beds</span>
                  </div>
                  <div className="flex items-center">
                    <Bath className="h-4 w-4 mr-1" />
                    <span>{property.bathrooms} baths</span>
                  </div>
                  <div className="flex items-center">
                    <Square className="h-4 w-4 mr-1" />
                    <span>{formatArea(property.area)}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-gray-600 whitespace-pre-wrap">{property.description}</p>
              </div>

              {property.amenities && property.amenities.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-2">Amenities</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {property.amenities.map(({ amenity }) => (
                      <div key={amenity.id} className="flex items-center text-sm">
                        <span className="mr-2">{amenity.icon}</span>
                        <span>{amenity.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Property Type:</span>
                  <p className="text-gray-600">{property.type}</p>
                </div>
                <div>
                  <span className="font-medium">Furnished:</span>
                  <p className="text-gray-600">{property.furnished ? 'Yes' : 'No'}</p>
                </div>
                <div>
                  <span className="font-medium">Parking:</span>
                  <p className="text-gray-600">{property.parking ? 'Available' : 'Not Available'}</p>
                </div>
                <div>
                  <span className="font-medium">Listed:</span>
                  <p className="text-gray-600">
                    {new Date(property.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Agent Info */}
          {property.agent && (
            <Card>
              <CardHeader>
                <CardTitle>Agent Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold">{property.agent.name}</h4>
                  <p className="text-sm text-gray-600">
                    {property.agent.businessName || 'Private Agent'}
                  </p>
                </div>
                
                <div className="space-y-2">
                  <Button className="w-full">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Agent
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Mail className="h-4 w-4 mr-2" />
                    Send Email
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Contact Form */}
          <Card>
            <CardHeader>
              <CardTitle>Send Message</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Hi, I'm interested in this property. Is it still available?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
              />
              <Button onClick={handleSendMessage} className="w-full">
                Send Message
              </Button>
            </CardContent>
          </Card>

          {/* Schedule Viewing */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Schedule Viewing
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Button className="w-full">
                Request Viewing
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
