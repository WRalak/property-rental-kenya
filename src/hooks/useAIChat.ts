import { useState } from 'react'

export interface UseAIChatOptions {
  context?: 'general' | 'property' | 'search' | 'agent'
  initialMessage?: string
}

export function useAIChat(options: UseAIChatOptions = {}) {
  const [isOpen, setIsOpen] = useState(false)
  const [initialMessage, setInitialMessage] = useState(options.initialMessage || '')

  const openChat = (message?: string) => {
    if (message) {
      setInitialMessage(message)
    }
    setIsOpen(true)
  }

  const closeChat = () => {
    setIsOpen(false)
    setInitialMessage('')
  }

  return {
    isOpen,
    initialMessage,
    context: options.context || 'general',
    openChat,
    closeChat,
    setIsOpen
  }
}
