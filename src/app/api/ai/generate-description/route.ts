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

    if (!user || !['AGENT', 'ADMIN'].includes(user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const propertyData = await request.json()
    
    // Validate required fields
    const requiredFields = ['type', 'location', 'bedrooms', 'bathrooms', 'size', 'price']
    const missingFields = requiredFields.filter(field => !propertyData[field])
    
    if (missingFields.length > 0) {
      return NextResponse.json({ 
        error: 'Missing required fields', 
        missingFields 
      }, { status: 400 })
    }

    // Generate AI description
    const description = await AIService.generatePropertyDescription(propertyData)

    return NextResponse.json({ 
      description,
      propertyData: {
        ...propertyData,
        features: propertyData.features || []
      }
    })

  } catch (error) {
    console.error('Error generating property description:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
