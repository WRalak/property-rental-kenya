'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Layout } from '@/components/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { 
  User, 
  Mail, 
  Phone, 
  Building, 
  FileText,
  CheckCircle,
  ArrowLeft,
  Upload,
  AlertCircle
} from 'lucide-react'

export default function BecomeAgentPage() {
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center">
            <Button
              variant="outline"
              onClick={() => router.push('/agents')}
              className="mr-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Agents
            </Button>
            <h1 className="text-2xl font-bold text-gray-900">Become an Agent</h1>
            <p className="text-sm text-gray-600 mt-1">Tenants, landlords, and professionals welcome</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Application Form */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  Agent Application
                </CardTitle>
                <p className="text-sm text-gray-600 mt-2">
                  Whether you're a tenant, landlord, or professional, start your journey to becoming a licensed estate agent in Kenya.
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Kenyan Legal Requirements */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      <AlertCircle className="h-5 w-5 mr-2 inline text-red-500" />
                      Kenyan Legal Requirements
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          ID Type *
                        </label>
                        <select
                          value={formData.idType}
                          onChange={(e) => handleInputChange('idType', e.target.value)}
                          className={`w-full px-3 py-2 border border-gray-300 rounded-md ${errors.idType ? 'border-red-500' : ''}`}
                        >
                          <option value="nationalId">National ID</option>
                          <option value="passport">Passport</option>
                          <option value="alienId">Alien ID</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          ID Number *
                        </label>
                        <Input
                          value={formData.idNumber}
                          onChange={(e) => handleInputChange('idNumber', e.target.value)}
                          placeholder={formData.idType === 'nationalId' ? '12345678' : formData.idType === 'passport' ? 'AB1234567' : '123456'}
                          className={`w-full ${errors.idNumber ? 'border-red-500' : ''}`}
                        />
                        {errors.idNumber && (
                          <p className="text-red-500 text-sm mt-1">{errors.idNumber}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Physical Address *
                      </label>
                      <Input
                        value={formData.physicalAddress}
                        onChange={(e) => handleInputChange('physicalAddress', e.target.value)}
                        placeholder="Enter your physical address"
                        className={`w-full ${errors.physicalAddress ? 'border-red-500' : ''}`}
                      />
                      {errors.physicalAddress && (
                        <p className="text-red-500 text-sm mt-1">{errors.physicalAddress}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Postal Address
                      </label>
                      <Input
                        value={formData.postalAddress}
                        onChange={(e) => handleInputChange('postalAddress', e.target.value)}
                        placeholder="P.O. Box 12345, Nairobi"
                        className="w-full"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          County *
                        </label>
                        <select
                          value={formData.county}
                          onChange={(e) => handleInputChange('county', e.target.value)}
                          className={`w-full px-3 py-2 border border-gray-300 rounded-md ${errors.county ? 'border-red-500' : ''}`}
                        >
                          <option value="">Select County</option>
                          <option value="nairobi">Nairobi</option>
                          <option value="mombasa">Mombasa</option>
                          <option value="kisumu">Kisumu</option>
                          <option value="nakuru">Nakuru</option>
                          <option value="eldoret">Eldoret</option>
                          <option value="kisii">Kisii</option>
                          <option value="kakamega">Kakamega</option>
                          <option value="meru">Meru</option>
                          <option value="nyeri">Nyeri</option>
                          <option value="thika">Thika</option>
                          <option value="kitui">Kitui</option>
                          <option value="garissa">Garissa</option>
                          <option value="wajir">Wajir</option>
                          <option value="mandera">Mandera</option>
                          <option value="marsabit">Marsabit</option>
                          <option value="isiolo">Isiolo</option>
                          <option value="samburu">Samburu</option>
                          <option value="turkana">Turkana</option>
                          <option value="westpokot">West Pokot</option>
                          <option value="samburu">Samburu</option>
                          <option value="transnzoia">Trans Nzoia</option>
                          <option value="uasin-gishu">Uasin Gishu</option>
                          <option value="elgeyo-marakwet">Elgeyo Marakwet</option>
                          <option value="nandi">Nandi</option>
                          <option value="baringo">Baringo</option>
                          <option value="laikipia">Laikipia</option>
                          <option value="nyandarua">Nyandarua</option>
                          <option value="kirinyaga">Kirinyaga</option>
                          <option value="muranga">Murang'a</option>
                          <option value="kiambu">Kiambu</option>
                          <option value="taveta">Taveta</option>
                          <option value="kwale">Kwale</option>
                          <option value="kilifi">Kilifi</option>
                          <option value="tana-river">Tana River</option>
                          <option value="lamu">Lamu</option>
                          <option value="taita-taveta">Taita Taveta</option>
                          <option value="homa-bay">Homa Bay</option>
                          <option value="migori">Migori</option>
                          <option value="kisumu">Kisumu</option>
                          <option value="siaya">Siaya</option>
                          <option value="busia">Busia</option>
                          <option value="bungoma">Bungoma</option>
                          <option value="kakamega">Kakamega</option>
                          <option value="vihiga">Vihiga</option>
                        </select>
                        {errors.county && (
                          <p className="text-red-500 text-sm mt-1">{errors.county}</p>
                        )}
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Constituency
                        </label>
                        <Input
                          value={formData.constituency}
                          onChange={(e) => handleInputChange('constituency', e.target.value)}
                          placeholder="Enter constituency"
                          className="w-full"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Ward
                        </label>
                        <Input
                          value={formData.ward}
                          onChange={(e) => handleInputChange('ward', e.target.value)}
                          placeholder="Enter ward"
                          className="w-full"
                        />
                      </div>
                    </div>
                  </div>
                  {/* Tenant to Agent Transition */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      <User className="h-5 w-5 mr-2 inline text-blue-600" />
                      Current Status & Experience
                    </h3>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Current Role *
                      </label>
                      <select
                        value={formData.currentRole}
                        onChange={(e) => handleInputChange('currentRole', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      >
                        <option value="tenant">Current Tenant</option>
                        <option value="landlord">Landlord/Property Owner</option>
                        <option value="other">Other Professional</option>
                      </select>
                    </div>

                    <div>
                      <label className="flex items-start space-x-3">
                        <input
                          type="checkbox"
                          checked={formData.isExistingTenant}
                          onChange={(e) => handleInputChange('isExistingTenant', e.target.checked.toString())}
                          className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <span className="text-sm text-gray-700">
                          I am currently or have been a tenant in the Kenyan rental market
                        </span>
                      </label>
                    </div>

                    {formData.isExistingTenant && (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Tenant Experience *
                          </label>
                          <Textarea
                            value={formData.tenantHistory}
                            onChange={(e) => handleInputChange('tenantHistory', e.target.value)}
                            placeholder="Describe your experience as a tenant - properties rented, locations, duration, challenges faced..."
                            rows={4}
                            className={`w-full ${errors.tenantHistory ? 'border-red-500' : ''}`}
                          />
                          {errors.tenantHistory && (
                            <p className="text-red-500 text-sm mt-1">{errors.tenantHistory}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Rental Market Experience *
                          </label>
                          <Textarea
                            value={formData.rentalExperience}
                            onChange={(e) => handleInputChange('rentalExperience', e.target.value)}
                            placeholder="Describe your knowledge of the rental market - pricing, locations, tenant rights, property management..."
                            rows={4}
                            className={`w-full ${errors.rentalExperience ? 'border-red-500' : ''}`}
                          />
                          {errors.rentalExperience && (
                            <p className="text-red-500 text-sm mt-1">{errors.rentalExperience}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Property Management Experience *
                          </label>
                          <Textarea
                            value={formData.propertiesManaged}
                            onChange={(e) => handleInputChange('propertiesManaged', e.target.value)}
                            placeholder="Describe any properties you have helped manage, find tenants for, or assisted with..."
                            rows={4}
                            className={`w-full ${errors.propertiesManaged ? 'border-red-500' : ''}`}
                          />
                          {errors.propertiesManaged && (
                            <p className="text-red-500 text-sm mt-1">{errors.propertiesManaged}</p>
                          )}
                        </div>
                      </>
                    )}
                  </div>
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
                  </div>

                  {/* Business & Legal Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Business & Legal Information</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Business Type *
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
                          <option value="planning">Planning to Register</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Years in Business/Experience *
                        </label>
                        <select
                          value={formData.yearsInBusiness}
                          onChange={(e) => handleInputChange('yearsInBusiness', e.target.value)}
                          className={`w-full px-3 py-2 border border-gray-300 rounded-md ${errors.yearsInBusiness ? 'border-red-500' : ''}`}
                        >
                          <option value="">Select years</option>
                          <option value="0">Less than 1 year</option>
                          <option value="1">1 year</option>
                          <option value="2">2 years</option>
                          <option value="3">3 years</option>
                          <option value="4">4 years</option>
                          <option value="5">5 years</option>
                          <option value="6">6+ years</option>
                        </select>
                        {errors.yearsInBusiness && (
                          <p className="text-red-500 text-sm mt-1">{errors.yearsInBusiness}</p>
                        )}
                      </div>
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

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Business License Number *
                      </label>
                      <Input
                        value={formData.businessLicense}
                        onChange={(e) => handleInputChange('businessLicense', e.target.value)}
                        placeholder="Enter business license number"
                        className={`w-full ${errors.businessLicense ? 'border-red-500' : ''}`}
                      />
                      {errors.businessLicense && (
                        <p className="text-red-500 text-sm mt-1">{errors.businessLicense}</p>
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
                        Estate Agent License Number *
                      </label>
                      <Input
                        value={formData.estateAgentLicense}
                        onChange={(e) => handleInputChange('estateAgentLicense', e.target.value)}
                        placeholder="Enter estate agent license number"
                        className={`w-full ${errors.estateAgentLicense ? 'border-red-500' : ''}`}
                      />
                      {errors.estateAgentLicense && (
                        <p className="text-red-500 text-sm mt-1">{errors.estateAgentLicense}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        NEMA License Number (if applicable)
                      </label>
                      <Input
                        value={formData.nemaLicense}
                        onChange={(e) => handleInputChange('nemaLicense', e.target.value)}
                        placeholder="Enter NEMA license number"
                        className="w-full"
                      />
                    </div>
                  </div>

                  {/* Professional Credentials & Licensing */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      <CheckCircle className="h-5 w-5 mr-2 inline text-blue-600" />
                      Professional Credentials & Licensing
                    </h3>
                    
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-sm text-blue-800">
                        <strong>Important:</strong> These credentials are essential for verifying your legitimacy as a certified estate agent in Kenya. All information will be verified with the relevant authorities.
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          License Number *
                        </label>
                        <Input
                          value={formData.licenseNumber}
                          onChange={(e) => handleInputChange('licenseNumber', e.target.value)}
                          placeholder="Enter your EARB license number"
                          className={`w-full ${errors.licenseNumber ? 'border-red-500' : ''}`}
                        />
                        {errors.licenseNumber && (
                          <p className="text-red-500 text-sm mt-1">{errors.licenseNumber}</p>
                        )}
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Certifying Body *
                        </label>
                        <select
                          value={formData.certifyingBody}
                          onChange={(e) => handleInputChange('certifyingBody', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        >
                          <option value="EARB">Estate Agents Registration Board</option>
                          <option value="other">Other Regulatory Body</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          License Issue Date *
                        </label>
                        <Input
                          type="date"
                          value={formData.licenseIssueDate}
                          onChange={(e) => handleInputChange('licenseIssueDate', e.target.value)}
                          className={`w-full ${errors.licenseIssueDate ? 'border-red-500' : ''}`}
                        />
                        {errors.licenseIssueDate && (
                          <p className="text-red-500 text-sm mt-1">{errors.licenseIssueDate}</p>
                        )}
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          License Expiry Date *
                        </label>
                        <Input
                          type="date"
                          value={formData.licenseExpiryDate}
                          onChange={(e) => handleInputChange('licenseExpiryDate', e.target.value)}
                          className={`w-full ${errors.licenseExpiryDate ? 'border-red-500' : ''}`}
                        />
                        {errors.licenseExpiryDate && (
                          <p className="text-red-500 text-sm mt-1">{errors.licenseExpiryDate}</p>
                        )}
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Fidelity Fund Certificate (FFC) Number *
                      </label>
                      <Input
                        value={formData.fidelityFundCertificate}
                        onChange={(e) => handleInputChange('fidelityFundCertificate', e.target.value)}
                        placeholder="Enter FFC certificate number"
                        className={`w-full ${errors.fidelityFundCertificate ? 'border-red-500' : ''}`}
                      />
                      {errors.fidelityFundCertificate && (
                        <p className="text-red-500 text-sm mt-1">{errors.fidelityFundCertificate}</p>
                      )}
                      <p className="text-xs text-gray-500 mt-1">
                        The FFC protects clients against financial loss due to agent misconduct
                      </p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Errors & Omissions (E&O) Insurance Details *
                      </label>
                      <Input
                        value={formData.errorsAndOmissionsInsurance}
                        onChange={(e) => handleInputChange('errorsAndOmissionsInsurance', e.target.value)}
                        placeholder="Policy number and insurance provider"
                        className={`w-full ${errors.errorsAndOmissionsInsurance ? 'border-red-500' : ''}`}
                      />
                      {errors.errorsAndOmissionsInsurance && (
                        <p className="text-red-500 text-sm mt-1">{errors.errorsAndOmissionsInsurance}</p>
                      )}
                      <p className="text-xs text-gray-500 mt-1">
                        E&O insurance protects both clients and agents in case of professional mistakes
                      </p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Background Check Clearance Details *
                      </label>
                      <Input
                        value={formData.backgroundCheckClearance}
                        onChange={(e) => handleInputChange('backgroundCheckClearance', e.target.value)}
                        placeholder="Clearance certificate number and issuing authority"
                        className={`w-full ${errors.backgroundCheckClearance ? 'border-red-500' : ''}`}
                      />
                      {errors.backgroundCheckClearance && (
                        <p className="text-red-500 text-sm mt-1">{errors.backgroundCheckClearance}</p>
                      )}
                      <p className="text-xs text-gray-500 mt-1">
                        Annual background screening from an approved third-party provider
                      </p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Company Affiliation (if applicable)
                      </label>
                      <Input
                        value={formData.companyAffiliation}
                        onChange={(e) => handleInputChange('companyAffiliation', e.target.value)}
                        placeholder="Brokerage or agency name and registration number"
                        className="w-full"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Certificate of Incorporation (for companies)
                      </label>
                      <Input
                        value={formData.certificateOfIncorporation}
                        onChange={(e) => handleInputChange('certificateOfIncorporation', e.target.value)}
                        placeholder="Company registration number"
                        className="w-full"
                      />
                    </div>
                  </div>
                  {/* Professional Bio & Documents */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      <FileText className="h-5 w-5 mr-2 inline text-purple-600" />
                      Professional Bio & Documents
                    </h3>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Professional Bio * (100-2000 characters)
                      </label>
                      <Textarea
                        value={formData.professionalBio}
                        onChange={(e) => handleInputChange('professionalBio', e.target.value)}
                        placeholder="Provide a comprehensive professional biography including your education, certifications, years of experience, areas of specialization, notable achievements, and professional philosophy..."
                        rows={8}
                        className={`w-full ${errors.professionalBio ? 'border-red-500' : ''}`}
                      />
                      {errors.professionalBio && (
                        <p className="text-red-500 text-sm mt-1">{errors.professionalBio}</p>
                      )}
                      <p className="text-sm text-gray-600 mt-1">
                        {formData.professionalBio.length}/2000 characters
                      </p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        CV/Resume Document
                      </label>
                      <Input
                        value={formData.cvDocument}
                        onChange={(e) => handleInputChange('cvDocument', e.target.value)}
                        placeholder="Link to your professional CV or resume (optional)"
                        className="w-full"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Provide a link to your Google Drive, Dropbox, or professional portfolio
                      </p>
                    </div>
                  </div>

                  {/* Compliance Declarations */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      <CheckCircle className="h-5 w-5 mr-2 inline text-green-600" />
                      Legal Compliance & Declarations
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
                          I agree to the KenyaRentals <a href="/terms" className="text-blue-600 hover:underline">Terms and Conditions</a> and understand that providing false information is a criminal offense under Kenyan law.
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
                          checked={formData.agreeToCompliance}
                          onChange={(e) => handleInputChange('agreeToCompliance', e.target.checked.toString())}
                          className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <span className="text-sm text-gray-700">
                          I confirm that I will comply with all applicable Kenyan laws including the Estate Agents Act, Cap 533, the Anti-Money Laundering Act, 2009, and all regulations from the Estate Agents Registration Board.
                        </span>
                      </label>
                      {errors.agreeToCompliance && (
                        <p className="text-red-500 text-sm mt-1">{errors.agreeToCompliance}</p>
                      )}
                      
                      <label className="flex items-start space-x-3">
                        <input
                          type="checkbox"
                          checked={formData.declareNoCriminalRecord}
                          onChange={(e) => handleInputChange('declareNoCriminalRecord', e.target.checked.toString())}
                          className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <span className="text-sm text-gray-700">
                          I declare that I have no criminal convictions, especially those related to fraud, theft, or financial misconduct, under the Laws of Kenya.
                        </span>
                      </label>
                      {errors.declareNoCriminalRecord && (
                        <p className="text-red-500 text-sm mt-1">{errors.declareNoCriminalRecord}</p>
                      )}
                      
                      <label className="flex items-start space-x-3">
                        <input
                          type="checkbox"
                          checked={formData.declareTaxCompliant}
                          onChange={(e) => handleInputChange('declareTaxCompliant', e.target.checked.toString())}
                          className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <span className="text-sm text-gray-700">
                          I declare that I am tax compliant with the Kenya Revenue Authority (KRA) and have filed all required tax returns.
                        </span>
                      </label>
                      {errors.declareTaxCompliant && (
                        <p className="text-red-500 text-sm mt-1">{errors.declareTaxCompliant}</p>
                      )}
                    </div>
                    
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <p className="text-sm text-yellow-800">
                        <strong>Important:</strong> By submitting this application, you certify that all information provided is true and accurate. False statements may result in immediate termination of your agent status and potential legal action under Kenyan law.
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
                  Kenyan Legal Requirements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <h4 className="font-semibold text-red-900 mb-2">Professional Verification Requirements</h4>
                  <ul className="list-disc list-inside space-y-2 text-sm text-red-800">
                    <li>Estate Agents Registration Board (EARB) License</li>
                    <li>Fidelity Fund Certificate (FFC) - Mandatory client protection</li>
                    <li>Errors & Omissions (E&O) Insurance</li>
                    <li>Annual Background Check Clearance</li>
                    <li>Valid KRA PIN and Tax Compliance</li>
                    <li>Business Registration Certificate</li>
                    <li>Physical address verification</li>
                    <li>Professional bio and credentials</li>
                  </ul>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-900 mb-2">Verification Process</h4>
                  <ul className="list-disc list-inside space-y-2 text-sm text-blue-800">
                    <li>EARB License verification against official database</li>
                    <li>Fidelity Fund Certificate validation</li>
                    <li>E&O Insurance policy verification</li>
                    <li>Background check certificate authentication</li>
                    <li>Business registration cross-reference</li>
                    <li>Professional reference checks</li>
                    <li>Identity verification with government databases</li>
                    <li>Compliance audit with regulatory bodies</li>
                  </ul>
                </div>

                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <h4 className="font-semibold text-purple-900 mb-2">Tenant to Agent Pathway</h4>
                  <ul className="list-disc list-inside space-y-2 text-sm text-purple-800">
                    <li>Leverage your tenant experience for better client understanding</li>
                    <li>Insider knowledge of tenant needs and pain points</li>
                    <li>Faster trust building with prospective tenants</li>
                    <li>Real experience in rental negotiations</li>
                    <li>Understanding of property management challenges</li>
                    <li>Reduced learning curve for market dynamics</li>
                  </ul>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-semibold text-green-900 mb-2">Benefits of Compliance</h4>
                  <ul className="list-disc list-inside space-y-2 text-sm text-green-800">
                    <li>Legal protection and credibility</li>
                    <li>Access to premium features</li>
                    <li>Higher trust scores from clients</li>
                    <li>Priority in property listings</li>
                    <li>Professional verification badge</li>
                  </ul>
                </div>

                <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Application Process</h4>
                  <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
                    <li>Complete all required fields accurately</li>
                    <li>Share your tenant experience (if applicable)</li>
                    <li>Submit legal compliance declarations</li>
                    <li>Our team verifies all documents (2-3 business days)</li>
                    <li>Estate Agents Registration Board validation</li>
                    <li>Receive approval and agent credentials</li>
                    <li>Start listing properties legally</li>
                  </ol>
                </div>

                <div className="bg-gray-100 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Need Help?</h4>
                  <p className="text-sm text-gray-700 mb-3">
                    Contact our support team for assistance with the application process or legal requirements.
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
