import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const properties = await prisma.property.findMany({
      where: { 
        agentId: id,
        status: 'LIVE'
      },
      include: {
        images: {
          orderBy: { order: 'asc' },
          take: 3
        },
        _count: true
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json({ properties })
  } catch (error) {
    console.error('Error fetching agent properties:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
