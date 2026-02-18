import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { propertyId, action } = await request.json()

    if (!propertyId || !action) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const property = await prisma.property.findUnique({
      where: { id: propertyId }
    })

    if (!property) {
      return NextResponse.json({ error: 'Property not found' }, { status: 404 })
    }

    let updatedProperty

    switch (action) {
      case 'approve':
        updatedProperty = await prisma.property.update({
          where: { id: propertyId },
          data: { status: 'LIVE' }
        })
        break

      case 'reject':
        updatedProperty = await prisma.property.update({
          where: { id: propertyId },
          data: { status: 'SUSPENDED' }
        })
        break

      case 'feature':
        updatedProperty = await prisma.property.update({
          where: { id: propertyId },
          data: { featured: true }
        })
        break

      case 'unfeature':
        updatedProperty = await prisma.property.update({
          where: { id: propertyId },
          data: { featured: false }
        })
        break

      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
    }

    return NextResponse.json({ property: updatedProperty })

  } catch (error) {
    console.error('Error moderating property:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
