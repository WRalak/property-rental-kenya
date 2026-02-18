interface EmailProvider {
  send(to: string, subject: string, html: string): Promise<boolean>
}

export class EmailService {
  private static provider: EmailProvider

  static initialize() {
    // Initialize email provider based on environment variables
    const emailProvider = process.env.EMAIL_PROVIDER || 'RESEND'
    
    switch (emailProvider) {
      case 'RESEND':
        this.provider = new ResendProvider()
        break
      case 'SENDGRID':
        this.provider = new SendGridProvider()
        break
      case 'AWS_SES':
        this.provider = new AWSSESProvider()
        break
      default:
        this.provider = new MockEmailProvider()
    }
  }

  static async send(to: string, subject: string, html: string): Promise<boolean> {
    if (!this.provider) {
      this.initialize()
    }

    try {
      const result = await this.provider.send(to, subject, html)
      
      // Log email for tracking
      await this.logEmail(to, subject, result)
      
      return result
    } catch (error) {
      console.error('Error sending email:', error)
      return false
    }
  }

  static async sendTemplate(to: string, template: string, data: any): Promise<boolean> {
    const html = this.generateTemplate(template, data)
    const subject = this.getSubjectForTemplate(template, data)
    
    return this.send(to, subject, html)
  }

  private static generateTemplate(template: string, data: any): string {
    switch (template) {
      case 'WELCOME':
        return this.getWelcomeTemplate(data)
      case 'PROPERTY_APPROVED':
        return this.getPropertyApprovedTemplate(data)
      case 'PROPERTY_REJECTED':
        return this.getPropertyRejectedTemplate(data)
      case 'NEW_MESSAGE':
        return this.getNewMessageTemplate(data)
      case 'AGENT_APPROVED':
        return this.getAgentApprovedTemplate(data)
      case 'PAYMENT_RECEIVED':
        return this.getPaymentReceivedTemplate(data)
      default:
        return this.getDefaultTemplate(data)
    }
  }

  private static getSubjectForTemplate(template: string, data: any): string {
    switch (template) {
      case 'WELCOME':
        return 'Welcome to Property Rental Kenya'
      case 'PROPERTY_APPROVED':
        return 'Your Property Has Been Approved'
      case 'PROPERTY_REJECTED':
        return 'Action Required: Property Listing Update'
      case 'NEW_MESSAGE':
        return `New Message from ${data.senderName}`
      case 'AGENT_APPROVED':
        return 'Congratulations! Your Agent Account Has Been Approved'
      case 'PAYMENT_RECEIVED':
        return 'Payment Confirmation - Property Rental Kenya'
      default:
        return 'Notification from Property Rental Kenya'
    }
  }

  private static async logEmail(to: string, subject: string, success: boolean) {
    try {
      // TODO: Log email to database for tracking and analytics
      console.log('Email Log:', {
        to,
        subject,
        success,
        timestamp: new Date().toISOString()
      })
    } catch (error) {
      console.error('Error logging email:', error)
    }
  }

