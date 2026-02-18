'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, MapPin, Bed, Bath, Square, Phone, Home } from 'lucide-react'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { formatPrice, formatArea } from '@/lib/utils'
import { Property } from '@/types'

interface PropertyCardProps {
  property: Property
  showAgentInfo?: boolean
}

export function PropertyCard({ property, showAgentInfo = true }: PropertyCardProps) {
  const mainImage = property.images?.[0] || null

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const target = e.target as HTMLImageElement
    target.src = 'https://images.unsplash.com/photo-1560444815-6508b724f6c9?w=400&h=300&fit=crop'
  }

  return (
    <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 group">
      <div className="relative">
        <Link href={`/properties/${property.id}`}>
          <div className="relative h-56 w-full overflow-hidden">
            {mainImage ? (
              <Image
                src={mainImage.imageUrl}
                alt={property.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                onError={handleImageError}
                priority={property.featured}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Home className="h-8 w-8 text-gray-500" />
                  </div>
                  <span className="text-gray-500 text-sm">No Image Available</span>
                </div>
              </div>
            )}

            {/* Image overlay with gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/0 via-transparent to-black/0 group-hover:from-black/10 group-hover:via-transparent group-hover:to-black/5 transition-all duration-300"></div>

            {/* Image thumbnails for properties with multiple images */}
            {property.images && property.images.length > 1 && (
              <div className="absolute bottom-3 left-3 right-3 flex gap-1">
                {property.images.slice(0, 4).map((image, index) => (
                  <button
                    key={image.id}
                    onClick={() => console.log(`Selected image ${index}`)}
                    className={`flex-1 h-1.5 rounded-full border transition-all ${
                      mainImage.id === image.id 
                        ? 'bg-white border-white' 
                        : 'bg-white/50 border-white/30 hover:bg-white/70'
                    }`}
                  >
                    {mainImage.id === image.id && (
                      <div className="w-full h-full rounded-full overflow-hidden">
                        <Image
                          src={image.imageUrl}
                          alt={`${property.title} ${index + 1}`}
                          fill
                          className="object-cover"
                          onError={handleImageError}
                        />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* Featured badge */}
            {property.featured && (
              <div className="absolute top-3 left-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                ⭐ Featured
              </div>
            )}

            {/* Price badge overlay */}
            <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-lg shadow-lg">
              <p className="text-sm font-bold text-gray-900">{formatPrice(property.price)}</p>
            </div>

            {/* Heart button */}
            <Button
              size="icon"
              variant="ghost"
              className="absolute bottom-3 right-3 bg-white/90 hover:bg-white hover:scale-110 transition-all duration-300 shadow-lg"
            >
              <Heart className="h-4 w-4 text-red-500" />
            </Button>
          </div>
        </Link>
      </div>

      <CardContent className="p-5">
        <Link href={`/properties/${property.id}`}>
          <h3 className="font-bold text-xl mb-3 hover:text-primary transition-colors line-clamp-2 group-hover:text-blue-600">
            {property.title}
          </h3>
        </Link>

        <div className="flex items-center justify-between mb-4">
          <p className="text-2xl font-bold text-primary">
            {formatPrice(property.price)}
            <span className="text-sm text-gray-500 font-normal ml-1">/month</span>
          </p>
          <div className="flex items-center text-gray-600">
            <MapPin className="h-4 w-4 mr-1" />
            <span className="text-sm">{property.neighborhood}</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-600 mb-4 pb-4 border-b">
          <div className="flex items-center">
            <Bed className="h-4 w-4 mr-1 text-blue-500" />
            <span className="font-medium">{property.bedrooms} beds</span>
          </div>
          <div className="flex items-center">
            <Bath className="h-4 w-4 mr-1 text-blue-500" />
            <span className="font-medium">{property.bathrooms} baths</span>
          </div>
          <div className="flex items-center">
            <Square className="h-4 w-4 mr-1 text-blue-500" />
            <span className="font-medium">{formatArea(property.area)}</span>
          </div>
        </div>

        {showAgentInfo && property.agent && (
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold text-sm">
                  {property.agent.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">{property.agent.name}</p>
                <p className="text-xs text-gray-500">
                  {property.agent.businessName || 'Private Agent'}
                </p>
              </div>
            </div>
            <Link href={`/agents/${property.agent.id}`}>
              <Button size="sm" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white">
                <Phone className="h-4 w-4 mr-1" />
                Contact
              </Button>
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
