'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Layout } from '@/components/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { 
  User, 
  Mail, 
  Phone, 
  Building, 
  ArrowLeft,
  Upload,
  AlertCircle,
  CheckCircle
} from 'lucide-react'

export default function StreamlinedBecomeAgentPage() {
  const { data: session } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    // Essential Professional Info
    name: '',
    email: '',
    phone: '',
    businessName: '',
    bio: '',
    
    // Required Legal Verification (Only What's Necessary)
    estateAgentLicense: '',
    kraPin: '',
    businessRegNo: '',
    
    // Optional Experience Info
    yearsInBusiness: '',
    businessType: 'soleProprietor',
    
    // Compliance Declarations
    agreeToTerms: false,
    agreeToPrivacyPolicy: false,
    declareCompliance: false
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    // Essential Professional Information
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^\+?254[\d\s]{9}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Please enter a valid Kenyan phone number (e.g., +254 7XX XXX XXX)'
    }

    // Required Legal Verification (Only What's Necessary)
    if (!formData.estateAgentLicense.trim()) {
      newErrors.estateAgentLicense = 'Estate agent license number is required'
    }

    if (!formData.kraPin.trim()) {
      newErrors.kraPin = 'KRA PIN is required'
    } else if (!/^\d{11}$/.test(formData.kraPin)) {
      newErrors.kraPin = 'KRA PIN must be 11 digits (e.g., 12345678901)'
    }

    if (!formData.businessRegNo.trim()) {
      newErrors.businessRegNo = 'Business registration number is required'
    }

    // Professional Bio
    if (!formData.bio.trim()) {
      newErrors.bio = 'Professional bio is required'
    } else if (formData.bio.length < 50) {
      newErrors.bio = 'Bio must be at least 50 characters'
    } else if (formData.bio.length > 1000) {
      newErrors.bio = 'Bio must be less than 1000 characters'
    }

    // Compliance Declarations
    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions'
    }

    if (!formData.agreeToPrivacyPolicy) {
      newErrors.agreeToPrivacyPolicy = 'You must agree to the privacy policy'
    }

    if (!formData.declareCompliance) {
      newErrors.declareCompliance = 'You must declare compliance with Kenyan regulations'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  useEffect(() => {
    // Pre-fill form with user session data if available
    if (session?.user) {
      setFormData(prev => ({
        ...prev,
        name: (session.user as any)?.name || prev.name,
        email: (session.user as any)?.email || prev.email,
        phone: prev.phone // Phone needs to be filled by user
      }))
    }
  }, [session])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/agents/become-agent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-email': (session?.user as any)?.email || ''
        },
        body: JSON.stringify({
          ...formData,
          userType: 'AGENT'
        })
      })

      const data = await response.json()

      if (response.ok) {
        alert('Agent application submitted successfully! We will review your application.')
        router.push('/agents')
      } else {
        alert(data.error || 'Failed to submit application')
      }
    } catch (error) {
      console.error('Error submitting application:', error)
      alert('Failed to submit application. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Sign In Required</h3>
            <p className="text-gray-600 mb-4">
              Please sign in to apply to become an agent.
            </p>
            <Button onClick={() => router.push('/auth/signin')}>
              Sign In
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Remove role check - anyone can apply to become an agent

  return (
    <Layout>
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center">
            <Button
              variant="outline"
              onClick={() => router.push('/agents')}
              className="mr-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Agents
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Become an Agent</h1>
              <p className="text-sm text-gray-600 mt-1">Simple, secure application process</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Application Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  Agent Application
                </CardTitle>
                <p className="text-sm text-gray-600 mt-2">
                  Join KenyaRentals as a certified estate agent. We only collect essential information.
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Professional Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Professional Information</h3>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <Input
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="Enter your full legal name"
                        className={`w-full ${errors.name ? 'border-red-500' : ''}`}
                      />
                      {errors.name && (
                        <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="Enter your email address"
                        className={`w-full ${errors.email ? 'border-red-500' : ''}`}
                      />
                      {errors.email && (
                        <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <Input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="+254 7XX XXX XXX"
                        className={`w-full ${errors.phone ? 'border-red-500' : ''}`}
                      />
                      {errors.phone && (
                        <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Business Name *
                      </label>
                      <Input
                        value={formData.businessName}
                        onChange={(e) => handleInputChange('businessName', e.target.value)}
                        placeholder="Enter your registered business name"
                        className={`w-full ${errors.businessName ? 'border-red-500' : ''}`}
                      />
                      {errors.businessName && (
                        <p className="text-red-500 text-sm mt-1">{errors.businessName}</p>
                      )}
                    </div>
                  </div>

                  {/* Legal Verification */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      <AlertCircle className="h-5 w-5 mr-2 inline text-blue-600" />
                      Legal Verification
                    </h3>
                    
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-sm text-blue-800">
                        <strong>Privacy First:</strong> We only collect what's legally required to verify your agent credentials.
                      </p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Estate Agent License Number *
                      </label>
                      <Input
                        value={formData.estateAgentLicense}
                        onChange={(e) => handleInputChange('estateAgentLicense', e.target.value)}
                        placeholder="Enter your EARB license number"
                        className={`w-full ${errors.estateAgentLicense ? 'border-red-500' : ''}`}
                      />
                      {errors.estateAgentLicense && (
                        <p className="text-red-500 text-sm mt-1">{errors.estateAgentLicense}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        KRA PIN *
                      </label>
                      <Input
                        value={formData.kraPin}
                        onChange={(e) => handleInputChange('kraPin', e.target.value)}
                        placeholder="Enter 11-digit KRA PIN (e.g., 12345678901)"
                        maxLength={11}
                        className={`w-full ${errors.kraPin ? 'border-red-500' : ''}`}
                      />
                      {errors.kraPin && (
                        <p className="text-red-500 text-sm mt-1">{errors.kraPin}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Business Registration Number *
                      </label>
                      <Input
                        value={formData.businessRegNo}
                        onChange={(e) => handleInputChange('businessRegNo', e.target.value)}
                        placeholder="Enter business registration number"
                        className={`w-full ${errors.businessRegNo ? 'border-red-500' : ''}`}
                      />
                      {errors.businessRegNo && (
                        <p className="text-red-500 text-sm mt-1">{errors.businessRegNo}</p>
                      )}
                    </div>
                  </div>

                  {/* Experience */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Experience (Optional)</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Business Type
                        </label>
                        <select
                          value={formData.businessType}
                          onChange={(e) => handleInputChange('businessType', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        >
                          <option value="soleProprietor">Sole Proprietor</option>
                          <option value="partnership">Partnership</option>
                          <option value="company">Limited Company</option>
                          <option value="llp">Limited Liability Partnership</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Years in Business
                        </label>
                        <select
                          value={formData.yearsInBusiness}
                          onChange={(e) => handleInputChange('yearsInBusiness', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        >
                          <option value="">Select years</option>
                          <option value="1">1 year</option>
                          <option value="2">2 years</option>
                          <option value="3">3 years</option>
                          <option value="4">4 years</option>
                          <option value="5">5 years</option>
                          <option value="6">6+ years</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Professional Bio */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Professional Bio * (50-1000 characters)
                    </label>
                    <Textarea
                      value={formData.bio}
                      onChange={(e) => handleInputChange('bio', e.target.value)}
                      placeholder="Tell us about your experience, expertise, and what makes you a great agent..."
                      rows={6}
                      className={`w-full ${errors.bio ? 'border-red-500' : ''}`}
                    />
                    {errors.bio && (
                      <p className="text-red-500 text-sm mt-1">{errors.bio}</p>
                    )}
                    <p className="text-sm text-gray-600 mt-1">
                      {formData.bio.length}/1000 characters
                    </p>
                  </div>

                  {/* Compliance Declarations */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      <CheckCircle className="h-5 w-5 mr-2 inline text-green-600" />
                      Legal Compliance
                    </h3>
                    
                    <div className="space-y-3">
                      <label className="flex items-start space-x-3">
                        <input
                          type="checkbox"
                          checked={formData.agreeToTerms}
                          onChange={(e) => handleInputChange('agreeToTerms', e.target.checked.toString())}
                          className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <span className="text-sm text-gray-700">
                          I agree to the KenyaRentals <a href="/terms" className="text-blue-600 hover:underline">Terms and Conditions</a>
                        </span>
                      </label>
                      {errors.agreeToTerms && (
                        <p className="text-red-500 text-sm mt-1">{errors.agreeToTerms}</p>
                      )}
                      
                      <label className="flex items-start space-x-3">
                        <input
                          type="checkbox"
                          checked={formData.agreeToPrivacyPolicy}
                          onChange={(e) => handleInputChange('agreeToPrivacyPolicy', e.target.checked.toString())}
                          className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <span className="text-sm text-gray-700">
                          I consent to the collection and processing of my personal data in accordance with the Kenyan Data Protection Act, 2019 and the <a href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</a>.
                        </span>
                      </label>
                      {errors.agreeToPrivacyPolicy && (
                        <p className="text-red-500 text-sm mt-1">{errors.agreeToPrivacyPolicy}</p>
                      )}
                      
                      <label className="flex items-start space-x-3">
                        <input
                          type="checkbox"
                          checked={formData.declareCompliance}
                          onChange={(e) => handleInputChange('declareCompliance', e.target.checked.toString())}
                          className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <span className="text-sm text-gray-700">
                          I declare that I will comply with all applicable Kenyan laws including the Estate Agents Act, Cap 533 and all regulations from the Estate Agents Registration Board.
                        </span>
                      </label>
                      {errors.declareCompliance && (
                        <p className="text-red-500 text-sm mt-1">{errors.declareCompliance}</p>
                      )}
                    </div>
                    
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <p className="text-sm text-yellow-800">
                        <strong>Important:</strong> By submitting this application, you certify that all information provided is true and accurate.
                      </p>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <Button
                      type="submit"
                      disabled={loading}
                      className="w-full"
                    >
                      {loading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Submitting Application...
                        </>
                      ) : (
                        <>
                          <Upload className="h-4 w-4 mr-2" />
                          Submit Application
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Information Card */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertCircle className="h-5 w-5 mr-2 text-red-500" />
                  Privacy-First Approach
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-semibold text-green-900 mb-2">What We Collect</h4>
                  <ul className="list-disc list-inside space-y-2 text-sm text-green-800">
                    <li>Professional contact information</li>
                    <li>Estate Agent License (required by law)</li>
                    <li>KRA PIN (required for tax compliance)</li>
                    <li>Business registration (legal requirement)</li>
                    <li>Professional bio (for client trust)</li>
                  </ul>
                </div>

                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <h4 className="font-semibold text-red-900 mb-2">What We DON'T Collect</h4>
                  <ul className="list-disc list-inside space-y-2 text-sm text-red-800">
                    <li>ID numbers or copies</li>
                    <li>Physical addresses</li>
                    <li>County/ward details</li>
                    <li>Background check information</li>
                    <li>Insurance policy details</li>
                    <li>Financial documents</li>
                  </ul>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-900 mb-2">Verification Process</h4>
                  <ul className="list-disc list-inside space-y-2 text-sm text-blue-800">
                    <li>License verification with EARB</li>
                    <li>Business registration check</li>
                    <li>KRA compliance validation</li>
                    <li>Professional reference check</li>
                  </ul>
                </div>

                <div className="mt-6 p-4 bg-gray-100 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Why This Approach?</h4>
                  <p className="text-sm text-gray-700 mb-3">
                    We believe in privacy-first agent registration. We only collect what's legally required while ensuring platform safety and client trust.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center">
                      <Phone className="h-4 w-4 mr-2 text-gray-500" />
                      <span className="text-gray-700">+254 700 123 456</span>
                    </div>
                    <div className="flex items-center">
                      <Mail className="h-4 w-4 mr-2 text-gray-500" />
                      <span className="text-gray-700">agents@kenyarentals.co.ke</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  )
}
