'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Property } from '@/types'
import { 
  Send, 
  Bot, 
  User, 
  Sparkles,
  Home,
  MapPin,
  Bed,
  Bath,
  Square
} from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface ChatBotProps {
  propertyContext?: Property | null
  onClose?: () => void
}

export default function ChatBot({ propertyContext, onClose }: ChatBotProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Initialize with property context if available
    if (propertyContext) {
      const welcomeMessage: Message = {
        id: '1',
        role: 'assistant',
        content: `Hello! I'm your AI property assistant. I can help you with information about this property:\n\n🏠 **${propertyContext.title}**\n📍 Location: ${propertyContext.address}, ${propertyContext.neighborhood}, ${propertyContext.city}\n💰 Price: KES ${propertyContext.price.toLocaleString()}/month\n🛏 Type: ${propertyContext.type}\n🛏 Size: ${propertyContext.area} sq ft\n🛏 Bedrooms: ${propertyContext.bedrooms}\n🛏 Bathrooms: ${propertyContext.bathrooms}\n\nWhat would you like to know about this property?`,
        timestamp: new Date()
      }
      setMessages([welcomeMessage])
    } else {
      const generalWelcome: Message = {
        id: '1',
        role: 'assistant',
        content: 'Hello! I\'m your AI property assistant. I can help you find properties, answer questions about listings, provide recommendations, and assist with your property search. How can I help you today?',
        timestamp: new Date()
      }
      setMessages([generalWelcome])
    }
  }, [propertyContext])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-email': 'user@example.com' // This should come from session
        },
        body: JSON.stringify({
          message: input,
          context: propertyContext ? {
            propertyId: propertyContext.id,
            propertyTitle: propertyContext.title,
            propertyLocation: `${propertyContext.address}, ${propertyContext.neighborhood}, ${propertyContext.city}`,
            propertyPrice: propertyContext.price,
            propertyType: propertyContext.type,
            propertySize: propertyContext.area,
            propertyBedrooms: propertyContext.bedrooms,
            propertyBathrooms: propertyContext.bathrooms
          } : undefined,
          conversationHistory: messages.slice(-10) // Last 10 messages for context
        })
      })

      const data = await response.json()
      
      if (response.ok) {
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: data.response,
          timestamp: new Date()
        }
        setMessages(prev => [...prev, assistantMessage])
      } else {
        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: 'Sorry, I encountered an error. Please try again.',
          timestamp: new Date()
        }
        setMessages(prev => [...prev, errorMessage])
      }
    } catch (error) {
      console.error('Error sending message:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-white border-b p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Bot className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">AI Assistant</h3>
            {propertyContext && (
              <Badge variant="secondary" className="ml-2">
                <Home className="h-3 w-3 mr-1" />
                Property Mode
              </Badge>
            )}
          </div>
          {onClose && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
            >
              ×
            </Button>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[70%] rounded-lg p-3 ${
                message.role === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-900'
              }`}
            >
              <div className="flex items-start space-x-2 mb-1">
                <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                  message.role === 'user'
                    ? 'bg-blue-700'
                    : 'bg-blue-600'
                }`}>
                  {message.role === 'user' ? (
                    <User className="h-3 w-3 text-white" />
                  ) : (
                    <Bot className="h-3 w-3 text-white" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="text-xs text-gray-500">
                    {formatTime(message.timestamp)}
                  </div>
                </div>
              </div>
              <div className="text-sm whitespace-pre-wrap">
                {message.content}
              </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 text-gray-900 rounded-lg p-3 max-w-[70%]">
              <div className="flex items-center space-x-2">
                <Bot className="h-3 w-3 text-blue-600" />
                <div className="text-sm">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                  <span className="ml-2">Thinking...</span>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-white border-t p-4">
        <div className="flex space-x-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={propertyContext ? "Ask about this property..." : "Ask about properties, search, or recommendations..."}
            className="flex-1"
            disabled={isLoading}
          />
          <Button
            onClick={handleSendMessage}
            disabled={!input.trim() || isLoading}
            size="icon"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
        
        {/* Quick Actions */}
        {propertyContext && (
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setInput(`Tell me more about the location: ${propertyContext.address}, ${propertyContext.neighborhood}, ${propertyContext.city}`)}
            >
              <MapPin className="h-3 w-3 mr-1" />
              Location Info
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setInput(`What amenities are near ${propertyContext.address}, ${propertyContext.neighborhood}, ${propertyContext.city}?`)}
            >
              <Sparkles className="h-3 w-3 mr-1" />
              Nearby Amenities
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setInput(`Is this ${propertyContext.type} good for ${propertyContext.bedrooms} people?`)}
            >
              <Bed className="h-3 w-3 mr-1" />
              Suitability
            </Button>
          </div>
        )}
        <p className="text-xs text-gray-500 mt-2">
          Powered by AI • Responses may not be 100% accurate
        </p>
      </div>
    </div>
  )
}
