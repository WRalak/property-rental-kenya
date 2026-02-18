import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import cloudinary from '@/lib/cloudinary'

export async function POST(request: NextRequest) {
  try {
    // For now, simplified approach - in production you'd want proper session validation
    const email = request.headers.get('x-user-email')
    
    if (!email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, role: true }
    })

    if (!user || !['AGENT', 'ADMIN'].includes(user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const formData = await request.formData()
    
    // Extract property data
    const title = formData.get('title') as string
    const description = formData.get('description') as string
    const price = parseFloat(formData.get('price') as string)
    const type = formData.get('type') as string
    const bedrooms = parseInt(formData.get('bedrooms') as string)
    const bathrooms = parseInt(formData.get('bathrooms') as string)
    const area = parseFloat(formData.get('area') as string)
    const furnished = formData.get('furnished') === 'true'
    const parking = formData.get('parking') === 'true'
    const address = formData.get('address') as string
    const neighborhood = formData.get('neighborhood') as string
    const city = formData.get('city') as string || 'Nairobi'
    const latitude = parseFloat(formData.get('latitude') as string)
    const longitude = parseFloat(formData.get('longitude') as string)
    const amenities = JSON.parse(formData.get('amenities') as string)

    // Validate required fields
    if (!title || !description || !price || !type || !address) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Create property
    const property = await prisma.property.create({
      data: {
        title,
        description,
        price,
        type: type as any,
        bedrooms,
        bathrooms,
        area,
        furnished,
        parking,
        address,
        neighborhood,
        city,
        latitude,
        longitude,
        agentId: session.user.id,
        status: 'PENDING'
      }
    })

    // Handle image uploads
    const images = formData.getAll('images') as File[]
    const uploadedImages = []

    for (let i = 0; i < images.length; i++) {
      const image = images[i]
      if (image.size > 0) {
        const buffer = await image.arrayBuffer()
        const base64 = Buffer.from(buffer).toString('base64')
        
        const result = await cloudinary.uploader.upload(
          `data:${image.type};base64,${base64}`,
          {
            folder: 'property-rentals',
            resource_type: 'image'
          }
        )

        await prisma.propertyImage.create({
          data: {
            propertyId: property.id,
            imageUrl: result.secure_url,
            publicId: result.public_id,
            order: i
          }
        })

        uploadedImages.push(result.secure_url)
      }
    }

    // Add amenities
    if (amenities && amenities.length > 0) {
      const amenityData = amenities.map((amenityId: string) => ({
        propertyId: property.id,
        amenityId
      }))

      await prisma.propertyAmenity.createMany({
        data: amenityData
      })
    }

    return NextResponse.json({
      success: true,
      property: {
        ...property,
        images: uploadedImages
      }
    })

  } catch (error) {
    console.error('Error creating property:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const type = searchParams.get('type')
    const minPrice = searchParams.get('minPrice')
    const maxPrice = searchParams.get('maxPrice')
    const bedrooms = searchParams.get('bedrooms')
    const neighborhood = searchParams.get('neighborhood')
    const city = searchParams.get('city') || 'Nairobi'
    const featured = searchParams.get('featured') === 'true'

    const skip = (page - 1) * limit

    const where: any = {
      status: 'LIVE',
      city
    }

    if (type) where.type = type
    if (minPrice) where.price = { gte: parseFloat(minPrice) }
    if (maxPrice) where.price = { ...where.price, lte: parseFloat(maxPrice) }
    if (bedrooms) where.bedrooms = parseInt(bedrooms)
    if (neighborhood) where.neighborhood = { contains: neighborhood, mode: 'insensitive' }
    if (featured) where.featured = true

    const [properties, total] = await Promise.all([
      prisma.property.findMany({
        where,
        include: {
          images: {
            orderBy: { order: 'asc' },
            take: 3
          },
          agent: {
            select: {
              id: true,
              name: true,
              businessName: true,
              phone: true
            }
          },
          amenities: {
            include: {
              amenity: true
            }
          }
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit
      }),
      prisma.property.count({ where })
    ])

    return NextResponse.json({
      properties,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })

  } catch (error) {
    console.error('Error fetching properties:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
