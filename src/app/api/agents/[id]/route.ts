import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const agent = await prisma.user.findUnique({
      where: { 
        id,
        role: 'AGENT'
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        businessName: true,
        businessRegNo: true,
        kraPin: true,
        isVerified: true,
        isApproved: true,
        createdAt: true,
        properties: {
          where: {
            status: {
              in: ['APPROVED', 'LIVE']
            }
          },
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
        }
      }
    })

    if (!agent) {
      return NextResponse.json({ error: 'Agent not found' }, { status: 404 })
    }

    return NextResponse.json({ agent })

  } catch (error) {
    console.error('Error fetching agent:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
