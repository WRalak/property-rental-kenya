'use client'

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  MessageCircle, 
  X, 
  Send, 
  Bot, 
  User, 
  Minimize2, 
  Maximize2,
  Sparkles,
  Home,
  Search,
  FileText,
  Building
} from 'lucide-react'

interface Message {
  id: string
  text: string
  sender: 'user' | 'ai'
  timestamp: Date
  type?: 'text' | 'property' | 'search' | 'document'
}

interface AIChatModalProps {
  isOpen: boolean
  onClose: () => void
  initialMessage?: string
  context?: 'general' | 'property' | 'search' | 'agent'
}

export function AIChatModal({ isOpen, onClose, initialMessage, context = 'general' }: AIChatModalProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [suggestions, setSuggestions] = useState<string[]>([])
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Initialize messages and suggestions when component mounts or context changes
  useEffect(() => {
    setMessages([{
      id: '1',
      text: getGreetingMessage(context),
      sender: 'ai',
      timestamp: new Date(),
      type: 'text'
    }])
    setSuggestions(getSuggestions(context))
  }, [context])

  useEffect(() => {
    if (initialMessage) {
      setInputMessage(initialMessage)
      inputRef.current?.focus()
    }
  }, [initialMessage])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && !isMinimized) {
      inputRef.current?.focus()
    }
  }, [isOpen, isMinimized])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const getGreetingMessage = (ctx: string): string => {
    switch (ctx) {
      case 'property':
        return "🏠 Hi! I'm your AI property assistant. I can help you find properties, understand market trends, or answer questions about specific listings. What would you like to know?"
      case 'search':
        return "🔍 Hello! I'm your AI search assistant. I can help you refine your property search, suggest neighborhoods, or find properties that match your specific needs. How can I assist you?"
      case 'agent':
        return "� Welcome! I'm your AI agent assistant. I can help you with agent applications, licensing requirements, market insights, or answer questions about becoming a certified agent in Kenya. What do you need help with?"
      default:
        return "👋 Hi! I'm your AI assistant for KenyaRentals. I can help you with property searches, agent applications, market insights, or answer any questions about real estate in Kenya. How can I help you today?"
    }
  }

  const getSuggestions = (ctx: string): string[] => {
    switch (ctx) {
      case 'property':
        return [
          "Show me properties in Nairobi under 50,000 KES",
          "What are the best neighborhoods for families?",
          "Explain the rental process in Kenya",
          "How do I verify a property is legitimate?"
        ]
      case 'search':
        return [
          "Find 2-bedroom apartments in Kilimani",
          "Properties with parking near Westlands",
          "Affordable houses in Ruaka",
          "Search for furnished apartments"
        ]
      case 'agent':
        return [
          "What do I need to become an agent?",
          "How long does the application process take?",
          "What is the EARB license requirement?",
          "Explain the streamlined application process"
        ]
      default:
        return [
          "Find properties in Nairobi",
          "How to become an agent?",
          "What are average rental prices?",
          "Help with property verification"
        ]
    }
  }

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date(),
      type: getMessageType(inputMessage)
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputMessage, context)
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse,
        sender: 'ai',
        timestamp: new Date(),
        type: 'text'
      }
      setMessages(prev => [...prev, aiMessage])
      setIsTyping(false)
    }, 1500)
  }

  const getMessageType = (message: string): Message['type'] => {
    const lowerMessage = message.toLowerCase()
    if (lowerMessage.includes('property') || lowerMessage.includes('house') || lowerMessage.includes('apartment')) {
      return 'property'
    }
    if (lowerMessage.includes('search') || lowerMessage.includes('find') || lowerMessage.includes('looking')) {
      return 'search'
    }
    if (lowerMessage.includes('document') || lowerMessage.includes('application') || lowerMessage.includes('license')) {
      return 'document'
    }
    return 'text'
  }

  const generateAIResponse = (userMessage: string, ctx: string): string => {
    const lowerMessage = userMessage.toLowerCase()
    
    // Property-related responses
    if (lowerMessage.includes('property') || lowerMessage.includes('house') || lowerMessage.includes('apartment')) {
      if (lowerMessage.includes('nairobi')) {
        return "I found several great properties in Nairobi! The average 2-bedroom apartment ranges from 25,000-45,000 KES per month depending on the area. Popular neighborhoods include Kilimani, Westlands, and Kileleshwa. Would you like me to show you specific listings in any of these areas?"
      }
      return "I can help you find the perfect property! Could you tell me more about what you're looking for? For example: location, budget, number of bedrooms, or any specific amenities you need?"
    }

    // Agent application responses
    if (lowerMessage.includes('agent') || lowerMessage.includes('application') || lowerMessage.includes('license')) {
      return "To become a licensed agent in Kenya with our streamlined process, you'll need: 1) EARB license, 2) KRA PIN, 3) Business registration, and 4) Professional bio. The process takes about 5 minutes and we only collect essential information. Would you like to start the application?"
    }

    // Price-related responses
    if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('rent')) {
      return "Rental prices in Kenya vary significantly by location. Here are some averages: Nairobi CBD: 15,000-30,000 KES for 1-bedroom, Kilimani: 35,000-60,000 KES, Westlands: 30,000-55,000 KES. What's your budget range and preferred area?"
    }

    // Default response
    return "I'm here to help you with your real estate needs in Kenya! Whether you're looking for properties, want to become an agent, or need market insights, I can assist you. Could you be more specific about what you'd like to know?"
  }

  const handleSuggestionClick = (suggestion: string) => {
    setInputMessage(suggestion)
    inputRef.current?.focus()
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end">
      {/* Minimized Chat Button */}
      {isMinimized && (
        <Button
          onClick={() => setIsMinimized(false)}
          className="mb-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-3 shadow-lg"
          size="sm"
        >
          <MessageCircle className="h-5 w-5" />
          <Badge className="absolute -top-1 -right-1 h-3 w-3 bg-green-500 rounded-full" />
        </Button>
      )}

      {/* Chat Modal */}
      {!isMinimized && (
        <Card className="w-96 h-[600px] shadow-2xl border-2 border-blue-200">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Bot className="h-6 w-6" />
                <div>
                  <CardTitle className="text-lg font-semibold">AI Assistant</CardTitle>
                  <p className="text-xs text-blue-100">KenyaRentals Support</p>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsMinimized(true)}
                  className="text-white hover:bg-blue-700 p-1"
                >
                  <Minimize2 className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  className="text-white hover:bg-blue-700 p-1"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="flex flex-col h-[520px] p-0">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.sender === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-white border border-gray-200'
                    }`}
                  >
                    <div className="flex items-start space-x-2">
                      {message.sender === 'ai' && <Bot className="h-4 w-4 mt-1 text-blue-600" />}
                      {message.sender === 'user' && <User className="h-4 w-4 mt-1 text-blue-100" />}
                      <div className="flex-1">
                        <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                        <p className={`text-xs mt-1 ${
                          message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                        }`}>
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-gray-200 rounded-lg p-3">
                    <div className="flex items-center space-x-2">
                      <Bot className="h-4 w-4 text-blue-600" />
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions */}
            {suggestions.length > 0 && messages.length === 1 && (
              <div className="px-4 py-2 bg-blue-50 border-t border-blue-100">
                <p className="text-xs text-blue-700 font-medium mb-2">Suggested questions:</p>
                <div className="flex flex-wrap gap-1">
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="text-xs bg-white border border-blue-200 text-blue-700 px-2 py-1 rounded-full hover:bg-blue-100 transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Area */}
            <div className="p-4 border-t border-gray-200 bg-white">
              <div className="flex space-x-2">
                <Input
                  ref={inputRef}
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1"
                  disabled={isTyping}
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isTyping}
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
