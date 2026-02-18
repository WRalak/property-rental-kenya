export interface Property {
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

export interface PropertyImage {
  id: string
  propertyId: string
  imageUrl: string
  publicId: string
  order: number
}

export interface Agent {
  id: string
  name: string
  email: string
  phone?: string
  businessName?: string
}

export interface PropertyAmenity {
  id: string
  propertyId: string
  amenityId: string
  amenity: Amenity
}

export interface Amenity {
  id: string
  name: string
  icon: string
  category: string
}

export interface User {
  id: string
  email: string
  name?: string
  phone?: string
  role: string
  isVerified: boolean
  isApproved: boolean
  businessName?: string
  businessRegNo?: string
  kraPin?: string
  subscriptionEnd?: string
  createdAt: string
}
