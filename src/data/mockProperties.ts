export const mockProperties = [
  {
    id: "1",
    title: "Modern 2-Bedroom Apartment in Kilimani",
    type: "apartment",
    description: "Beautiful modern apartment with stunning city views. Located in the heart of Kilimani with easy access to shopping centers, restaurants, and public transport.",
    price: 45000,
    currency: "KES",
    bedrooms: 2,
    bathrooms: 2,
    area: 1200,
    size: 1200,
    location: "Kilimani, Nairobi",
    address: "Kilimani Road, Nairobi",
    neighborhood: "Kilimani",
    city: "Nairobi",
    latitude: -1.2921,
    longitude: 36.8219,
    furnished: true,
    parking: true,
    featured: true,
    status: "AVAILABLE",
    agentId: "1",
    createdAt: "2024-01-15T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z",
    images: [
      {
        id: "1-1",
        propertyId: "1",
        imageUrl: "https://images.unsplash.com/photo-1560444815-6508b724f6c9?w=800&h=600&fit=crop",
        publicId: "kilimani-apartment-1",
        order: 1
      },
      {
        id: "1-2",
        propertyId: "1",
        imageUrl: "https://images.unsplash.com/photo-1570129478747-85b61b708b3f?w=800&h=600&fit=crop",
        publicId: "kilimani-apartment-2",
        order: 2
      },
      {
        id: "1-3",
        propertyId: "1",
        imageUrl: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=600&fit=crop",
        publicId: "kilimani-apartment-3",
        order: 3
      },
      {
        id: "1-4",
        propertyId: "1",
        imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
        publicId: "kilimani-apartment-4",
        order: 4
      },
      {
        id: "1-5",
        propertyId: "1",
        imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
        publicId: "kilimani-apartment-5",
        order: 5
      }
    ],
    amenities: [
      {
        id: "1-1",
        propertyId: "1",
        amenityId: "1",
        amenity: {
          id: "1",
          name: "Air Conditioning",
          icon: "ac",
          category: "comfort"
        }
      },
      {
        id: "1-2",
        propertyId: "1",
        amenityId: "2",
        amenity: {
          id: "2",
          name: "Balcony",
          icon: "balcony",
          category: "outdoor"
        }
      },
      {
        id: "1-3",
        propertyId: "1",
        amenityId: "3",
        amenity: {
          id: "3",
          name: "Gym",
          icon: "gym",
          category: "fitness"
        }
      }
    ]
  },
  {
    id: "2",
    title: "Spacious 3-Bedroom House in Lavington",
    type: "house",
    description: "Elegant family home in the prestigious Lavington area. Features a beautiful garden, spacious living areas, and modern finishes throughout.",
    price: 85000,
    currency: "KES",
    bedrooms: 3,
    bathrooms: 3,
    area: 2500,
    size: 2500,
    location: "Lavington, Nairobi",
    address: "Lavington Crescent, Nairobi",
    neighborhood: "Lavington",
    city: "Nairobi",
    latitude: -1.2997,
    longitude: 36.7956,
    furnished: false,
    parking: true,
    featured: true,
    status: "AVAILABLE",
    agentId: "2",
    createdAt: "2024-01-20T00:00:00Z",
    updatedAt: "2024-01-20T00:00:00Z",
    images: [
      {
        id: "2-1",
        propertyId: "2",
        imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
        publicId: "lavington-house-1",
        order: 1
      },
      {
        id: "2-2",
        propertyId: "2",
        imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
        publicId: "lavington-house-2",
        order: 2
      },
      {
        id: "2-3",
        propertyId: "2",
        imageUrl: "https://images.unsplash.com/photo-1570129478747-85b61b708b3f?w=800&h=600&fit=crop",
        publicId: "lavington-house-3",
        order: 3
      },
      {
        id: "2-4",
        propertyId: "2",
        imageUrl: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=600&fit=crop",
        publicId: "lavington-house-4",
        order: 4
      }
    ],
    amenities: [
      {
        id: "2-1",
        propertyId: "2",
        amenityId: "4",
        amenity: {
          id: "4",
          name: "Garden",
          icon: "garden",
          category: "outdoor"
        }
      },
      {
        id: "2-2",
        propertyId: "2",
        amenityId: "5",
        amenity: {
          id: "5",
          name: "Garage",
          icon: "garage",
          category: "parking"
        }
      }
    ]
  },
  {
    id: "3",
    title: "Cozy Studio in Westlands",
    type: "studio",
    description: "Perfect studio apartment for young professionals. Compact yet functional with modern amenities and great location.",
    price: 25000,
    currency: "KES",
    bedrooms: 1,
    bathrooms: 1,
    area: 600,
    size: 600,
    location: "Westlands, Nairobi",
    address: "Westlands Road, Nairobi",
    neighborhood: "Westlands",
    city: "Nairobi",
    latitude: -1.2655,
    longitude: 36.8095,
    furnished: true,
    parking: false,
    featured: true,
    status: "AVAILABLE",
    agentId: "1",
    createdAt: "2024-01-18T00:00:00Z",
    updatedAt: "2024-01-18T00:00:00Z",
    images: [
      {
        id: "3-1",
        propertyId: "3",
        imageUrl: "https://images.unsplash.com/photo-1630673243158-434cd065a7a2?w=800&h=600&fit=crop",
        publicId: "westlands-studio-1",
        order: 1
      },
      {
        id: "3-2",
        propertyId: "3",
        imageUrl: "https://images.unsplash.com/photo-1564013769969-7f6887384744?w=800&h=600&fit=crop",
        publicId: "westlands-studio-2",
        order: 2
      },
      {
        id: "3-3",
        propertyId: "3",
        imageUrl: "https://images.unsplash.com/photo-1600566753376-07c957fbf382?w=800&h=600&fit=crop",
        publicId: "westlands-studio-3",
        order: 3
      }
    ],
    amenities: [
      {
        id: "3-1",
        propertyId: "3",
        amenityId: "1",
        amenity: {
          id: "1",
          name: "Air Conditioning",
          icon: "ac",
          category: "comfort"
        }
      }
    ]
  },
  {
    id: "4",
    title: "Luxury 4-Bedroom Villa in Karen",
    type: "villa",
    description: "Stunning luxury villa in the exclusive Karen neighborhood. Features high-end finishes, swimming pool, and beautiful landscaped gardens.",
    price: 150000,
    currency: "KES",
    bedrooms: 4,
    bathrooms: 4,
    area: 4000,
    size: 4000,
    location: "Karen, Nairobi",
    address: "Karen Road, Nairobi",
    neighborhood: "Karen",
    city: "Nairobi",
    latitude: -1.2996,
    longitude: 36.7296,
    furnished: true,
    parking: true,
    featured: true,
    status: "AVAILABLE",
    agentId: "3",
    createdAt: "2024-01-22T00:00:00Z",
    updatedAt: "2024-01-22T00:00:00Z",
    images: [
      {
        id: "4-1",
        propertyId: "4",
        imageUrl: "https://images.unsplash.com/photo-1600566753376-07c957fbf382?w=800&h=600&fit=crop",
        publicId: "karen-villa-1",
        order: 1
      },
      {
        id: "4-2",
        propertyId: "4",
        imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
        publicId: "karen-villa-2",
        order: 2
      },
      {
        id: "4-3",
        propertyId: "4",
        imageUrl: "https://images.unsplash.com/photo-1570129478747-85b61b708b3f?w=800&h=600&fit=crop",
        publicId: "karen-villa-3",
        order: 3
      },
      {
        id: "4-4",
        propertyId: "4",
        imageUrl: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=600&fit=crop",
        publicId: "karen-villa-4",
        order: 4
      },
      {
        id: "4-5",
        propertyId: "4",
        imageUrl: "https://images.unsplash.com/photo-1564013769969-7f6887384744?w=800&h=600&fit=crop",
        publicId: "karen-villa-5",
        order: 5
      },
      {
        id: "4-6",
        propertyId: "4",
        imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
        publicId: "karen-villa-6",
        order: 6
      }
    ],
    amenities: [
      {
        id: "4-1",
        propertyId: "4",
        amenityId: "6",
        amenity: {
          id: "6",
          name: "Swimming Pool",
          icon: "pool",
          category: "leisure"
        }
      },
      {
        id: "4-2",
        propertyId: "4",
        amenityId: "4",
        amenity: {
          id: "4",
          name: "Garden",
          icon: "garden",
          category: "outdoor"
        }
      }
    ]
  },
  {
    id: "5",
    title: "Modern Townhouse in Kileleshwa",
    type: "townhouse",
    description: "Contemporary 3-bedroom townhouse in a secure gated community. Perfect for families seeking modern living with excellent security.",
    price: 65000,
    currency: "KES",
    bedrooms: 3,
    bathrooms: 2,
    area: 1800,
    size: 1800,
    location: "Kileleshwa, Nairobi",
    address: "Kileleshwa Drive, Nairobi",
    neighborhood: "Kileleshwa",
    city: "Nairobi",
    latitude: -1.2847,
    longitude: 36.8226,
    furnished: false,
    parking: true,
    featured: false,
    status: "AVAILABLE",
    agentId: "2",
    createdAt: "2024-01-19T00:00:00Z",
    updatedAt: "2024-01-19T00:00:00Z",
    images: [
      {
        id: "5-1",
        propertyId: "5",
        imageUrl: "https://images.unsplash.com/photo-1564013769969-7f6887384744?w=800&h=600&fit=crop",
        publicId: "kileleshwa-townhouse-1",
        order: 1
      },
      {
        id: "5-2",
        propertyId: "5",
        imageUrl: "https://images.unsplash.com/photo-1600566753376-07c957fbf382?w=800&h=600&fit=crop",
        publicId: "kileleshwa-townhouse-2",
        order: 2
      },
      {
        id: "5-3",
        propertyId: "5",
        imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
        publicId: "kileleshwa-townhouse-3",
        order: 3
      },
      {
        id: "5-4",
        propertyId: "5",
        imageUrl: "https://images.unsplash.com/photo-1570129478747-85b61b708b3f?w=800&h=600&fit=crop",
        publicId: "kileleshwa-townhouse-4",
        order: 4
      }
    ],
    amenities: [
      {
        id: "5-1",
        propertyId: "5",
        amenityId: "7",
        amenity: {
          id: "7",
          name: "Gated Community",
          icon: "security",
          category: "security"
        }
      }
    ]
  },
  {
    id: "6",
    title: "Penthouse with City Views",
    type: "penthouse",
    description: "Exclusive penthouse offering breathtaking panoramic views of Nairobi skyline. Premium finishes and luxurious living spaces.",
    price: 120000,
    currency: "KES",
    bedrooms: 3,
    bathrooms: 3,
    area: 3000,
    size: 3000,
    location: "Upper Hill, Nairobi",
    address: "Upper Hill Heights, Nairobi",
    neighborhood: "Upper Hill",
    city: "Nairobi",
    latitude: -1.3005,
    longitude: 36.8187,
    furnished: true,
    parking: true,
    featured: true,
    status: "AVAILABLE",
    agentId: "3",
    createdAt: "2024-01-21T00:00:00Z",
    updatedAt: "2024-01-21T00:00:00Z",
    images: [
      {
        id: "6-1",
        propertyId: "6",
        imageUrl: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=600&fit=crop",
        publicId: "penthouse-1",
        order: 1
      },
      {
        id: "6-2",
        propertyId: "6",
        imageUrl: "https://images.unsplash.com/photo-1570129478747-85b61b708b3f?w=800&h=600&fit=crop",
        publicId: "penthouse-2",
        order: 2
      },
      {
        id: "6-3",
        propertyId: "6",
        imageUrl: "https://images.unsplash.com/photo-1564013769969-7f6887384744?w=800&h=600&fit=crop",
        publicId: "penthouse-3",
        order: 3
      },
      {
        id: "6-4",
        propertyId: "6",
        imageUrl: "https://images.unsplash.com/photo-1600566753376-07c957fbf382?w=800&h=600&fit=crop",
        publicId: "penthouse-4",
        order: 4
      },
      {
        id: "6-5",
        propertyId: "6",
        imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
        publicId: "penthouse-5",
        order: 5
      }
    ],
    amenities: [
      {
        id: "6-1",
        propertyId: "6",
        amenityId: "8",
        amenity: {
          id: "8",
          name: "Rooftop Terrace",
          icon: "terrace",
          category: "outdoor"
        }
      }
    ]
  },
  {
    id: "7",
    title: "Affordable 1-Bedroom in Buruburu",
    type: "apartment",
    description: "Budget-friendly apartment perfect for singles or couples. Well-maintained building with good security and convenient location.",
    price: 18000,
    currency: "KES",
    bedrooms: 1,
    bathrooms: 1,
    area: 500,
    size: 500,
    location: "Buruburu, Nairobi",
    address: "Buruburu Phase 4, Nairobi",
    neighborhood: "Buruburu",
    city: "Nairobi",
    latitude: -1.2749,
    longitude: 36.8258,
    furnished: false,
    parking: false,
    featured: false,
    status: "AVAILABLE",
    agentId: "1",
    createdAt: "2024-01-17T00:00:00Z",
    updatedAt: "2024-01-17T00:00:00Z",
    images: [
      {
        id: "7-1",
        propertyId: "7",
        imageUrl: "https://images.unsplash.com/photo-1630673243158-434cd065a7a2?w=800&h=600&fit=crop",
        publicId: "buruburu-apartment-1",
        order: 1
      },
      {
        id: "7-2",
        propertyId: "7",
        imageUrl: "https://images.unsplash.com/photo-1564013769969-7f6887384744?w=800&h=600&fit=crop",
        publicId: "buruburu-apartment-2",
        order: 2
      },
      {
        id: "7-3",
        propertyId: "7",
        imageUrl: "https://images.unsplash.com/photo-1600566753376-07c957fbf382?w=800&h=600&fit=crop",
        publicId: "buruburu-apartment-3",
        order: 3
      }
    ],
    amenities: [
      {
        id: "7-1",
        propertyId: "7",
        amenityId: "9",
        amenity: {
          id: "9",
          name: "Security",
          icon: "security",
          category: "security"
        }
      }
    ]
  },
  {
    id: "8",
    title: "Family House in Ruaka",
    type: "house",
    description: "Spacious family home in the rapidly developing Ruaka area. Great for families with children, close to schools and shopping centers.",
    price: 55000,
    currency: "KES",
    bedrooms: 4,
    bathrooms: 2,
    area: 2200,
    size: 2200,
    location: "Ruaka, Nairobi",
    address: "Ruaka Road, Nairobi",
    neighborhood: "Ruaka",
    city: "Nairobi",
    latitude: -1.2426,
    longitude: 36.8351,
    furnished: false,
    parking: true,
    featured: false,
    status: "AVAILABLE",
    agentId: "2",
    createdAt: "2024-01-16T00:00:00Z",
    updatedAt: "2024-01-16T00:00:00Z",
    images: [
      {
        id: "8-1",
        propertyId: "8",
        imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
        publicId: "ruaka-house-1",
        order: 1
      },
      {
        id: "8-2",
        propertyId: "8",
        imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
        publicId: "ruaka-house-2",
        order: 2
      },
      {
        id: "8-3",
        propertyId: "8",
        imageUrl: "https://images.unsplash.com/photo-1570129478747-85b61b708b3f?w=800&h=600&fit=crop",
        publicId: "ruaka-house-3",
        order: 3
      },
      {
        id: "8-4",
        propertyId: "8",
        imageUrl: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=600&fit=crop",
        publicId: "ruaka-house-4",
        order: 4
      }
    ],
    amenities: [
      {
        id: "8-1",
        propertyId: "8",
        amenityId: "4",
        amenity: {
          id: "4",
          name: "Garden",
          icon: "garden",
          category: "outdoor"
        }
      }
    ]
  },
  {
    id: "9",
    title: "5-Bedroom Mansion in Runda",
    type: "house",
    description: "Luxurious 5-bedroom mansion in the exclusive Runda estate. Features modern architecture, private pool, and high-end finishes throughout.",
    price: 200000,
    currency: "KES",
    bedrooms: 5,
    bathrooms: 4,
    area: 5000,
    size: 5000,
    location: "Runda, Nairobi",
    address: "Runda Estate, Nairobi",
    neighborhood: "Runda",
    city: "Nairobi",
    latitude: -1.2389,
    longitude: 36.8421,
    furnished: true,
    parking: true,
    featured: true,
    status: "AVAILABLE",
    agentId: "3",
    createdAt: "2024-01-23T00:00:00Z",
    updatedAt: "2024-01-23T00:00:00Z",
    images: [
      {
        id: "9-1",
        propertyId: "9",
        imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
        publicId: "runda-mansion-1",
        order: 1
      },
      {
        id: "9-2",
        propertyId: "9",
        imageUrl: "https://images.unsplash.com/photo-1570129478747-85b61b708b3f?w=800&h=600&fit=crop",
        publicId: "runda-mansion-2",
        order: 2
      },
      {
        id: "9-3",
        propertyId: "9",
        imageUrl: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=600&fit=crop",
        publicId: "runda-mansion-3",
        order: 3
      },
      {
        id: "9-4",
        propertyId: "9",
        imageUrl: "https://images.unsplash.com/photo-1564013769969-7f6887384744?w=800&h=600&fit=crop",
        publicId: "runda-mansion-4",
        order: 4
      },
      {
        id: "9-5",
        propertyId: "9",
        imageUrl: "https://images.unsplash.com/photo-1600566753376-07c957fbf382?w=800&h=600&fit=crop",
        publicId: "runda-mansion-5",
        order: 5
      },
      {
        id: "9-6",
        propertyId: "9",
        imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
        publicId: "runda-mansion-6",
        order: 6
      }
    ],
    amenities: [
      {
        id: "9-1",
        propertyId: "9",
        amenityId: "6",
        amenity: {
          id: "6",
          name: "Swimming Pool",
          icon: "pool",
          category: "leisure"
        }
      },
      {
        id: "9-2",
        propertyId: "9",
        amenityId: "10",
        amenity: {
          id: "10",
          name: "Home Theater",
          icon: "theater",
          category: "entertainment"
        }
      }
    ]
  },
  {
    id: "10",
    title: "2-Bedroom Bungalow in Thika",
    type: "house",
    description: "Charming 2-bedroom bungalow in Thika with a large compound. Perfect for small families looking for affordable housing outside Nairobi.",
    price: 22000,
    currency: "KES",
    bedrooms: 2,
    bathrooms: 1,
    area: 1200,
    size: 1200,
    location: "Thika",
    address: "Thika Road, Thika",
    neighborhood: "Thika Town",
    city: "Thika",
    latitude: -1.0361,
    longitude: 37.0711,
    furnished: false,
    parking: true,
    featured: false,
    status: "AVAILABLE",
    agentId: "1",
    createdAt: "2024-01-24T00:00:00Z",
    updatedAt: "2024-01-24T00:00:00Z",
    images: [
      {
        id: "10-1",
        propertyId: "10",
        imageUrl: "https://images.unsplash.com/photo-1564013769969-7f6887384744?w=800&h=600&fit=crop",
        publicId: "thika-bungalow-1",
        order: 1
      },
      {
        id: "10-2",
        propertyId: "10",
        imageUrl: "https://images.unsplash.com/photo-1600566753376-07c957fbf382?w=800&h=600&fit=crop",
        publicId: "thika-bungalow-2",
        order: 2
      },
      {
        id: "10-3",
        propertyId: "10",
        imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
        publicId: "thika-bungalow-3",
        order: 3
      }
    ],
    amenities: [
      {
        id: "10-1",
        propertyId: "10",
        amenityId: "11",
        amenity: {
          id: "11",
          name: "Large Compound",
          icon: "garden",
          category: "outdoor"
        }
      }
    ]
  },
  {
    id: "11",
    title: "3-Bedroom Maisonette in Eastlands",
    type: "house",
    description: "Spacious 3-bedroom maisonette in Eastlands area. Well-maintained building with easy access to major roads and public transport.",
    price: 35000,
    currency: "KES",
    bedrooms: 3,
    bathrooms: 2,
    area: 1800,
    size: 1800,
    location: "Eastlands, Nairobi",
    address: "Eastlands Avenue, Nairobi",
    neighborhood: "Eastlands",
    city: "Nairobi",
    latitude: -1.2921,
    longitude: 36.8219,
    furnished: false,
    parking: true,
    featured: false,
    status: "AVAILABLE",
    agentId: "2",
    createdAt: "2024-01-25T00:00:00Z",
    updatedAt: "2024-01-25T00:00:00Z",
    images: [
      {
        id: "11-1",
        propertyId: "11",
        imageUrl: "https://images.unsplash.com/photo-1600566753376-07c957fbf382?w=800&h=600&fit=crop",
        publicId: "eastlands-maisonette-1",
        order: 1
      },
      {
        id: "11-2",
        propertyId: "11",
        imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
        publicId: "eastlands-maisonette-2",
        order: 2
      },
      {
        id: "11-3",
        propertyId: "11",
        imageUrl: "https://images.unsplash.com/photo-1570129478747-85b61b708b3f?w=800&h=600&fit=crop",
        publicId: "eastlands-maisonette-3",
        order: 3
      },
      {
        id: "11-4",
        propertyId: "11",
        imageUrl: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=600&fit=crop",
        publicId: "eastlands-maisonette-4",
        order: 4
      }
    ],
    amenities: [
      {
        id: "11-1",
        propertyId: "11",
        amenityId: "12",
        amenity: {
          id: "12",
          name: "Balcony",
          icon: "balcony",
          category: "outdoor"
        }
      }
    ]
  },
  {
    id: "12",
    title: "4-Bedroom House in Kitengela",
    type: "house",
    description: "Modern 4-bedroom house in Kitengela with beautiful gardens and proximity to international schools. Ideal for expatriate families.",
    price: 95000,
    currency: "KES",
    bedrooms: 4,
    bathrooms: 3,
    area: 3000,
    size: 3000,
    location: "Kitengela",
    address: "Kitengela Road, Kitengela",
    neighborhood: "Kitengela",
    city: "Kitengela",
    latitude: -1.0165,
    longitude: 37.0143,
    furnished: true,
    parking: true,
    featured: false,
    status: "AVAILABLE",
    agentId: "3",
    createdAt: "2024-01-26T00:00:00Z",
    updatedAt: "2024-01-26T00:00:00Z",
    images: [
      {
        id: "12-1",
        propertyId: "12",
        imageUrl: "https://images.unsplash.com/photo-1570129478747-85b61b708b3f?w=800&h=600&fit=crop",
        publicId: "kitengela-house-1",
        order: 1
      },
      {
        id: "12-2",
        propertyId: "12",
        imageUrl: "https://images.unsplash.com/photo-1564013769969-7f6887384744?w=800&h=600&fit=crop",
        publicId: "kitengela-house-2",
        order: 2
      },
      {
        id: "12-3",
        propertyId: "12",
        imageUrl: "https://images.unsplash.com/photo-1600566753376-07c957fbf382?w=800&h=600&fit=crop",
        publicId: "kitengela-house-3",
        order: 3
      },
      {
        id: "12-4",
        propertyId: "12",
        imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
        publicId: "kitengela-house-4",
        order: 4
      }
    ],
    amenities: [
      {
        id: "12-1",
        propertyId: "12",
        amenityId: "13",
        amenity: {
          id: "13",
          name: "Garden",
          icon: "garden",
          category: "outdoor"
        }
      }
    ]
  }
]