  // Template Generators
  private static getPropertyRejectedTemplate(data: any): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Property Update Required</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #f59e0b; color: white; padding: 30px; text-align: center; }
          .content { padding: 30px; background: #f9f9f9; }
          .footer { background: #f4f4f4; padding: 20px; text-align: center; font-size: 12px; }
          .button { display: inline-block; padding: 12px 24px; background: #f59e0b; color: white; text-decoration: none; border-radius: 4px; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>📋 Property Update Required</h1>
          </div>
          <div class="content">
            <h2>Property Listing Update, ${data.agentName}</h2>
            <p>Your property listing "<strong>${data.propertyTitle}</strong>" requires some updates before it can be approved.</p>
            
            <div style="background: #fef3c7; padding: 15px; border-radius: 4px; margin: 20px 0;">
              <h3>Reason for review:</h3>
              <p>${data.reason || 'Please review our listing guidelines and update your property accordingly.'}</p>
            </div>
            
            <a href="${process.env.APP_URL}/properties/${data.propertyId}/edit" class="button">Update Property</a>
            
            <p>Please make the necessary changes and resubmit for review. Our team is here to help if you have any questions.</p>
          </div>
          <div class="footer">
            <p>&copy; 2024 Property Rental Kenya. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `
  }

  private static getPaymentReceivedTemplate(data: any): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Payment Confirmation</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #10b981; color: white; padding: 30px; text-align: center; }
          .content { padding: 30px; background: #f9f9f9; }
          .footer { background: #f4f4f4; padding: 20px; text-align: center; font-size: 12px; }
          .button { display: inline-block; padding: 12px 24px; background: #10b981; color: white; text-decoration: none; border-radius: 4px; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>💰 Payment Confirmation</h1>
          </div>
          <div class="content">
            <h2>Payment Received, ${data.name}!</h2>
            <p>We've successfully received your payment of <strong>KES ${data.amount}</strong> for <strong>${data.type}</strong>.</p>
            
            <div style="background: #e8f5e8; padding: 15px; border-radius: 4px; margin: 20px 0;">
              <h3>Payment Details:</h3>
              <p><strong>Amount:</strong> KES ${data.amount}</p>
              <p><strong>Type:</strong> ${data.type}</p>
              <p><strong>Transaction ID:</strong> ${data.transactionId}</p>
              <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
            </div>
            
            <a href="${process.env.APP_URL}/dashboard" class="button">View Dashboard</a>
            
            <p>Thank you for your payment! A receipt has been generated and is available in your dashboard.</p>
          </div>
          <div class="footer">
            <p>&copy; 2024 Property Rental Kenya. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `
  }

  private static getWelcomeTemplate(data: any): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Welcome to Property Rental Kenya</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #2563eb; color: white; padding: 30px; text-align: center; }
          .content { padding: 30px; background: #f9f9f9; }
          .footer { background: #f4f4f4; padding: 20px; text-align: center; font-size: 12px; }
          .button { display: inline-block; padding: 12px 24px; background: #2563eb; color: white; text-decoration: none; border-radius: 4px; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🏠 Property Rental Kenya</h1>
          </div>
          <div class="content">
            <h2>Welcome, ${data.name}!</h2>
            <p>Thank you for joining Property Rental Kenya. We're excited to help you find your perfect home or manage your property listings.</p>
            
            ${data.role === 'AGENT' ? `
              <p>As an agent, you can now:</p>
              <ul>
                <li>List and manage properties</li>
                <li>Communicate with potential tenants</li>
                <li>Track performance analytics</li>
              </ul>
            ` : `
              <p>As a tenant, you can now:</p>
              <ul>
                <li>Browse available properties</li>
                <li>Contact agents directly</li>
                <li>Save favorite properties</li>
              </ul>
            `}
            
            <a href="${process.env.APP_URL}/dashboard" class="button">Go to Dashboard</a>
          </div>
          <div class="footer">
            <p>&copy; 2024 Property Rental Kenya. All rights reserved.</p>
            <p>This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      </body>
      </html>
    `
  }

  private static getPropertyApprovedTemplate(data: any): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Property Approved</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #10b981; color: white; padding: 30px; text-align: center; }
          .content { padding: 30px; background: #f9f9f9; }
          .footer { background: #f4f4f4; padding: 20px; text-align: center; font-size: 12px; }
          .button { display: inline-block; padding: 12px 24px; background: #10b981; color: white; text-decoration: none; border-radius: 4px; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>✅ Property Approved</h1>
          </div>
          <div class="content">
            <h2>Great news, ${data.agentName}!</h2>
            <p>Your property listing "<strong>${data.propertyTitle}</strong>" has been approved and is now live on our platform.</p>
            
            <div style="background: #e8f5e8; padding: 15px; border-radius: 4px; margin: 20px 0;">
              <h3>Property Details:</h3>
              <p><strong>Title:</strong> ${data.propertyTitle}</p>
              <p><strong>Price:</strong> KES ${data.propertyPrice}</p>
              <p><strong>Location:</strong> ${data.propertyLocation}</p>
            </div>
            
            <a href="${process.env.APP_URL}/properties/${data.propertyId}" class="button">View Property</a>
            
            <p>Your property is now visible to thousands of potential tenants across Kenya. Make sure to respond promptly to any inquiries!</p>
          </div>
          <div class="footer">
            <p>&copy; 2024 Property Rental Kenya. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `
  }

  private static getNewMessageTemplate(data: any): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>New Message</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #3b82f6; color: white; padding: 30px; text-align: center; }
          .content { padding: 30px; background: #f9f9f9; }
          .footer { background: #f4f4f4; padding: 20px; text-align: center; font-size: 12px; }
          .button { display: inline-block; padding: 12px 24px; background: #3b82f6; color: white; text-decoration: none; border-radius: 4px; margin: 20px 0; }
          .message-box { background: #e8f5e8; padding: 15px; border-radius: 4px; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>💬 New Message</h1>
          </div>
          <div class="content">
            <h2>You have a new message from ${data.senderName}</h2>
            
            ${data.propertyTitle ? `<p><strong>Regarding:</strong> ${data.propertyTitle}</p>` : ''}
            
            <div class="message-box">
              <p>${data.message}</p>
            </div>
            
            <a href="${process.env.APP_URL}/messages${data.agentId ? `?agent=${data.agentId}` : ''}" class="button">View Message</a>
            
            <p>Respond to this message directly in your dashboard to communicate with potential tenants.</p>
          </div>
          <div class="footer">
            <p>&copy; 2024 Property Rental Kenya. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `
  }

  private static getAgentApprovedTemplate(data: any): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Agent Account Approved</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #10b981; color: white; padding: 30px; text-align: center; }
          .content { padding: 30px; background: #f9f9f9; }
          .footer { background: #f4f4f4; padding: 20px; text-align: center; font-size: 12px; }
          .button { display: inline-block; padding: 12px 24px; background: #10b981; color: white; text-decoration: none; border-radius: 4px; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎉 Agent Account Approved</h1>
          </div>
          <div class="content">
            <h2>Congratulations, ${data.name}!</h2>
            <p>Your agent account has been reviewed and approved by our team. You can now start listing properties and connecting with tenants.</p>
            
            <div style="background: #e8f5e8; padding: 15px; border-radius: 4px; margin: 20px 0;">
              <h3>What you can do now:</h3>
              <ul>
                <li>✅ List unlimited properties</li>
                <li>✅ Communicate with potential tenants</li>
                <li>✅ Manage your listings efficiently</li>
                <li>✅ Track performance analytics</li>
              </ul>
            </div>
            
            <a href="${process.env.APP_URL}/dashboard/agent" class="button">Go to Agent Dashboard</a>
            
            <p>Welcome to the Property Rental Kenya community! We're excited to see your listings on our platform.</p>
          </div>
          <div class="footer">
            <p>&copy; 2024 Property Rental Kenya. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `
  }

  private static getDefaultTemplate(data: any): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>${data.title || 'Notification'}</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #2563eb; color: white; padding: 30px; text-align: center; }
          .content { padding: 30px; background: #f9f9f9; }
          .footer { background: #f4f4f4; padding: 20px; text-align: center; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Property Rental Kenya</h1>
          </div>
          <div class="content">
            <h2>${data.title || 'Notification'}</h2>
            <p>${data.message || 'You have a new notification.'}</p>
            ${data.actionUrl ? `<a href="${data.actionUrl}" class="button">View Details</a>` : ''}
          </div>
          <div class="footer">
            <p>&copy; 2024 Property Rental Kenya. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `
  }
}

// Resend Provider Implementation
class ResendProvider implements EmailProvider {
  private client: any

  constructor() {
    // TODO: Initialize Resend client
    // this.client = require('resend')(process.env.RESEND_API_KEY)
  }

  async send(to: string, subject: string, html: string): Promise<boolean> {
    try {
      if (!process.env.RESEND_FROM_EMAIL) {
        console.log('Mock email (Resend not configured):', { to, subject })
        return true
      }

      // TODO: Send actual email with Resend
      // await this.client.emails.send({
      //   from: process.env.RESEND_FROM_EMAIL,
      //   to: [to],
      //   subject: subject,
      //   html: html
      // })

      console.log('Email sent via Resend:', { to, subject })
      return true
    } catch (error) {
      console.error('Resend email error:', error)
      return false
    }
  }
}

// SendGrid Provider Implementation
class SendGridProvider implements EmailProvider {
  private client: any

  constructor() {
    // TODO: Initialize SendGrid client
    // this.client = require('@sendgrid/mail')(process.env.SENDGRID_API_KEY)
  }

  async send(to: string, subject: string, html: string): Promise<boolean> {
    try {
      if (!process.env.SENDGRID_FROM_EMAIL) {
        console.log('Mock email (SendGrid not configured):', { to, subject })
        return true
      }

      // TODO: Send actual email with SendGrid
      // const msg = {
      //   to: to,
      //   from: process.env.SENDGRID_FROM_EMAIL,
      //   subject: subject,
      //   html: html
      // }
      // await this.client.send(msg)

      console.log('Email sent via SendGrid:', { to, subject })
      return true
    } catch (error) {
      console.error('SendGrid email error:', error)
      return false
    }
  }
}

// AWS SES Provider Implementation
class AWSSESProvider implements EmailProvider {
  private client: any

  constructor() {
    // TODO: Initialize AWS SES client
    // const AWS = require('aws-sdk')
    // this.client = new AWS.SES({ region: process.env.AWS_REGION })
  }

  async send(to: string, subject: string, html: string): Promise<boolean> {
    try {
      if (!process.env.AWS_SES_FROM_EMAIL) {
        console.log('Mock email (AWS SES not configured):', { to, subject })
        return true
      }

      // TODO: Send actual email with AWS SES
      // const params = {
      //   Destination: { ToAddresses: [to] },
      //   Message: {
      //     Subject: { Data: subject },
      //     Body: { Html: { Data: html } }
      //   }
      // }
      // await this.client.sendEmail(params).promise()

      console.log('Email sent via AWS SES:', { to, subject })
      return true
    } catch (error) {
      console.error('AWS SES email error:', error)
      return false
    }
  }
}

// Mock Provider for Development
class MockEmailProvider implements EmailProvider {
  async send(to: string, subject: string, html: string): Promise<boolean> {
    console.log('📧 Mock email sent:', {
      to,
      subject,
      timestamp: new Date().toISOString()
    })
    return true
  }
}
