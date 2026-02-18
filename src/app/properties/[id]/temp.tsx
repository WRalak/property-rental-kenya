{/* Nearby Properties */}
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Nearby Properties</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockProperties
              .filter(p => p.id !== property.id)
              .filter(p => {
                const latDiff = Math.abs((p.latitude || 0) - (property.latitude || 0))
                const lngDiff = Math.abs((p.longitude || 0) - (property.longitude || 0))
                return latDiff < 0.05 && lngDiff < 0.05
              })
              .slice(0, 6)
              .map(nearbyProperty => (
                <div key={nearbyProperty.id} className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow cursor-pointer">
                  <Link href={`/properties/${nearbyProperty.id}`}>
                    <div className="relative h-32 w-full mb-3 overflow-hidden rounded-lg">
                      {nearbyProperty.images && nearbyProperty.images[0] ? (
                        <Image
                          src={nearbyProperty.images[0].imageUrl}
                          alt={nearbyProperty.title}
                          fill
                          className="object-cover"
                          onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                            const target = e.target as HTMLImageElement
                            target.src = 'https://images.unsplash.com/photo-1560444815-6508b724f6c9?w=400&h=300&fit=crop'
                          }}
                        />
                      ) : (
                        <div className="h-full w-full bg-gray-200 flex items-center justify-center">
                          <span className="text-gray-400">No Image</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-900">{nearbyProperty.title}</h3>
                      <span className="text-sm text-gray-600">{formatPrice(nearbyProperty.price)}</span>
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-600">
                      <Bed className="h-4 w-4 mr-1" />
                      <span>{nearbyProperty.bedrooms} beds</span>
                      <Bath className="h-4 w-4 mr-1" />
                      <span>{nearbyProperty.bathrooms} baths</span>
                      <Square className="h-4 w-4 mr-1" />
                      <span>{formatArea(nearbyProperty.area)}</span>
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>{nearbyProperty.neighborhood}, {nearbyProperty.city}</span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
