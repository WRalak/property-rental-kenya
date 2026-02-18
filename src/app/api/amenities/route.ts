import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const amenities = await prisma.amenity.findMany({
      orderBy: { category: 'asc' }
    })

    return NextResponse.json({ amenities })

  } catch (error) {
    console.error('Error fetching amenities:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, icon, category } = await request.json()

    if (!name || !category) {
      return NextResponse.json({ error: 'Name and category are required' }, { status: 400 })
    }

    const amenity = await prisma.amenity.create({
      data: {
        name,
        icon: icon || '🏠',
        category
      }
    })

    return NextResponse.json({ amenity })

  } catch (error) {
    console.error('Error creating amenity:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
