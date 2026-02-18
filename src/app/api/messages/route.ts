import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { NotificationService } from '@/lib/notifications'

export async function POST(request: NextRequest) {
  try {
    // For now, simplified approach - in production you'd want proper session validation
    const email = request.headers.get('x-user-email')
    
    if (!email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const currentUser = await prisma.user.findUnique({
      where: { email },
      select: { id: true, role: true }
    })

    if (!currentUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const { propertyId, content, receiverId } = await request.json()

    if (!content) {
      return NextResponse.json({ error: 'Content is required' }, { status: 400 })
    }

    if (!propertyId && !receiverId) {
      return NextResponse.json({ error: 'Property ID or Receiver ID is required' }, { status: 400 })
    }

    let finalReceiverId = receiverId

    // If propertyId is provided, get the agent who owns the property
    if (propertyId) {
      const property = await prisma.property.findUnique({
        where: { id: propertyId },
        select: { agentId: true }
      })

      if (!property) {
        return NextResponse.json({ error: 'Property not found' }, { status: 404 })
      }

      finalReceiverId = property.agentId
    }

    // Create message
    const message = await prisma.message.create({
      data: {
        content,
        senderId: currentUser.id,
        receiverId: finalReceiverId,
        propertyId
      },
      include: {
        sender: {
          select: { id: true, name: true, email: true }
        },
        receiver: {
          select: { id: true, name: true, email: true }
        },
        property: {
          select: { id: true, title: true }
        }
      }
    })

    // Send notification to receiver
    await NotificationService.create({
      userId: finalReceiverId,
      type: 'MESSAGE',
      title: `New Message from ${currentUser.name}`,
      message: content,
      data: {
        senderId: currentUser.id,
        senderName: currentUser.name,
        propertyId,
        actionUrl: `/messages?agent=${currentUser.id}`
      },
      channels: ['IN_APP', 'EMAIL', 'SMS']
    })

    return NextResponse.json({ message })

  } catch (error) {
    console.error('Error sending message:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    // For now, simplified approach - in production you'd want proper session validation
    const email = request.headers.get('x-user-email')
    
    if (!email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const currentUser = await prisma.user.findUnique({
      where: { email },
      select: { id: true, role: true }
    })

    if (!currentUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const { searchParams } = new URL(request.url)
    const propertyId = searchParams.get('propertyId')
    const agentId = searchParams.get('agent')

    let whereClause: any = {
      OR: [
        { senderId: currentUser.id },
        { receiverId: currentUser.id }
      ]
    }

    // Filter by specific agent if provided
    if (agentId) {
      whereClause.OR = [
        {
          AND: [
            { senderId: currentUser.id },
            { receiverId: agentId }
          ]
        },
        {
          AND: [
            { senderId: agentId },
            { receiverId: currentUser.id }
          ]
        }
      ]
    }

    // Filter by property if provided
    if (propertyId) {
      whereClause.propertyId = propertyId
    }

    const messages = await prisma.message.findMany({
      where: whereClause,
      include: {
        sender: {
          select: { id: true, name: true, email: true }
        },
        receiver: {
          select: { id: true, name: true, email: true }
        },
        property: {
          select: { id: true, title: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json({ messages })

  } catch (error) {
    console.error('Error fetching messages:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
