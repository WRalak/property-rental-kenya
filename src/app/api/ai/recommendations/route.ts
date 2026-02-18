import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { AIService } from '@/lib/ai'

export async function POST(request: NextRequest) {
  try {
    const email = request.headers.get('x-user-email')
    
    if (!email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, role: true }
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const { userProfile, limit = 10 } = await request.json()
    
    // Get available properties
    const properties = await prisma.property.findMany({
      where: {
        status: 'LIVE'
      },
      include: {
        images: {
          take: 1,
          orderBy: { order: 'asc' }
        },
        agent: {
          select: {
            id: true,
            name: true,
            isVerified: true
          }
        }
      },
      take: 50 // Get more properties for AI to analyze
    })

    // Generate AI recommendations
    const recommendations = await AIService.generatePropertyRecommendations(
      userProfile, 
      properties
    )

    // Return top recommendations
    return NextResponse.json({ 
      recommendations: recommendations.slice(0, limit),
      totalAnalyzed: properties.length,
      userProfile: {
        budget: userProfile.budget,
        preferredLocation: userProfile.preferredLocation,
        propertyType: userProfile.preferredType
      }
    })

  } catch (error) {
    console.error('Error generating recommendations:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const email = request.headers.get('x-user-email')
    
    if (!email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, role: true }
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Get user's interaction history for better recommendations
    const userFavorites = await prisma.favorite.findMany({
      where: { userId: user.id },
      include: {
        property: {
          select: {
            type: true,
            location: true,
            bedrooms: true,
            bathrooms: true,
            size: true,
            price: true
          }
        }
      }
    })

    const userMessages = await prisma.message.findMany({
      where: { senderId: user.id },
      include: {
        property: {
          select: {
            type: true,
            location: true,
            bedrooms: true,
            bathrooms: true,
            size: true,
            price: true
          }
        }
      }
    })

    // Build user profile from interactions
    const userProfile = {
      budget: this.estimateBudget(userFavorites, userMessages),
      preferredLocation: this.getPreferredLocation(userFavorites, userMessages),
      preferredType: this.getPreferredType(userFavorites, userMessages),
      bedrooms: this.getPreferredBedrooms(userFavorites, userMessages),
      mustHaveFeatures: [],
      lifestyle: 'Standard'
    }

    // Get available properties
    const properties = await prisma.property.findMany({
      where: {
        status: 'LIVE'
      },
      include: {
        images: {
          take: 1,
          orderBy: { order: 'asc' }
        },
        agent: {
          select: {
            id: true,
            name: true,
            isVerified: true
          }
        }
      },
      take: 50
    })

    // Generate AI recommendations
    const recommendations = await AIService.generatePropertyRecommendations(
      userProfile, 
      properties
    )

    return NextResponse.json({ 
      recommendations: recommendations.slice(0, 10),
      userProfile,
      insights: {
        totalFavorites: userFavorites.length,
        totalInquiries: userMessages.length,
        estimatedBudget: userProfile.budget
      }
    })

  } catch (error) {
    console.error('Error generating personalized recommendations:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Helper functions for building user profile
function estimateBudget(favorites: any[], messages: any[]): number {
  const allProperties = [...favorites, ...messages].map(item => item.property).filter(Boolean)
  if (allProperties.length === 0) return 50000 // Default budget
  
  const prices = allProperties.map(p => p.price)
  const average = prices.reduce((sum, price) => sum + price, 0) / prices.length
  return Math.round(average)
}

function getPreferredLocation(favorites: any[], messages: any[]): string {
  const allProperties = [...favorites, ...messages].map(item => item.property).filter(Boolean)
  if (allProperties.length === 0) return 'Nairobi'
  
  const locations = allProperties.map(p => p.location.split(',')[0])
  const locationCounts = locations.reduce((acc, loc) => {
    acc[loc] = (acc[loc] || 0) + 1
    return acc
  }, {} as Record<string, number>)
  
  return Object.entries(locationCounts).sort(([,a], [,b]) => b - a)[0]?.[0] || 'Nairobi'
}

function getPreferredType(favorites: any[], messages: any[]): string {
  const allProperties = [...favorites, ...messages].map(item => item.property).filter(Boolean)
  if (allProperties.length === 0) return 'Apartment'
  
  const types = allProperties.map(p => p.type)
  const typeCounts = types.reduce((acc, type) => {
    acc[type] = (acc[type] || 0) + 1
    return acc
  }, {} as Record<string, number>)
  
  return Object.entries(typeCounts).sort(([,a], [,b]) => b - a)[0]?.[0] || 'Apartment'
}

function getPreferredBedrooms(favorites: any[], messages: any[]): number {
  const allProperties = [...favorites, ...messages].map(item => item.property).filter(Boolean)
  if (allProperties.length === 0) return 2
  
  const bedrooms = allProperties.map(p => p.bedrooms)
  const average = bedrooms.reduce((sum, bed) => sum + bed, 0) / bedrooms.length
  return Math.round(average)
}
