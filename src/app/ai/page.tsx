'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { 
  Sparkles, 
  MessageSquare, 
  TrendingUp,
  DollarSign,
  Image,
  Brain,
  Zap,
  Target,
  BarChart3
} from 'lucide-react'
import DescriptionGenerator from '@/components/ai/DescriptionGenerator'
import PropertyRecommendations from '@/components/ai/PropertyRecommendations'

export default function AIPage() {
  const { data: session } = useSession()
  const [activeTab, setActiveTab] = useState('overview')

  if (!session) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <Brain className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">AI Features</h2>
            <p className="text-gray-600 mb-4">
              Please sign in to access AI-powered property features.
            </p>
            <Button onClick={() => window.location.href = '/auth/signin'}>
              Sign In
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center">
            <Brain className="h-8 w-8 mr-3" />
            <h1 className="text-3xl font-bold">AI-Powered Property Features</h1>
          </div>
          <p className="mt-4 text-lg opacity-90">
            Leverage artificial intelligence to find your perfect property and optimize your listings
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
            <TabsTrigger value="descriptions">Descriptions</TabsTrigger>
            <TabsTrigger value="pricing">Pricing</TabsTrigger>
            <TabsTrigger value="chat">AI Chat</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center">
                    <Target className="h-6 w-6 mr-2 text-blue-600" />
                    <CardTitle>Smart Recommendations</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Get personalized property recommendations based on your preferences, budget, and browsing history.
                  </p>
                  <Button 
                    onClick={() => setActiveTab('recommendations')}
                    variant="outline"
                    className="w-full"
                  >
                    Try Recommendations
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center">
                    <MessageSquare className="h-6 w-6 mr-2 text-blue-600" />
                    <CardTitle>AI Description Generator</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Create compelling property descriptions instantly with AI-powered writing tailored for the Kenyan market.
                  </p>
                  <Button 
                    onClick={() => setActiveTab('descriptions')}
                    variant="outline"
                    className="w-full"
                  >
                    Generate Descriptions
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center">
                    <DollarSign className="h-6 w-6 mr-2 text-green-600" />
                    <CardTitle>Price Estimation</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Get accurate price estimates based on market data, location, and property features.
                  </p>
                  <Button 
                    onClick={() => setActiveTab('pricing')}
                    variant="outline"
                    className="w-full"
                  >
                    Estimate Price
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center">
                    <MessageSquare className="h-6 w-6 mr-2 text-orange-600" />
                    <CardTitle>AI Assistant</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Chat with our AI assistant for instant help with properties, rentals, and market information.
                  </p>
                  <Button 
                    onClick={() => setActiveTab('chat')}
                    variant="outline"
                    className="w-full"
                  >
                    Start Chat
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center">
                    <Image className="h-6 w-6 mr-2 text-pink-600" />
                    <CardTitle>Image Enhancement</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Enhance property photos with AI-powered image processing for better listings.
                  </p>
                  <Button 
                    disabled
                    variant="outline"
                    className="w-full"
                  >
                    Coming Soon
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center">
                    <BarChart3 className="h-6 w-6 mr-2 text-indigo-600" />
                    <CardTitle>Market Analytics</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Get AI-powered insights into market trends and investment opportunities.
                  </p>
                  <Button 
                    disabled
                    variant="outline"
                    className="w-full"
                  >
                    Coming Soon
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* AI Benefits */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Zap className="h-5 w-5 mr-2 text-yellow-500" />
                  Benefits of AI-Powered Features
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">For Tenants</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        Personalized property recommendations
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        24/7 AI assistance for queries
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        Smart search based on preferences
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        Price insights and market trends
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">For Agents</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-start">
                        <span className="text-blue-500 mr-2">✓</span>
                        AI-generated property descriptions
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-500 mr-2">✓</span>
                        Intelligent price recommendations
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-500 mr-2">✓</span>
                        Enhanced property photos
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-500 mr-2">✓</span>
                        Market analysis and insights
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Recommendations Tab */}
          <TabsContent value="recommendations">
            <PropertyRecommendations />
          </TabsContent>

          {/* Descriptions Tab */}
          <TabsContent value="descriptions">
            <DescriptionGenerator />
          </TabsContent>

          {/* Pricing Tab */}
          <TabsContent value="pricing">
            <Card>
              <CardHeader>
                <CardTitle>AI Price Estimation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <DollarSign className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Price Estimation Tool
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Get accurate price estimates for your property based on market data and AI analysis.
                  </p>
                  <Badge variant="secondary">Coming Soon</Badge>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Chat Tab */}
          <TabsContent value="chat">
            <Card>
              <CardHeader>
                <CardTitle>AI Assistant Chat</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    AI Chat Assistant
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Click the chat button in the bottom-right corner to start chatting with our AI assistant.
                  </p>
                  <p className="text-sm text-gray-500">
                    Available 24/7 to help with property searches, rental questions, and market information.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
