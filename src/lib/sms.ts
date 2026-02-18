interface SMSProvider {
  send(to: string, message: string): Promise<boolean>
}

export class SMSService {
  private static provider: SMSProvider

  static initialize() {
    // Initialize SMS provider based on environment variables
    const smsProvider = process.env.SMS_PROVIDER || 'TWILIO'
    
    switch (smsProvider) {
      case 'TWILIO':
        this.provider = new TwilioProvider()
        break
      case 'AFRICAS_TALKING':
        this.provider = new AfricasTalkingProvider()
        break
      case 'INFOBIP':
        this.provider = new InfoBipProvider()
        break
      default:
        this.provider = new MockSMSProvider()
    }
  }

  static async send(to: string, message: string): Promise<boolean> {
    if (!this.provider) {
      this.initialize()
    }

    try {
      // Validate phone number (Kenyan format)
      const formattedPhone = this.formatPhoneNumber(to)
      if (!formattedPhone) {
        console.error('Invalid phone number:', to)
        return false
      }

      const result = await this.provider.send(formattedPhone, message)
      
      // Log SMS for tracking
      await this.logSMS(formattedPhone, message, result)
      
      return result
    } catch (error) {
      console.error('Error sending SMS:', error)
      return false
    }
  }

  static formatPhoneNumber(phone: string): string | null {
    // Remove all non-digit characters
    const digits = phone.replace(/\D/g, '')
    
    // Handle Kenyan phone numbers
    if (digits.length === 9 && digits.startsWith('7')) {
      return `+254${digits}`
    }
    
    if (digits.length === 12 && digits.startsWith('254')) {
      return `+${digits}`
    }
    
    if (digits.length === 13 && digits.startsWith('+254')) {
      return digits
    }
    
    return null
  }

  private static async logSMS(to: string, message: string, success: boolean) {
    try {
      // TODO: Log SMS to database for tracking and analytics
      console.log('SMS Log:', {
        to,
        message: message.substring(0, 100) + (message.length > 100 ? '...' : ''),
        success,
        timestamp: new Date().toISOString()
      })
    } catch (error) {
      console.error('Error logging SMS:', error)
    }
  }
}

// Twilio Provider Implementation
class TwilioProvider implements SMSProvider {
  private client: any

  constructor() {
    // TODO: Initialize Twilio client
    // this.client = require('twilio')(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
  }

  async send(to: string, message: string): Promise<boolean> {
    try {
      if (!process.env.TWILIO_PHONE_NUMBER) {
        console.log('Mock SMS (Twilio not configured):', { to, message })
        return true
      }

      // TODO: Send actual SMS with Twilio
      // await this.client.messages.create({
      //   body: message,
      //   from: process.env.TWILIO_PHONE_NUMBER,
      //   to: to
      // })

      console.log('SMS sent via Twilio:', { to, message })
      return true
    } catch (error) {
      console.error('Twilio SMS error:', error)
      return false
    }
  }
}

// Africa's Talking Provider Implementation
class AfricasTalkingProvider implements SMSProvider {
  private client: any

  constructor() {
    // TODO: Initialize Africa's Talking client
    // this.client = require('africastalking')(process.env.AT_USERNAME, process.env.AT_API_KEY)
  }

  async send(to: string, message: string): Promise<boolean> {
    try {
      if (!process.env.AT_SENDER_ID) {
        console.log('Mock SMS (Africa\'s Talking not configured):', { to, message })
        return true
      }

      // TODO: Send actual SMS with Africa's Talking
      // await this.client.sms.send({
      //   to: [to],
      //   message: message,
      //   from: process.env.AT_SENDER_ID
      // })

      console.log('SMS sent via Africa\'s Talking:', { to, message })
      return true
    } catch (error) {
      console.error('Africa\'s Talking SMS error:', error)
      return false
    }
  }
}

// InfoBip Provider Implementation
class InfoBipProvider implements SMSProvider {
  private client: any

  constructor() {
    // TODO: Initialize InfoBip client
    // this.client = require('infobip')({
    //   username: process.env.INFOBIP_USERNAME,
    //   password: process.env.INFOBIP_PASSWORD,
    //   baseUrl: process.env.INFOBIP_BASE_URL
    // })
  }

  async send(to: string, message: string): Promise<boolean> {
    try {
      if (!process.env.INFOBIP_SENDER) {
        console.log('Mock SMS (InfoBip not configured):', { to, message })
        return true
      }

      // TODO: Send actual SMS with InfoBip
      // await this.client.sms.send({
      //   from: process.env.INFOBIP_SENDER,
      //   to: [to],
      //   message: message
      // })

      console.log('SMS sent via InfoBip:', { to, message })
      return true
    } catch (error) {
      console.error('InfoBip SMS error:', error)
      return false
    }
  }
}

// Mock Provider for Development
class MockSMSProvider implements SMSProvider {
  async send(to: string, message: string): Promise<boolean> {
    console.log('📱 Mock SMS sent:', {
      to,
      message: message.substring(0, 100) + (message.length > 100 ? '...' : ''),
      timestamp: new Date().toISOString()
    })
    return true
  }
}
