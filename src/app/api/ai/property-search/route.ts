import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { query, filters } = body

    let whereClause: any = {}

    // Text search
    if (query) {
      whereClause.OR = [
        { title: { contains: query, mode: 'insensitive' } },
        { description: { contains: query, mode: 'insensitive' } },
        { location: { contains: query, mode: 'insensitive' } },
        { neighborhood: { contains: query, mode: 'insensitive' } },
        { city: { contains: query, mode: 'insensitive' } }
      ]
    }

    // Price filters
    if (filters?.minPrice) {
      whereClause.price = { gte: parseInt(filters.minPrice) }
    }

    if (filters?.maxPrice) {
      whereClause.price = { ...whereClause.price, lte: parseInt(filters.maxPrice) }
    }

    if (filters?.bedrooms) {
      whereClause.bedrooms = parseInt(filters.bedrooms)
    }

    if (filters?.neighborhood) {
      whereClause.location = { contains: filters.neighborhood, mode: 'insensitive' }
    }

    if (filters?.furnished) {
      whereClause.furnished = true
    }

    if (filters?.parking) {
      whereClause.parking = true
    }

    const properties = await prisma.property.findMany({
      where: whereClause,
      include: {
        images: {
          orderBy: { order: 'asc' },
        },
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json({ properties })
  } catch (error) {
    console.error('Error in AI property search:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
