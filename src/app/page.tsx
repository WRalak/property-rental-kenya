'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search, MapPin, Home, Users, Shield, Smartphone, ArrowRight, Phone, Mail, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PropertyCard } from '@/components/PropertyCard'
import { Layout } from '@/components/Layout'
import { Property } from '@/types'
import { mockProperties, mockAgents } from '@/data'
import { formatPrice } from '@/lib/utils'

export default function HomePage() {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchType, setSearchType] = useState<'properties' | 'agents'>('properties')

  useEffect(() => {
    fetchProperties()
  }, [])

  const fetchProperties = async () => {
    try {
      setLoading(true)
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Get featured properties from mock data
      const featuredProperties = mockProperties.filter(p => p.featured).slice(0, 6)
      setProperties(featuredProperties)
    } catch (error) {
      console.error('Error fetching properties:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      if (searchType === 'properties') {
        window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`
      } else {
        window.location.href = `/agents?search=${encodeURIComponent(searchQuery)}`
      }
    }
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Multi-layer background with video-like effect */}
        <div className="absolute inset-0">
          {/* Base gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-700 to-emerald-600 opacity-90"></div>
          
          {/* Multiple image layers for depth */}
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1570129478747-85b61b708b3f?ixlib=rb-4.0.0&auto=format&fit=crop&w=2000&q=80"
              alt="Kenyan property"
              className="w-full h-full object-cover mix-blend-overlay opacity-30"
            />
          </div>
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1560444815-6508b724f6c9?ixlib=rb-4.0.0&auto=format&fit=crop&w=2000&q=80"
              alt="Kenyan property"
              className="w-full h-full object-cover mix-blend-overlay opacity-20"
            />
          </div>
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.0&auto=format&fit=crop&w=2000&q=80"
              alt="Kenyan property"
              className="w-full h-full object-cover mix-blend-overlay opacity-10"
            />
          </div>
        </div>
        
        {/* Enhanced animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white opacity-5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-400 opacity-10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-blue-400 opacity-5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>
        
        <div className="relative container mx-auto px-4 py-20">
          <div className="text-center max-w-5xl mx-auto">
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-6 animate-fade-in">
                🏠 Trusted by 10,000+ Kenyan Renters
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in leading-tight">
              Find Your Perfect
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400">
                Dream Home
              </span>
              in Kenya
            </h1>
            <p className="text-xl md:text-2xl mb-12 text-blue-100 animate-fade-in-delay max-w-3xl mx-auto leading-relaxed">
              Discover premium rental properties across Nairobi and beyond. 
              From luxury apartments to affordable family homes.
            </p>
            
            {/* Enhanced Search Bar */}
            <form onSubmit={handleSearch} className="max-w-3xl mx-auto mb-8 animate-slide-up">
              <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden">
                {/* Search Type Toggle */}
                <div className="flex border-b border-gray-200">
                  <button
                    type="button"
                    onClick={() => setSearchType('properties')}
                    className={`flex-1 px-6 py-3 text-sm font-medium transition-colors ${
                      searchType === 'properties'
                        ? 'text-blue-600 bg-blue-50 border-b-2 border-blue-600'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <Home className="h-4 w-4 inline mr-2" />
                    Properties
                  </button>
                  <button
                    type="button"
                    onClick={() => setSearchType('agents')}
                    className={`flex-1 px-6 py-3 text-sm font-medium transition-colors ${
                      searchType === 'agents'
                        ? 'text-blue-600 bg-blue-50 border-b-2 border-blue-600'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <Users className="h-4 w-4 inline mr-2" />
                    Agents
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-0">
                  <div className="md:col-span-3 relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <Input
                      type="text"
                      placeholder={
                        searchType === 'properties' 
                          ? "Search by location, property type, or keyword..." 
                          : "Search agents by name, business, or location..."
                      }
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-12 border-0 rounded-none text-gray-900 placeholder-gray-500 h-16 text-lg focus:ring-0"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 rounded-none h-16 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    Search
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                </div>
                
                {/* Quick search options */}
                <div className="px-6 pb-4">
                  <div className="flex flex-wrap gap-2 text-sm">
                    <span className="text-gray-500">Popular:</span>
                    {searchType === 'properties' ? (
                      ['Kilimani', 'Westlands', '2 Bedroom', 'Apartments'].map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => setSearchQuery(term)}
                          className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-700 transition-colors"
                        >
                          {term}
                        </button>
                      ))
                    ) : (
                      ['Nairobi Agents', 'Verified Agents', 'Top Rated', 'Property Management'].map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => setSearchQuery(term)}
                          className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-700 transition-colors"
                        >
                          {term}
                        </button>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </form>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto animate-fade-in-delay">
              {[
                { number: '2,500+', label: 'Properties' },
                { number: '50+', label: 'Neighborhoods' },
                { number: '500+', label: 'Verified Agents' },
                { number: '4.8★', label: 'Average Rating' }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.number}</div>
                  <div className="text-blue-200 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
            
            {/* Property/Agent Showcase */}
            <div className="mt-16 animate-slide-up">
              {searchType === 'properties' ? (
                <>
                  <h3 className="text-2xl font-bold text-white mb-8">Featured Properties</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {properties?.slice(0, 3).map((property, index) => (
                      <div key={property.id} className="group relative overflow-hidden rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-300">
                        <div className="aspect-[4/3] relative">
                          <img 
                            src={property.images?.[0]?.imageUrl || 'https://images.unsplash.com/photo-1560444815-6508b724f6c9?w=400&h=300&fit=crop'}
                            alt={property.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                          <div className="absolute inset-0 flex flex-col justify-end p-6">
                            <div className="text-white mb-2">
                              <h4 className="font-bold text-lg mb-1 line-clamp-1">{property.title}</h4>
                              <p className="text-2xl font-bold">{formatPrice(property.price)}</p>
                            </div>
                            <div className="flex items-center text-white/90 text-sm">
                              <MapPin className="h-4 w-4 mr-1" />
                              <span>{property.neighborhood}, {property.city}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <h3 className="text-2xl font-bold text-white mb-8">Featured Agents</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {mockAgents.slice(0, 3).map((agent, index) => (
                      <div key={agent.id} className="group relative overflow-hidden rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-300 bg-white/95 backdrop-blur-sm">
                        <div className="p-6">
                          <div className="flex items-center mb-4">
                            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mr-4">
                              <span className="text-white font-bold text-xl">
                                {agent.name.charAt(0).toUpperCase()}
                              </span>
                            </div>
                            <div>
                              <h4 className="font-bold text-lg text-gray-900 mb-1">{agent.name}</h4>
                              <p className="text-gray-600">{agent.businessName}</p>
                            </div>
                          </div>
                          <div className="space-y-2 mb-4">
                            <div className="flex items-center text-gray-600 text-sm">
                              <Phone className="h-4 w-4 mr-2 text-blue-500" />
                              <span>{agent.phone}</span>
                            </div>
                            <div className="flex items-center text-gray-600 text-sm">
                              <Mail className="h-4 w-4 mr-2 text-blue-500" />
                              <span>{agent.email}</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <div className="flex text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                  <Star key={i} className={`h-4 w-4 ${i < 4 ? 'fill-current' : ''}`} />
                                ))}
                              </div>
                              <span className="ml-2 text-sm text-gray-600">4.5</span>
                            </div>
                            <Link href={`/agents/${agent.id}`}>
                              <Button size="sm" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white">
                                View Profile
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
              Why Choose KenyaRentals?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We make finding your next home simple, secure, and tailored to the Kenyan market.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              <div className="relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  <Home className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Premium Properties</h3>
                <p className="text-gray-600 leading-relaxed">Hand-picked, verified properties across prime locations with detailed photos and virtual tours</p>
              </div>
            </div>
            
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-green-600 to-green-400 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              <div className="relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="bg-gradient-to-br from-green-500 to-green-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  <Smartphone className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">M-Pesa Payments</h3>
                <p className="text-gray-600 leading-relaxed">Secure, instant payments with Kenya's trusted mobile money system. No hidden fees.</p>
              </div>
            </div>
            
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-purple-400 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              <div className="relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Verified Agents</h3>
                <p className="text-gray-600 leading-relaxed">All agents are verified, licensed, and reviewed by real tenants for your safety.</p>
              </div>
            </div>
            
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-600 to-orange-400 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              <div className="relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="bg-gradient-to-br from-orange-500 to-orange-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Direct Communication</h3>
                <p className="text-gray-600 leading-relaxed">Chat directly with property owners and agents. No middlemen, no delays.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <div className="mb-6 md:mb-0">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                Featured Properties
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl">
                Hand-picked premium properties in Nairobi's most desirable neighborhoods
              </p>
            </div>
            <Link href="/properties">
              <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                View All Properties
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-gray-200 h-64 rounded-2xl mb-4"></div>
                  <div className="bg-gray-200 h-6 rounded-lg mb-3"></div>
                  <div className="bg-gray-200 h-4 rounded-lg w-3/4 mb-2"></div>
                  <div className="bg-gray-200 h-4 rounded-lg w-1/2"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {properties?.map((property, index) => (
                <div key={property.id} className="animate-fade-in" style={{animationDelay: `${index * 0.1}s`}}>
                  <PropertyCard property={property} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Agents */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16">
            <div className="mb-6 md:mb-0">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                Featured Agents
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl">
                Connect with Nairobi's most trusted and experienced real estate professionals
              </p>
            </div>
            <Link href="/agents">
              <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                View All Agents
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {mockAgents.map((agent, index) => (
              <div key={agent.id} className="group animate-fade-in" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
                  <div className="p-8">
                    <div className="flex items-center mb-6">
                      <div className="relative">
                        <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
                          <Users className="h-10 w-10 text-white" />
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-4 border-white"></div>
                      </div>
                      <div className="ml-4 flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{agent.name}</h3>
                        <p className="text-gray-600 font-medium">{agent.businessName}</p>
                        <div className="flex items-center mt-2">
                          <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className={`h-4 w-4 ${i < 4 ? 'fill-current' : ''}`} />
                            ))}
                          </div>
                          <span className="ml-2 text-sm text-gray-600">4.5 (127 reviews)</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center text-gray-600 hover:text-blue-600 transition-colors">
                        <Phone className="h-5 w-5 mr-3 text-blue-500" />
                        <span className="font-medium">{agent.phone}</span>
                      </div>
                      <div className="flex items-center text-gray-600 hover:text-blue-600 transition-colors">
                        <Mail className="h-5 w-5 mr-3 text-blue-500" />
                        <span className="font-medium">{agent.email}</span>
                      </div>
                    </div>
                    
                    <div className="flex gap-3">
                      <Link href={`/agents/${agent.id}`} className="flex-1">
                        <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold shadow-md hover:shadow-lg transition-all duration-300">
                          View Profile
                        </Button>
                      </Link>
                      <Button variant="outline" size="icon" className="border-blue-200 text-blue-600 hover:bg-blue-50">
                        <Mail className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Areas */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
              Popular Areas in Nairobi
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore properties in Nairobi's most sought-after neighborhoods
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Kilimani', count: 156, image: 'https://images.unsplash.com/photo-1570129478747-85b61b708b3f?w=400&h=300&fit=crop' },
              { name: 'Westlands', count: 142, image: 'https://images.unsplash.com/photo-1560444815-6508b724f6c9?w=400&h=300&fit=crop' },
              { name: 'Kileleshwa', count: 98, image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=400&h=300&fit=crop' },
              { name: 'Lavington', count: 87, image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&h=300&fit=crop' },
              { name: 'Karen', count: 76, image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=300&fit=crop' },
              { name: 'Runda', count: 65, image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=300&fit=crop' },
              { name: 'Nyali', count: 54, image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=400&h=300&fit=crop' },
              { name: 'South B', count: 43, image: 'https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=400&h=300&fit=crop' }
            ].map((area, index) => (
              <Link
                key={area.name}
                href={`/search?neighborhood=${encodeURIComponent(area.name)}`}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="aspect-[4/3] relative">
                  <img 
                    src={area.image} 
                    alt={area.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <div className="flex items-center mb-2">
                      <MapPin className="h-5 w-5 text-white mr-2" />
                      <h3 className="text-xl font-bold text-white">{area.name}</h3>
                    </div>
                    <p className="text-white/90 text-sm">{area.count} properties</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-800"></div>
          <div className="absolute inset-0 bg-black/20"></div>
          {/* Animated background elements */}
          <div className="absolute top-10 left-20 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-20 w-80 h-80 bg-emerald-400 opacity-10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1.5s'}}></div>
        </div>
        
        <div className="relative container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white">
              Ready to Find Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400">
                Dream Home?
              </span>
            </h2>
            <p className="text-xl md:text-2xl mb-12 text-emerald-100 max-w-3xl mx-auto leading-relaxed">
              Join thousands of Kenyans who found their perfect rental property through our trusted platform.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
              <Link href="/properties">
                <Button size="lg" className="bg-white text-emerald-700 hover:bg-emerald-50 px-8 py-4 text-lg font-semibold rounded-xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300">
                  Browse Properties
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
              <Link href="/auth/signin">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-emerald-700 px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300">
                  Sign Up Free
                </Button>
              </Link>
            </div>
            
            {/* Trust indicators */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
              {[
                { icon: '🛡️', text: 'Secure Payments' },
                { icon: '👥', text: 'Verified Agents' },
                { icon: '🏠', text: 'Quality Homes' },
                { icon: '⭐', text: '4.8 Rating' }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <div className="text-emerald-200 text-sm">{item.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
