import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get('q')
    const neighborhood = searchParams.get('neighborhood')
    const city = searchParams.get('city') || 'Nairobi'

    if (!query) {
      return NextResponse.json({ error: 'Search query is required' }, { status: 400 })
    }

    const properties = await prisma.property.findMany({
      where: {
        status: 'LIVE',
        city,
        OR: [
          { title: { contains: query, mode: 'insensitive' } },
          { description: { contains: query, mode: 'insensitive' } },
          { neighborhood: { contains: query, mode: 'insensitive' } },
          { address: { contains: query, mode: 'insensitive' } }
        ],
        ...(neighborhood && { neighborhood: { contains: neighborhood, mode: 'insensitive' } })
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
            businessName: true
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: 20
    })

    return NextResponse.json({ properties })

  } catch (error) {
    console.error('Error searching properties:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
