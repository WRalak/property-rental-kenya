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

    const propertyData = await request.json()
    
    // Validate required fields
    const requiredFields = ['type', 'location', 'bedrooms', 'bathrooms', 'size']
    const missingFields = requiredFields.filter(field => !propertyData[field])
    
    if (missingFields.length > 0) {
      return NextResponse.json({ 
        error: 'Missing required fields', 
        missingFields 
      }, { status: 400 })
    }

    // Get market data for comparison
    const similarProperties = await prisma.property.findMany({
      where: {
        type: propertyData.type,
        location: {
          contains: propertyData.location.split(',')[0], // Use first part of location
          mode: 'insensitive'
        },
        status: 'LIVE'
      },
      select: {
        price: true,
        bedrooms: true,
        bathrooms: true,
        size: true
      },
      take: 10
    })

    // Add market data to AI analysis
    const enrichedData = {
      ...propertyData,
      marketData: {
        similarProperties: similarProperties.map(p => ({
          price: p.price,
          bedrooms: p.bedrooms,
          bathrooms: p.bathrooms,
          size: p.size
        })),
        averagePrice: similarProperties.length > 0 
          ? similarProperties.reduce((sum, p) => sum + p.price, 0) / similarProperties.length 
          : 0
      }
    }

    // Generate AI price estimation
    const estimation = await AIService.generatePriceEstimation(enrichedData)

    return NextResponse.json({ 
      estimation,
      marketData: enrichedData.marketData,
      analysis: {
        totalSimilarProperties: similarProperties.length,
        averageMarketPrice: enrichedData.marketData.averagePrice,
        priceVsMarket: estimation.estimatedPrice - enrichedData.marketData.averagePrice
      }
    })

  } catch (error) {
    console.error('Error generating price estimation:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
