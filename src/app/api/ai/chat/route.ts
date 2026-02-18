import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { AIService } from '@/lib/ai'

export async function POST(request: NextRequest) {
  try {
    const email = request.headers.get('x-user-email')
    
    if (!email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email },
      select: { 
        id: true, 
        name: true, 
        role: true,
        favorites: {
          include: {
            property: {
              select: {
                id: true,
                type: true,
                location: true,
                price: true
              }
            }
          },
          take: 5
        }
      }
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const { message, conversationHistory = [] } = await request.json()
    
    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    // Build context for AI
    const context = {
      user: {
        name: user.name,
        role: user.role,
        recentFavorites: user.favorites.map(f => f.property)
      },
      conversationHistory: conversationHistory.slice(-5), // Last 5 messages
      currentTime: new Date().toISOString()
    }

    // Generate AI response
    const response = await AIService.generateChatResponse(message, context)

    // Save conversation for analytics (optional)
    await prisma.$transaction(async (tx) => {
      // Save user message
      await tx.message.create({
        data: {
          content: message,
          senderId: user.id,
          receiverId: 'ai-bot', // Special ID for AI bot
          isRead: true,
          createdAt: new Date()
        }
      })

      // Save AI response
      await tx.message.create({
        data: {
          content: response,
          senderId: 'ai-bot',
          receiverId: user.id,
          isRead: false,
          createdAt: new Date()
        }
      })
    }).catch(() => {
      // Ignore errors in saving conversation
    })

    return NextResponse.json({ 
      response,
      context: {
        userName: user.name,
        userRole: user.role,
        timestamp: new Date().toISOString()
      }
    })

  } catch (error) {
    console.error('Error in AI chat:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const email = request.headers.get('x-user-email')
    
    if (!email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true }
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Get recent AI conversations
    const conversations = await prisma.message.findMany({
      where: {
        OR: [
          { senderId: user.id, receiverId: 'ai-bot' },
          { senderId: 'ai-bot', receiverId: user.id }
        ]
      },
      orderBy: { createdAt: 'desc' },
      take: 20,
      select: {
        id: true,
        content: true,
        senderId: true,
        receiverId: true,
        createdAt: true
      }
    })

    return NextResponse.json({ 
      conversations: conversations.reverse(), // Show in chronological order
      totalMessages: conversations.length
    })

  } catch (error) {
    console.error('Error fetching AI conversations:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
