import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    // For now, we'll use a simple approach - in production, you'd want proper session validation
    const authHeader = request.headers.get('authorization')
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Extract user email from token (simplified approach)
    // In a real app, you'd decode and validate the JWT properly
    const email = request.headers.get('x-user-email')
    
    if (!email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get user with role
    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, role: true }
    })

    if (!user || user.role !== 'AGENT') {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 })
    }

    // Get agent's properties
    const properties = await prisma.property.findMany({
      where: { agentId: user.id },
      include: {
        images: {
          orderBy: { order: 'asc' },
          take: 1
        },
        _count: {
          select: {
            favorites: true,
            messages: true
          }
        }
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
