'use client'

import { usePathname } from 'next/navigation'
import ChatBot from './ChatBot'

export function ConditionalChatBot() {
  const pathname = usePathname()
  const isHomePage = pathname === '/'

  if (!isHomePage) {
    return null
  }

  return <ChatBot />
}
