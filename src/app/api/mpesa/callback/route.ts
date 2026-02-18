import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    console.log('M-Pesa Callback:', body)

    const { Body } = body
    const { stkCallback } = Body

    const { CheckoutRequestID, ResultCode, ResultDesc, CallbackMetadata } = stkCallback

    // Find payment by CheckoutRequestID
    const payment = await prisma.payment.findFirst({
      where: { transactionId: CheckoutRequestID }
    })

    if (!payment) {
      console.error('Payment not found for CheckoutRequestID:', CheckoutRequestID)
      return NextResponse.json({ ResultCode: 1, ResultDesc: 'Payment not found' })
    }

    if (ResultCode === 0) {
      // Payment successful
      const metadata = CallbackMetadata.Item
      const mpesaReceipt = metadata.find((item: any) => item.Name === 'MpesaReceiptNumber')?.Value
      const phoneNumber = metadata.find((item: any) => item.Name === 'PhoneNumber')?.Value

      await prisma.payment.update({
        where: { id: payment.id },
        data: {
          status: 'COMPLETED',
          mpesaReceipt,
          phoneNumber
        }
      })

      // Update user subscription if it's a subscription payment
      if (payment.type === 'SUBSCRIPTION') {
        const subscriptionEnd = new Date()
        subscriptionEnd.setMonth(subscriptionEnd.getMonth() + 1)

        await prisma.user.update({
          where: { id: payment.userId },
          data: { subscriptionEnd }
        })
      }

      console.log('Payment completed successfully:', payment.id)
    } else {
      // Payment failed
      await prisma.payment.update({
        where: { id: payment.id },
        data: {
          status: 'FAILED'
        }
      })

      console.log('Payment failed:', payment.id, ResultDesc)
    }

    return NextResponse.json({ ResultCode: 0, ResultDesc: 'Success' })

  } catch (error) {
    console.error('Error processing M-Pesa callback:', error)
    return NextResponse.json(
      { ResultCode: 1, ResultDesc: 'Internal server error' },
      { status: 500 }
    )
  }
}
