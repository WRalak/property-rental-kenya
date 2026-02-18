'use client'

import { useState } from 'react'
import { Layout } from '@/components/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AIChatModal } from '@/components/ai/AIChatModal'
import { useAIChat } from '@/hooks/useAIChat'
import { MessageCircle, Sparkles, Home, Search, User } from 'lucide-react'

export default function AIDemoPage() {
  const [activeModal, setActiveModal] = useState<string | null>(null)
  
  const generalChat = useAIChat({ context: 'general' })
  const propertyChat = useAIChat({ context: 'property' })
  const searchChat = useAIChat({ context: 'search' })
  const agentChat = useAIChat({ context: 'agent' })

  const chatConfigs = [
    {
      id: 'general',
      title: 'General AI Assistant',
      description: 'General help with KenyaRentals platform',
      icon: <Sparkles className="h-5 w-5" />,
      color: 'bg-blue-600',
      hook: generalChat,
      examples: [
        'How does KenyaRentals work?',
        'What are the rental prices in Nairobi?',
        'How do I verify a property listing?'
      ]
    },
    {
      id: 'property',
      title: 'Property AI Assistant',
      description: 'Help with property listings and details',
      icon: <Home className="h-5 w-5" />,
      color: 'bg-green-600',
      hook: propertyChat,
      examples: [
        'Show me 3-bedroom apartments in Kilimani',
        'What amenities are included in this listing?',
        'Is this property close to schools and shopping?'
      ]
    },
    {
      id: 'search',
      title: 'Search AI Assistant',
      description: 'Help with finding the perfect property',
      icon: <Search className="h-5 w-5" />,
      color: 'bg-purple-600',
      hook: searchChat,
      examples: [
        'Find properties under 30,000 KES',
        'Search for houses with parking in Westlands',
        'Show me furnished apartments near CBD'
      ]
    },
    {
      id: 'agent',
      title: 'Agent AI Assistant',
      description: 'Help with agent applications and licensing',
      icon: <User className="h-5 w-5" />,
      color: 'bg-orange-600',
      hook: agentChat,
      examples: [
        'What do I need to become an agent?',
        'How long does the application process take?',
        'What is the EARB license requirement?',
        'Explain the streamlined application process'
      ]
    }
  ]

  const handleOpenChat = (config: any, example?: string) => {
    if (example) {
      config.hook.openChat(example)
    } else {
      config.hook.openChat()
    }
    setActiveModal(config.id)
  }

  return (
    <Layout aiContext="general">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AI Assistant Demo
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience our intelligent AI assistants designed to help you navigate the Kenyan real estate market. 
            Each AI is specialized for different aspects of your property journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {chatConfigs.map((config) => (
            <Card key={config.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className={`p-3 rounded-lg ${config.color} text-white`}>
                    {config.icon}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{config.title}</CardTitle>
                    <p className="text-sm text-gray-600">{config.description}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Try asking:</p>
                  <div className="space-y-2">
                    {config.examples.map((example, index) => (
                      <button
                        key={index}
                        onClick={() => handleOpenChat(config, example)}
                        className="w-full text-left text-sm bg-gray-50 hover:bg-gray-100 p-2 rounded border border-gray-200 transition-colors"
                      >
                        "{example}"
                      </button>
                    ))}
                  </div>
                </div>
                <Button
                  onClick={() => handleOpenChat(config)}
                  className={`w-full ${config.color} hover:opacity-90 text-white`}
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Open {config.title.split(' ')[0]} Chat
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features Section */}
        <div className="bg-gray-50 rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">AI Assistant Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Contextual Conversations</h3>
              <p className="text-sm text-gray-600">
                Each AI assistant understands the context of your current activity and provides relevant help.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Smart Suggestions</h3>
              <p className="text-sm text-gray-600">
                Get intelligent suggestions based on your needs and current market conditions.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Home className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Kenyan Market Expertise</h3>
              <p className="text-sm text-gray-600">
                Specialized knowledge of the Kenyan real estate market, regulations, and best practices.
              </p>
            </div>
          </div>
        </div>

        {/* Usage Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">How to Use AI Assistants</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-800">
            <div>
              <p className="font-medium mb-2">🤖 Start a Conversation:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Click the floating AI button on any page</li>
                <li>Choose from suggested questions or type your own</li>
                <li>Get instant, contextual responses</li>
              </ul>
            </div>
            <div>
              <p className="font-medium mb-2">🎯 Context-Aware Help:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Property pages get property-specific AI</li>
                <li>Search pages get search-focused assistance</li>
                <li>Application pages get application guidance</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Render all chat modals */}
      {chatConfigs.map((config) => (
        <AIChatModal
          key={config.id}
          isOpen={config.hook.isOpen}
          onClose={config.hook.closeChat}
          initialMessage={config.hook.initialMessage}
          context={config.hook.context}
        />
      ))}
    </Layout>
  )
}
