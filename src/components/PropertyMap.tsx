'use client'

import { MapPin } from 'lucide-react'

interface PropertyMapProps {
  properties: Array<{
    id: string
    title: string
    address: string
    latitude: number
    longitude: number
    price: number
    bedrooms: number
    type: string
  }>
  centerLat: number
  centerLng: number
  zoom?: number
  height?: string
}

export function PropertyMap({ 
  properties, 
  centerLat, 
  centerLng, 
  zoom = 12, 
  height = '400px' 
}: PropertyMapProps) {
  // For now, we'll create a simple placeholder map
  // In a real application, you would use Google Maps, Mapbox, or another mapping service
  
  return (
    <div className="w-full rounded-lg overflow-hidden border border-gray-200">
      {/* Map Placeholder */}
      <div 
        className="relative bg-gray-100 flex items-center justify-center"
        style={{ height }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50 opacity-50"></div>
        
        {/* Map Center Indicator */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
          <div className="bg-white rounded-lg shadow-lg p-4">
            <MapPin className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600 font-medium">Interactive Map</p>
            <p className="text-xs text-gray-500">
              {properties.length} properties in area
            </p>
          </div>
        </div>
        
        {/* Property Markers */}
        {properties.map((property, index) => {
          // Simple positioning based on coordinates (this is just for demo)
          const top = 50 + ((property.latitude - centerLat) * 100)
          const left = 50 + ((property.longitude - centerLng) * 100)
          
          return (
            <div
              key={property.id}
              className="absolute bg-white rounded-full shadow-lg p-1 hover:scale-110 transition-transform cursor-pointer"
              style={{
                top: `${top}%`,
                left: `${left}%`,
                transform: 'translate(-50%, -50%)'
              }}
              title={`${property.title} - ${property.bedrooms}BR ${property.type} - KES ${property.price.toLocaleString()}`}
            >
              <MapPin className="h-4 w-4 text-red-600" />
            </div>
          )
        })}
        
        {/* Map Controls */}
        <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-2 space-y-2">
          <button className="block w-8 h-8 bg-blue-500 text-white rounded hover:bg-blue-600 text-xs">
            +
          </button>
          <button className="block w-8 h-8 bg-gray-500 text-white rounded hover:bg-gray-600 text-xs">
            -
          </button>
        </div>
        
        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3">
          <div className="text-xs font-medium text-gray-700 mb-2">Property Types</div>
          <div className="space-y-1">
            <div className="flex items-center text-xs">
              <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
              <span>Apartments</span>
            </div>
            <div className="flex items-center text-xs">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <span>Houses</span>
            </div>
            <div className="flex items-center text-xs">
              <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
              <span>Luxury</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
