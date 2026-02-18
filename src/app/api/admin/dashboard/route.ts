import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { authOptions } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const [
      totalProperties,
      activeProperties,
      pendingProperties,
      totalUsers,
      agents,
      totalRevenue,
      recentProperties
    ] = await Promise.all([
      prisma.property.count(),
      prisma.property.count({ where: { status: 'LIVE' } }),
      prisma.property.count({ where: { status: 'PENDING' } }),
      prisma.user.count(),
      prisma.user.count({ where: { role: 'AGENT' } }),
      prisma.payment.aggregate({
        where: { status: 'COMPLETED' },
        _sum: { amount: true }
      }),
      prisma.property.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: {
          agent: {
            select: { name: true, businessName: true }
          },
          images: {
            take: 1,
            orderBy: { order: 'asc' }
          }
        }
      })
    ])

    const stats = {
      totalProperties,
      activeProperties,
      pendingProperties,
      totalUsers,
      agents,
      totalRevenue: totalRevenue._sum.amount || 0,
      recentProperties
    }

    return NextResponse.json({ stats })

  } catch (error) {
    console.error('Error fetching admin stats:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
