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

    // Get agent's stats
    const [totalProperties, activeListings, totalViews, totalInquiries] = await Promise.all([
      // Total properties
      prisma.property.count({
        where: { agentId: user.id }
      }),
      
      // Active listings (APPROVED or LIVE status)
      prisma.property.count({
        where: { 
          agentId: user.id,
          status: { in: ['APPROVED', 'LIVE'] }
        }
      }),
      
      // Total views (this would require a views table, for now using favorites as proxy)
      prisma.favorite.count({
        where: {
          property: {
            agentId: user.id
          }
        }
      }),
      
      // Total inquiries
      prisma.message.count({
        where: {
          property: {
            agentId: user.id
          }
        }
      })
    ])

    const stats = {
      totalProperties,
      activeListings,
      totalViews,
      totalInquiries
    }

    return NextResponse.json({ stats })

  } catch (error) {
    console.error('Error fetching agent stats:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
