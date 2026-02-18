'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { MessageCircle, Sparkles, X } from 'lucide-react'
import { AIChatModal } from './AIChatModal'
import { useAIChat } from '@/hooks/useAIChat'

interface AIChatButtonProps {
  context?: 'general' | 'property' | 'search' | 'agent'
  initialMessage?: string
  className?: string
  showBadge?: boolean
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left'
}

export function AIChatButton({ 
  context = 'general', 
  initialMessage, 
  className = '',
  showBadge = true,
  position = 'bottom-right'
}: AIChatButtonProps) {
  const { isOpen, openChat, closeChat } = useAIChat({ context, initialMessage })
  const [isHovered, setIsHovered] = useState(false)

  const getPositionClasses = () => {
    switch (position) {
      case 'bottom-right':
        return 'bottom-4 right-4'
      case 'bottom-left':
        return 'bottom-4 left-4'
      case 'top-right':
        return 'top-4 right-4'
      case 'top-left':
        return 'top-4 left-4'
      default:
        return 'bottom-4 right-4'
    }
  }

  const getContextIcon = () => {
    switch (context) {
      case 'property':
        return '🏠'
      case 'search':
        return '🔍'
      case 'agent':
        return '�'
      default:
        return '🤖'
    }
  }

  return (
    <>
      {/* Floating Chat Button */}
      <div className={`fixed ${getPositionClasses()} z-40 ${className}`}>
        <Button
          onClick={() => openChat()}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-full p-4 shadow-lg transition-all duration-300 hover:scale-110"
          size="lg"
        >
          <div className="flex items-center space-x-2">
            <span className="text-lg">{getContextIcon()}</span>
            <MessageCircle className="h-5 w-5" />
            {isHovered && (
              <span className="text-sm font-medium whitespace-nowrap">
                AI Assistant
              </span>
            )}
          </div>
          
          {showBadge && (
            <Badge className="absolute -top-1 -right-1 h-3 w-3 bg-green-500 rounded-full animate-pulse" />
          )}
        </Button>

        {/* Tooltip */}
        {isHovered && (
          <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap">
            <div className="flex items-center space-x-1">
              <Sparkles className="h-3 w-3" />
              <span>Ask me anything about Kenyan real estate!</span>
            </div>
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
          </div>
        )}
      </div>

      {/* Chat Modal */}
      <AIChatModal
        isOpen={isOpen}
        onClose={closeChat}
        initialMessage={initialMessage}
        context={context}
      />
    </>
  )
}
