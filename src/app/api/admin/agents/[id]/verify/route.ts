import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const { verify } = await request.json()

    const agent = await prisma.user.findUnique({
      where: { id, role: 'AGENT' }
    })

    if (!agent) {
      return NextResponse.json({ error: 'Agent not found' }, { status: 404 })
    }

    const updatedAgent = await prisma.user.update({
      where: { id },
      data: {
        isVerified: verify
      }
    })

    return NextResponse.json({ 
      message: `Agent ${verify ? 'verified' : 'unverified'} successfully`,
      agent: updatedAgent
    })

  } catch (error) {
    console.error('Error updating agent verification status:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
