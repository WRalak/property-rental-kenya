import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

// M-Pesa Daraja API configuration
const MPESA_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://api.safaricom.co.ke' 
  : 'https://sandbox.safaricom.co.ke'

const MPESA_CONSUMER_KEY = process.env.MPESA_CONSUMER_KEY!
const MPESA_CONSUMER_SECRET = process.env.MPESA_CONSUMER_SECRET!
const MPESA_PASSKEY = process.env.MPESA_PASSKEY!
const MPESA_SHORTCODE = process.env.MPESA_SHORTCODE!

async function getMpesaAccessToken() {
  const auth = Buffer.from(`${MPESA_CONSUMER_KEY}:${MPESA_CONSUMER_SECRET}`).toString('base64')
  
  const response = await fetch(`${MPESA_BASE_URL}/oauth/v1/generate?grant_type=client_credentials`, {
    method: 'GET',
    headers: {
      'Authorization': `Basic ${auth}`
    }
  })

  const data = await response.json()
  return data.access_token
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { amount, phoneNumber, type, propertyId } = await request.json()

    if (!amount || !phoneNumber || !type) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Get M-Pesa access token
    const accessToken = await getMpesaAccessToken()

    // Generate timestamp and password
    const timestamp = new Date().toISOString().replace(/[-:T.]/g, '').slice(0, 14)
    const password = Buffer.from(`${MPESA_SHORTCODE}${MPESA_PASSKEY}${timestamp}`).toString('base64')

    // Create payment record
    const payment = await prisma.payment.create({
      data: {
        amount,
        type: type as any,
        method: 'MPESA',
        phoneNumber,
        userId: session.user.id,
        ...(propertyId && { propertyId })
      }
    })

    // Initiate STK Push
    const callbackUrl = `${process.env.APP_URL}/api/mpesa/callback`
    
    const stkResponse = await fetch(`${MPESA_BASE_URL}/mpesa/stkpush/v1/processrequest`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        BusinessShortCode: MPESA_SHORTCODE,
        Password: password,
        Timestamp: timestamp,
        TransactionType: 'CustomerPayBillOnline',
        Amount: amount,
        PartyA: phoneNumber.replace(/\D/g, ''), // Remove non-digits
        PartyB: MPESA_SHORTCODE,
        PhoneNumber: phoneNumber.replace(/\D/g, ''),
        CallBackURL: callbackUrl,
        AccountReference: payment.id,
        TransactionDesc: `${type} - Property Rental Kenya`
      })
    })

    const stkData = await stkResponse.json()

    if (stkResponse.ok) {
      // Update payment with M-Pesa transaction details
      await prisma.payment.update({
        where: { id: payment.id },
        data: {
          transactionId: stkData.CheckoutRequestID
        }
      })

      return NextResponse.json({
        success: true,
        paymentId: payment.id,
        checkoutRequestID: stkData.CheckoutRequestID,
        merchantRequestID: stkData.MerchantRequestID
      })
    } else {
      // Mark payment as failed
      await prisma.payment.update({
        where: { id: payment.id },
        data: { status: 'FAILED' }
      })

      return NextResponse.json(
        { error: stkData.errorMessage || 'Failed to initiate payment' },
        { status: 400 }
      )
    }

  } catch (error) {
    console.error('Error initiating M-Pesa payment:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { paymentId, status, mpesaReceipt } = await request.json()

    if (!paymentId || !status) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const payment = await prisma.payment.update({
      where: { id: paymentId },
      data: {
        status: status as any,
        ...(mpesaReceipt && { mpesaReceipt })
      }
    })

    // If payment is completed, update user subscription or property status
    if (status === 'COMPLETED') {
      if (payment.type === 'SUBSCRIPTION') {
        // Extend agent subscription
        const subscriptionEnd = new Date()
        subscriptionEnd.setMonth(subscriptionEnd.getMonth() + 1) // 1 month subscription

        await prisma.user.update({
          where: { id: payment.userId },
          data: { subscriptionEnd }
        })
      }
    }

    return NextResponse.json({ payment })

  } catch (error) {
    console.error('Error updating payment status:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
