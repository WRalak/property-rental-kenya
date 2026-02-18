'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Home, Users, Shield, Star, MapPin, Phone } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About KenyaRentals</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your trusted platform for finding the perfect rental property in Kenya. 
            We connect tenants with landlords and agents to make renting simple, secure, and transparent.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Home className="h-6 w-6 mr-2 text-[#25671E]" />
                Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                To revolutionize the rental experience in Kenya by providing a seamless, 
                trustworthy platform that connects property seekers with their ideal homes 
                while ensuring transparency and security for all parties involved.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Star className="h-6 w-6 mr-2 text-[#25671E]" />
                Our Vision
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                To become Kenya's leading rental marketplace, empowering millions of people 
                to find their perfect home through innovative technology and exceptional service.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Key Features */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Why Choose KenyaRentals?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="text-center">
              <CardHeader>
                <Shield className="h-12 w-12 mx-auto text-[#25671E]" />
                <CardTitle>Verified Listings</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  All properties are verified by our team to ensure authenticity and accuracy.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Users className="h-12 w-12 mx-auto text-[#25671E]" />
                <CardTitle>Direct Connection</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Connect directly with property owners and agents without intermediaries.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <MapPin className="h-12 w-12 mx-auto text-[#25671E]" />
                <CardTitle>Wide Coverage</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Find properties across all major cities and neighborhoods in Kenya.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-[#25671E] text-white rounded-lg p-8 mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">10,000+</div>
              <div className="text-sm opacity-90">Active Properties</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">50,000+</div>
              <div className="text-sm opacity-90">Happy Tenants</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">1,000+</div>
              <div className="text-sm opacity-90">Verified Agents</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">20+</div>
              <div className="text-sm opacity-90">Cities Covered</div>
            </div>
          </div>
        </div>

        {/* Team */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Our Leadership Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
                <h3 className="font-semibold text-lg mb-1">John Kamau</h3>
                <p className="text-gray-600 text-sm mb-2">CEO & Founder</p>
                <p className="text-gray-500 text-sm">
                  Passionate about transforming Kenya's rental market with technology.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
                <h3 className="font-semibold text-lg mb-1">Sarah Wanjiku</h3>
                <p className="text-gray-600 text-sm mb-2">CTO</p>
                <p className="text-gray-500 text-sm">
                  Leading our tech innovation to create the best rental experience.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
                <h3 className="font-semibold text-lg mb-1">Michael Ochieng</h3>
                <p className="text-gray-600 text-sm mb-2">Head of Operations</p>
                <p className="text-gray-500 text-sm">
                  Ensuring smooth operations and exceptional customer service.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-white rounded-lg p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to Find Your Dream Home?</h2>
          <p className="text-gray-600 mb-6">
            Join thousands of Kenyans who have found their perfect rental property through KenyaRentals.
          </p>
          <div className="space-x-4">
            <Button className="bg-[#25671E] hover:bg-[#1a4f14]">
              Browse Properties
            </Button>
            <Button variant="outline">
              List Your Property
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
