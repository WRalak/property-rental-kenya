import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const amenities = [
  // Basic Amenities
  { name: 'Water Supply', icon: '💧', category: 'Basic' },
  { name: 'Electricity', icon: '⚡', category: 'Basic' },
  { name: 'Security', icon: '🔒', category: 'Basic' },
  { name: 'Parking', icon: '🚗', category: 'Basic' },
  
  // Kitchen & Dining
  { name: 'Kitchen', icon: '🍳', category: 'Kitchen' },
  { name: 'Refrigerator', icon: '🧊', category: 'Kitchen' },
  { name: 'Stove', icon: '🔥', category: 'Kitchen' },
  { name: 'Microwave', icon: '📦', category: 'Kitchen' },
  { name: 'Dining Area', icon: '🍽️', category: 'Kitchen' },
  
  // Living Areas
  { name: 'Living Room', icon: '🛋️', category: 'Living' },
  { name: 'TV', icon: '📺', category: 'Living' },
  { name: 'WiFi', icon: '📶', category: 'Living' },
  { name: 'Air Conditioning', icon: '❄️', category: 'Living' },
  { name: 'Ceiling Fans', icon: '🌀', category: 'Living' },
  
  // Bedroom
  { name: 'Built-in Wardrobes', icon: '🚪', category: 'Bedroom' },
  { name: 'En-suite Bathroom', icon: '🚿', category: 'Bedroom' },
  { name: 'Balcony', icon: '🌅', category: 'Bedroom' },
  
  // Bathroom
  { name: 'Hot Water', icon: '🚿', category: 'Bathroom' },
  { name: 'Shower', icon: '🚿', category: 'Bathroom' },
  { name: 'Bathtub', icon: '🛁', category: 'Bathroom' },
  { name: 'Water Heater', icon: '🔥', category: 'Bathroom' },
  
  // Outdoor & Recreation
  { name: 'Garden', icon: '🌳', category: 'Outdoor' },
  { name: 'Swimming Pool', icon: '🏊', category: 'Outdoor' },
  { name: 'Gym', icon: '💪', category: 'Outdoor' },
  { name: 'Playground', icon: '🎮', category: 'Outdoor' },
  { name: 'BBQ Area', icon: '🔥', category: 'Outdoor' },
  
  // Services
  { name: 'Garbage Collection', icon: '🗑️', category: 'Services' },
  { name: 'Cleaning Service', icon: '🧹', category: 'Services' },
  { name: 'Maintenance', icon: '🔧', category: 'Services' },
  { name: '24/7 Security', icon: '👮', category: 'Services' },
  
  // Accessibility
  { name: 'Wheelchair Accessible', icon: '♿', category: 'Accessibility' },
  { name: 'Elevator', icon: '🛗', category: 'Accessibility' },
  { name: 'Ramp Access', icon: '📐', category: 'Accessibility' },
  
  // Luxury Features
  { name: 'Jacuzzi', icon: '🛁', category: 'Luxury' },
  { name: 'Sauna', icon: '💨', category: 'Luxury' },
  { name: 'Home Theater', icon: '🎬', category: 'Luxury' },
  { name: 'Wine Cellar', icon: '🍷', category: 'Luxury' },
  { name: 'Smart Home', icon: '🏠', category: 'Luxury' },
  
  // Location Features
  { name: 'Near School', icon: '🎓', category: 'Location' },
  { name: 'Near Hospital', icon: '🏥', category: 'Location' },
  { name: 'Near Shopping Center', icon: '🛍️', category: 'Location' },
  { name: 'Near Public Transport', icon: '🚌', category: 'Location' },
  { name: 'Near Highway', icon: '🛣️', category: 'Location' },
]

async function seedAmenities() {
  console.log('🌱 Seeding amenities...')
  
  try {
    // Delete existing amenities
    await prisma.amenity.deleteMany()
    console.log('🗑️  Cleared existing amenities')
    
    // Insert new amenities
    const result = await prisma.amenity.createMany({
      data: amenities,
      skipDuplicates: true
    })
    
    console.log(`✅ Successfully seeded ${result.count} amenities`)
    
    // Log the created amenities
    const createdAmenities = await prisma.amenity.findMany({
      orderBy: { category: 'asc' }
    })
    
    console.log('\n📋 Created amenities by category:')
    const categories = [...new Set(createdAmenities.map(a => a.category))]
    
    categories.forEach(category => {
      const categoryAmenities = createdAmenities.filter(a => a.category === category)
      console.log(`\n  ${category}:`)
      categoryAmenities.forEach(amenity => {
        console.log(`    ${amenity.icon} ${amenity.name}`)
      })
    })
    
  } catch (error) {
    console.error('❌ Error seeding amenities:', error)
    throw error
  }
}

async function main() {
  console.log('🚀 Starting database seed...')
  
  try {
    await seedAmenities()
    console.log('\n🎉 Database seeding completed successfully!')
  } catch (error) {
    console.error('\n💥 Database seeding failed:', error)
    process.exit(1)
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
