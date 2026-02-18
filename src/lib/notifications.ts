import { prisma } from '@/lib/prisma'

export interface NotificationData {
  userId: string
  type: 'MESSAGE' | 'PROPERTY_APPROVED' | 'PROPERTY_REJECTED' | 'NEW_PROPERTY' | 'PAYMENT_RECEIVED' | 'AGENT_APPROVED' | 'RENTAL_REQUEST'
  title: string
  message: string
  data?: any
  channels?: ('EMAIL' | 'SMS' | 'IN_APP')[]
}

export class NotificationService {
  static async create(data: NotificationData) {
    try {
      // Create notification in database
      const notification = await prisma.notification.create({
        data: {
          userId: data.userId,
          type: data.type,
          title: data.title,
          message: data.message,
          data: data.data || {},
          isRead: false,
          channels: data.channels || ['IN_APP']
        }
      })

      // Send notifications based on channels
      const channels = data.channels || ['IN_APP']
      
      for (const channel of channels) {
        switch (channel) {
          case 'EMAIL':
            await this.sendEmailNotification(notification)
            break
          case 'SMS':
            await this.sendSMSNotification(notification)
            break
          case 'IN_APP':
            // In-app notifications are handled by the database record
            break
        }
      }

      return notification
    } catch (error) {
      console.error('Error creating notification:', error)
      throw error
    }
  }

  static async sendEmailNotification(notification: any) {
    try {
      // Get user details
      const user = await prisma.user.findUnique({
        where: { id: notification.userId },
        select: { email: true, name: true }
      })

      if (!user) return

      // TODO: Integrate with email service (SendGrid, Resend, etc.)
      console.log('Email notification:', {
        to: user.email,
        subject: notification.title,
        message: notification.message
      })

      // Example implementation:
      // await emailService.send({
      //   to: user.email,
      //   subject: notification.title,
      //   html: this.generateEmailTemplate(notification)
      // })

    } catch (error) {
      console.error('Error sending email notification:', error)
    }
  }

  static async sendSMSNotification(notification: any) {
    try {
      // Get user details
      const user = await prisma.user.findUnique({
        where: { id: notification.userId },
        select: { phone: true, name: true }
      })

      if (!user || !user.phone) return

      // TODO: Integrate with SMS service (Twilio, Africa's Talking, etc.)
      console.log('SMS notification:', {
        to: user.phone,
        message: notification.message
      })

      // Example implementation with Twilio:
      // await twilioClient.messages.create({
      //   body: notification.message,
      //   from: process.env.TWILIO_PHONE_NUMBER,
      //   to: user.phone
      // })

    } catch (error) {
      console.error('Error sending SMS notification:', error)
    }
  }

  static generateEmailTemplate(notification: any) {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>${notification.title}</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #2563eb; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background: #f9f9f9; }
          .footer { background: #f4f4f4; padding: 20px; text-align: center; font-size: 12px; }
          .button { display: inline-block; padding: 12px 24px; background: #2563eb; color: white; text-decoration: none; border-radius: 4px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Property Rental Kenya</h1>
          </div>
          <div class="content">
            <h2>${notification.title}</h2>
            <p>${notification.message}</p>
            ${notification.data?.actionUrl ? `<a href="${notification.data.actionUrl}" class="button">View Details</a>` : ''}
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

  static async markAsRead(notificationId: string) {
    try {
      await prisma.notification.update({
        where: { id: notificationId },
        data: { isRead: true, readAt: new Date() }
      })
    } catch (error) {
      console.error('Error marking notification as read:', error)
    }
  }

  static async getUserNotifications(userId: string, unreadOnly = false) {
    try {
      const where: any = { userId }
      if (unreadOnly) {
        where.isRead = false
      }

      const notifications = await prisma.notification.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        take: 50
      })

      return notifications
    } catch (error) {
      console.error('Error fetching user notifications:', error)
      return []
    }
  }

  static async getUnreadCount(userId: string) {
    try {
      const count = await prisma.notification.count({
        where: {
          userId,
          isRead: false
        }
      })
      return count
    } catch (error) {
      console.error('Error getting unread count:', error)
      return 0
    }
  }
}
