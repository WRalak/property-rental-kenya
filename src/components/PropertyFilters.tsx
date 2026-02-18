'use client'

import { useState } from 'react'
import { Search, Filter, MapPin, Bed, Bath, Square } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface PropertyFiltersProps {
  onFiltersChange: (filters: any) => void
}

export function PropertyFilters({ onFiltersChange }: PropertyFiltersProps) {
  const [filters, setFilters] = useState({
    query: '',
    type: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    neighborhood: '',
    furnished: false,
    parking: false
  })

  const handleFilterChange = (key: string, value: any) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFiltersChange(newFilters)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Filter className="h-5 w-5 mr-2" />
          Search Properties
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search by location, property name..."
            value={filters.query}
            onChange={(e) => handleFilterChange('query', e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Property Type</label>
            <select
              value={filters.type}
              onChange={(e) => handleFilterChange('type', e.target.value)}
              className="w-full p-2 border rounded-md"
            >
              <option value="">All Types</option>
              <option value="APARTMENT">Apartment</option>
              <option value="HOUSE">House</option>
              <option value="STUDIO">Studio</option>
              <option value="TOWNHOUSE">Townhouse</option>
              <option value="VILLA">Villa</option>
              <option value="COMMERCIAL">Commercial</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Bedrooms</label>
            <select
              value={filters.bedrooms}
              onChange={(e) => handleFilterChange('bedrooms', e.target.value)}
              className="w-full p-2 border rounded-md"
            >
              <option value="">Any</option>
              <option value="1">1 Bed</option>
              <option value="2">2 Beds</option>
              <option value="3">3 Beds</option>
              <option value="4">4 Beds</option>
              <option value="5">5+ Beds</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Min Price (KES)</label>
            <Input
              type="number"
              placeholder="0"
              value={filters.minPrice}
              onChange={(e) => handleFilterChange('minPrice', e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Max Price (KES)</label>
            <Input
              type="number"
              placeholder="100000"
              value={filters.maxPrice}
              onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Neighborhood</label>
          <Input
            placeholder="e.g., Kilimani, Westlands, Kileleshwa"
            value={filters.neighborhood}
            onChange={(e) => handleFilterChange('neighborhood', e.target.value)}
          />
        </div>

        <div className="flex items-center space-x-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={filters.furnished}
              onChange={(e) => handleFilterChange('furnished', e.target.checked)}
              className="mr-2"
            />
            Furnished
          </label>
          
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={filters.parking}
              onChange={(e) => handleFilterChange('parking', e.target.checked)}
              className="mr-2"
            />
            Parking Available
          </label>
        </div>

        <Button 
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
          variant="outline"
          className="w-full"
        >
          Clear Filters
        </Button>
      </CardContent>
    </Card>
  )
}
