'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  Sparkles, 
  Copy, 
  RefreshCw,
  CheckCircle,
  AlertCircle
} from 'lucide-react'

interface PropertyData {
  type: string
  location: string
  bedrooms: number
  bathrooms: number
  size: number
  price: number
  features?: string[]
}

interface DescriptionGeneratorProps {
  initialData?: Partial<PropertyData>
  onDescriptionGenerated?: (description: string) => void
}

export default function DescriptionGenerator({ 
  initialData = {}, 
  onDescriptionGenerated 
}: DescriptionGeneratorProps) {
  const [propertyData, setPropertyData] = useState<PropertyData>({
    type: initialData.type || '',
    location: initialData.location || '',
    bedrooms: initialData.bedrooms || 1,
    bathrooms: initialData.bathrooms || 1,
    size: initialData.size || 0,
    price: initialData.price || 0,
    features: initialData.features || []
  })

  const [generatedDescription, setGeneratedDescription] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const handleGenerate = async () => {
    // Validate required fields
    const requiredFields = ['type', 'location', 'bedrooms', 'bathrooms', 'size', 'price']
    const missingFields = requiredFields.filter(field => !propertyData[field as keyof PropertyData])
    
    if (missingFields.length > 0) {
      setError(`Please fill in: ${missingFields.join(', ')}`)
      return
    }

    setIsGenerating(true)
    setError('')

    try {
      const response = await fetch('/api/ai/generate-description', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-email': 'user@example.com' // This should come from session
        },
        body: JSON.stringify(propertyData)
      })

      if (response.ok) {
        const data = await response.json()
        setGeneratedDescription(data.description)
        onDescriptionGenerated?.(data.description)
      } else {
        const errorData = await response.json()
        setError(errorData.error || 'Failed to generate description')
      }
    } catch (error) {
      console.error('Error generating description:', error)
      setError('Failed to generate description. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedDescription)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  const handleFeatureToggle = (feature: string) => {
    setPropertyData(prev => ({
      ...prev,
      features: prev.features?.includes(feature)
        ? prev.features.filter(f => f !== feature)
        : [...(prev.features || []), feature]
    }))
  }

  const commonFeatures = [
    'Parking', 'Security', 'Swimming Pool', 'Gym', 'Balcony',
    'Air Conditioning', 'Built-in Wardrobes', 'Garden', 'Backup Power',
    'Water Storage', 'Modern Kitchen', 'High Speed Internet', 'Pet Friendly'
  ]

  return (
    <div className="space-y-6">
      {/* Property Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Sparkles className="h-5 w-5 mr-2 text-purple-600" />
            AI Property Description Generator
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Property Type</label>
              <select
                value={propertyData.type}
                onChange={(e) => setPropertyData(prev => ({ ...prev, type: e.target.value }))}
                className="w-full p-2 border rounded-md"
              >
                <option value="">Select Type</option>
                <option value="Apartment">Apartment</option>
                <option value="House">House</option>
                <option value="Townhouse">Townhouse</option>
                <option value="Studio">Studio</option>
                <option value="Penthouse">Penthouse</option>
                <option value="Villa">Villa</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Location</label>
              <Input
                value={propertyData.location}
                onChange={(e) => setPropertyData(prev => ({ ...prev, location: e.target.value }))}
                placeholder="e.g., Nairobi, Westlands"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Bedrooms</label>
              <Input
                type="number"
                min="1"
                max="10"
                value={propertyData.bedrooms}
                onChange={(e) => setPropertyData(prev => ({ ...prev, bedrooms: parseInt(e.target.value) || 1 }))}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Bathrooms</label>
              <Input
                type="number"
                min="1"
                max="10"
                value={propertyData.bathrooms}
                onChange={(e) => setPropertyData(prev => ({ ...prev, bathrooms: parseInt(e.target.value) || 1 }))}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Size (sq ft)</label>
              <Input
                type="number"
                min="100"
                value={propertyData.size}
                onChange={(e) => setPropertyData(prev => ({ ...prev, size: parseInt(e.target.value) || 0 }))}
                placeholder="e.g., 1200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Monthly Rent (KES)</label>
              <Input
                type="number"
                min="1000"
                value={propertyData.price}
                onChange={(e) => setPropertyData(prev => ({ ...prev, price: parseInt(e.target.value) || 0 }))}
                placeholder="e.g., 45000"
              />
            </div>
          </div>

          {/* Features */}
          <div>
            <label className="block text-sm font-medium mb-2">Features</label>
            <div className="flex flex-wrap gap-2">
              {commonFeatures.map((feature) => (
                <Badge
                  key={feature}
                  variant={propertyData.features?.includes(feature) ? 'default' : 'outline'}
                  className="cursor-pointer"
                  onClick={() => handleFeatureToggle(feature)}
                >
                  {feature}
                </Badge>
              ))}
            </div>
          </div>

          {error && (
            <div className="flex items-center text-red-600 text-sm">
              <AlertCircle className="h-4 w-4 mr-1" />
              {error}
            </div>
          )}

          <Button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 mr-2" />
                Generate Description
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Generated Description */}
      {generatedDescription && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center">
                <CheckCircle className="h-5 w-5 mr-2 text-green-600" />
                Generated Description
              </CardTitle>
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopy}
              >
                {copied ? (
                  <>
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 mr-1" />
                    Copy
                  </>
                )}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Textarea
              value={generatedDescription}
              onChange={(e) => setGeneratedDescription(e.target.value)}
              className="min-h-[200px]"
              placeholder="Generated description will appear here..."
            />
            <div className="mt-4 flex justify-between">
              <p className="text-sm text-gray-600">
                Word count: {generatedDescription.split(' ').length}
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setGeneratedDescription('')}
              >
                Clear
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
