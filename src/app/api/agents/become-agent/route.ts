import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const email = request.headers.get('x-user-email')
    
    if (!email) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, role: true }
    })

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    if (user.role !== 'USER') {
      return NextResponse.json(
        { error: 'Only users can apply to become agents' },
        { status: 403 }
      )
    }

    const existingAgent = await prisma.user.findFirst({
      where: {
        email,
        role: 'AGENT'
      }
    })

    if (existingAgent) {
      return NextResponse.json(
        { error: 'An agent application with this email already exists' },
        { status: 409 }
      )
    }

    const body = await request.json()
    const { name, phone, businessName, businessRegNo, kraPin, bio } = body

    // Validate required fields
    if (!name || !email || !phone || !businessName || !businessRegNo || !kraPin || !bio) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Update user to agent role
    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: {
        role: 'AGENT',
        name,
        phone,
        businessName,
        businessRegNo,
        kraPin,
        bio,
        isApproved: false // Requires admin approval
      }
    })

    return NextResponse.json({
      message: 'Agent application submitted successfully',
      user: updatedUser
    })

  } catch (error) {
    console.error('Error submitting agent application:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
