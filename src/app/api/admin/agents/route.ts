import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const agents = await prisma.user.findMany({
      where: {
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
        _count: {
          select: {
            properties: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json({ agents })

  } catch (error) {
    console.error('Error fetching agents:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
