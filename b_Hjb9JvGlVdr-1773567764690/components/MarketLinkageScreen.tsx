'use client'

import React, { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Search,
  MapPin,
  Star,
  ShoppingCart,
  Filter,
  TrendingUp,
  ArrowLeft,
  Badge,
  Droplets
} from 'lucide-react'

interface MarketLinkageScreenProps {
  onBack?: () => void
}

interface CoffeeOffering {
  id: string
  supplier: string
  farmName: string
  variety: string
  origin: string
  altitude: string
  pricePerKg: number
  availableKg: number
  qualityGrade: string
  harvestDate: string
  certifications: string[]
  image: string
  rating: number
  reviews: number
  processingMethod: string
  moisture: string
}

const SAMPLE_COFFEE_DATA: CoffeeOffering[] = [
  {
    id: 'KAPH001',
    supplier: 'Benguet Highland Coffee Cooperative',
    farmName: 'Monte Rosa Farm',
    variety: 'Arabica - Typica',
    origin: 'Benguet, Cordillera, Philippines',
    altitude: '1,500 - 1,800 masl',
    pricePerKg: 480,
    availableKg: 2500,
    qualityGrade: 'Grade A1',
    harvestDate: '2024-01-15',
    certifications: ['Fair Trade', 'Organic', 'Rainforest Alliance'],
    image: 'from-amber-500',
    rating: 4.8,
    reviews: 127,
    processingMethod: 'Washed',
    moisture: '11.2%'
  },
  {
    id: 'KAPH002',
    supplier: 'Cordillera Farmers Union',
    farmName: 'Pine Ridge Estate',
    variety: 'Arabica - Bourbon',
    origin: 'Ifugao, Cordillera, Philippines',
    altitude: '1,600 - 1,900 masl',
    pricePerKg: 520,
    availableKg: 1800,
    qualityGrade: 'Grade A+',
    harvestDate: '2023-12-20',
    certifications: ['Organic', 'Fair Trade'],
    image: 'from-amber-600',
    rating: 4.9,
    reviews: 89,
    processingMethod: 'Natural',
    moisture: '10.8%'
  },
  {
    id: 'KAPH003',
    supplier: 'Bukidnon Coffee Growers Association',
    farmName: 'Mindanao Valley Coffee',
    variety: 'Robusta',
    origin: 'Bukidnon, Mindanao, Philippines',
    altitude: '800 - 1,200 masl',
    pricePerKg: 320,
    availableKg: 5000,
    qualityGrade: 'Grade A',
    harvestDate: '2024-02-01',
    certifications: ['Organic', 'Rainforest Alliance'],
    image: 'from-amber-700',
    rating: 4.6,
    reviews: 156,
    processingMethod: 'Dry/Unwashed',
    moisture: '12.1%'
  },
  {
    id: 'KAPH004',
    supplier: 'Davao Cacao & Coffee Producers',
    farmName: 'Sunset Peak Farm',
    variety: 'Arabica - Caturra',
    origin: 'Davao, Mindanao, Philippines',
    altitude: '1,200 - 1,500 masl',
    pricePerKg: 450,
    availableKg: 3200,
    qualityGrade: 'Grade A1',
    harvestDate: '2024-01-25',
    certifications: ['Fair Trade', 'Organic'],
    image: 'from-orange-600',
    rating: 4.7,
    reviews: 98,
    processingMethod: 'Washed',
    moisture: '11.5%'
  },
  {
    id: 'KAPH005',
    supplier: 'Nueva Ecija Coffee Collective',
    farmName: 'Central Plains Estate',
    variety: 'Arabica - Catimor',
    origin: 'Nueva Ecija, Central Luzon, Philippines',
    altitude: '600 - 900 masl',
    pricePerKg: 380,
    availableKg: 1500,
    qualityGrade: 'Grade A',
    harvestDate: '2024-02-10',
    certifications: ['Organic'],
    image: 'from-amber-500',
    rating: 4.5,
    reviews: 72,
    processingMethod: 'Semi-Washed',
    moisture: '11.8%'
  },
  {
    id: 'KAPH006',
    supplier: 'Mountain Spring Coffee Farmers',
    farmName: 'Cloud Forest Estate',
    variety: 'Arabica - Ethiopian Heirloom',
    origin: 'Laguna, CALABARZON, Philippines',
    altitude: '1,400 - 1,700 masl',
    pricePerKg: 550,
    availableKg: 900,
    qualityGrade: 'Grade A+',
    harvestDate: '2024-01-05',
    certifications: ['Fair Trade', 'Organic', 'Specialty Coffee'],
    image: 'from-amber-600',
    rating: 4.9,
    reviews: 64,
    processingMethod: 'Washed',
    moisture: '11.0%'
  }
]

export default function MarketLinkageScreen({ onBack }: MarketLinkageScreenProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedVariety, setSelectedVariety] = useState<string | null>(null)
  const [selectedCertification, setSelectedCertification] = useState<string | null>(null)
  const [priceRange, setPriceRange] = useState<[number, number]>([300, 600])
  const [selectedCoffee, setSelectedCoffee] = useState<CoffeeOffering | null>(null)

  const varieties = ['Arabica - Typica', 'Arabica - Bourbon', 'Robusta', 'Arabica - Caturra', 'Arabica - Catimor', 'Arabica - Ethiopian Heirloom']
  const certifications = ['Fair Trade', 'Organic', 'Rainforest Alliance', 'Specialty Coffee']

  const filteredCoffee = useMemo(() => {
    return SAMPLE_COFFEE_DATA.filter(coffee => {
      const matchesSearch =
        coffee.farmName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        coffee.supplier.toLowerCase().includes(searchQuery.toLowerCase()) ||
        coffee.variety.toLowerCase().includes(searchQuery.toLowerCase()) ||
        coffee.origin.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesVariety = !selectedVariety || coffee.variety === selectedVariety
      const matchesCertification =
        !selectedCertification || coffee.certifications.includes(selectedCertification)
      const matchesPrice =
        coffee.pricePerKg >= priceRange[0] && coffee.pricePerKg <= priceRange[1]

      return matchesSearch && matchesVariety && matchesCertification && matchesPrice
    })
  }, [searchQuery, selectedVariety, selectedCertification, priceRange])

  if (selectedCoffee) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <button
            onClick={() => setSelectedCoffee(null)}
            className="flex items-center gap-2 text-primary hover:underline font-medium mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Listings
          </button>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Image & Quick Action */}
            <div className="md:col-span-1">
              <div className={`w-full h-64 bg-gradient-to-br ${selectedCoffee.image} rounded-lg mb-4`}></div>
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold mb-2">
                <ShoppingCart className="w-4 h-4 mr-2" />
                Request Quote
              </Button>
              <Button variant="outline" className="w-full">
                Contact Supplier
              </Button>
            </div>

            {/* Details */}
            <div className="md:col-span-2 space-y-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Supplied by</p>
                <h1 className="text-3xl font-bold text-foreground">{selectedCoffee.farmName}</h1>
                <p className="text-primary font-medium mt-1">{selectedCoffee.supplier}</p>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < Math.floor(selectedCoffee.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
                <span className="font-semibold text-foreground">{selectedCoffee.rating}</span>
                <span className="text-muted-foreground">({selectedCoffee.reviews} reviews)</span>
              </div>

              {/* Key Specs */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-xs text-muted-foreground uppercase font-semibold">Variety</p>
                  <p className="text-lg font-semibold text-foreground mt-1">{selectedCoffee.variety}</p>
                </div>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-xs text-muted-foreground uppercase font-semibold">Quality Grade</p>
                  <p className="text-lg font-semibold text-foreground mt-1">{selectedCoffee.qualityGrade}</p>
                </div>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-xs text-muted-foreground uppercase font-semibold">Processing</p>
                  <p className="text-lg font-semibold text-foreground mt-1">{selectedCoffee.processingMethod}</p>
                </div>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-xs text-muted-foreground uppercase font-semibold">Moisture</p>
                  <p className="text-lg font-semibold text-foreground mt-1">{selectedCoffee.moisture}</p>
                </div>
              </div>

              {/* Origin & Altitude */}
              <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-4 rounded-lg border border-primary/20">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground">Origin</p>
                    <p className="font-semibold text-foreground">{selectedCoffee.origin}</p>
                    <p className="text-sm text-muted-foreground mt-1">Elevation: {selectedCoffee.altitude}</p>
                  </div>
                </div>
              </div>

              {/* Pricing & Availability */}
              <Card className="p-6 border-2 border-primary/20">
                <div className="flex items-end justify-between mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Price per kg</p>
                    <p className="text-4xl font-bold text-foreground">₱{selectedCoffee.pricePerKg}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground mb-1">Available</p>
                    <p className="text-2xl font-bold text-primary">{selectedCoffee.availableKg.toLocaleString()} kg</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Harvest date: {new Date(selectedCoffee.harvestDate).toLocaleDateString()}
                </p>
              </Card>

              {/* Certifications */}
              <div>
                <p className="text-sm font-semibold text-foreground mb-3">Certifications & Standards</p>
                <div className="flex flex-wrap gap-2">
                  {selectedCoffee.certifications.map((cert) => (
                    <span
                      key={cert}
                      className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium"
                    >
                      ✓ {cert}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-12">
      {/* Header */}
      <div className="bg-primary text-primary-foreground py-8 sticky top-0 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              {onBack && (
                <button
                  onClick={onBack}
                  className="flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground font-medium mb-3"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
              )}
              <h1 className="text-3xl font-bold">Market Linkage Hub</h1>
              <p className="text-primary-foreground/80 mt-1">
                Browse verified coffee suppliers and quality offerings
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-primary-foreground/50" />
            <Input
              type="text"
              placeholder="Search by farm name, supplier, variety, or origin..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              <div>
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  Filters
                </h3>
              </div>

              {/* Variety Filter */}
              <div>
                <label className="text-sm font-medium text-foreground block mb-3">Variety</label>
                <div className="space-y-2">
                  {varieties.map((variety) => (
                    <button
                      key={variety}
                      onClick={() =>
                        setSelectedVariety(selectedVariety === variety ? null : variety)
                      }
                      className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                        selectedVariety === variety
                          ? 'bg-primary text-primary-foreground font-medium'
                          : 'bg-muted text-foreground hover:bg-muted/80'
                      }`}
                    >
                      {variety}
                    </button>
                  ))}
                </div>
              </div>

              {/* Certification Filter */}
              <div>
                <label className="text-sm font-medium text-foreground block mb-3">Certification</label>
                <div className="space-y-2">
                  {certifications.map((cert) => (
                    <button
                      key={cert}
                      onClick={() =>
                        setSelectedCertification(
                          selectedCertification === cert ? null : cert
                        )
                      }
                      className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                        selectedCertification === cert
                          ? 'bg-primary text-primary-foreground font-medium'
                          : 'bg-muted text-foreground hover:bg-muted/80'
                      }`}
                    >
                      {cert}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <label className="text-sm font-medium text-foreground block mb-3">
                  Price Range: ₱{priceRange[0]} - ₱{priceRange[1]}/kg
                </label>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="300"
                    max="600"
                    value={priceRange[0]}
                    onChange={(e) =>
                      setPriceRange([parseInt(e.target.value), priceRange[1]])
                    }
                    className="w-full"
                  />
                  <input
                    type="range"
                    min="300"
                    max="600"
                    value={priceRange[1]}
                    onChange={(e) =>
                      setPriceRange([priceRange[0], parseInt(e.target.value)])
                    }
                    className="w-full"
                  />
                </div>
              </div>

              {/* Reset Filters */}
              {(selectedVariety || selectedCertification || priceRange[0] > 300 || priceRange[1] < 600) && (
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setSelectedVariety(null)
                    setSelectedCertification(null)
                    setPriceRange([300, 600])
                    setSearchQuery('')
                  }}
                >
                  Reset Filters
                </Button>
              )}
            </div>
          </aside>

          {/* Coffee Listings */}
          <div className="lg:col-span-3">
            <div className="mb-4">
              <p className="text-sm text-muted-foreground">
                Showing {filteredCoffee.length} of {SAMPLE_COFFEE_DATA.length} listings
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCoffee.map((coffee) => (
                <Card
                  key={coffee.id}
                  className="overflow-hidden hover:shadow-lg transition-shadow border border-border cursor-pointer"
                  onClick={() => setSelectedCoffee(coffee)}
                >
                  {/* Image */}
                  <div className={`h-48 bg-gradient-to-br ${coffee.image}`}></div>

                  {/* Content */}
                  <div className="p-5 space-y-4">
                    <div>
                      <p className="text-xs text-muted-foreground font-medium mb-1">
                        {coffee.supplier}
                      </p>
                      <h3 className="font-bold text-foreground text-lg">{coffee.farmName}</h3>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="outline" className="text-xs">
                          {coffee.variety}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {coffee.qualityGrade}
                        </Badge>
                      </div>
                    </div>

                    {/* Origin Info */}
                    <div className="flex items-start gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-foreground">{coffee.origin}</p>
                        <p className="text-xs">Altitude: {coffee.altitude}</p>
                      </div>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < Math.floor(coffee.rating)
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm font-medium">{coffee.rating}</span>
                      <span className="text-xs text-muted-foreground">
                        ({coffee.reviews})
                      </span>
                    </div>

                    {/* Key Details */}
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="bg-muted p-3 rounded">
                        <p className="text-xs text-muted-foreground font-semibold">
                          AVAILABLE
                        </p>
                        <p className="font-bold text-primary text-lg">
                          {coffee.availableKg.toLocaleString()}
                        </p>
                        <p className="text-xs text-muted-foreground">kg</p>
                      </div>
                      <div className="bg-muted p-3 rounded">
                        <p className="text-xs text-muted-foreground font-semibold">
                          PRICE
                        </p>
                        <p className="font-bold text-lg">₱{coffee.pricePerKg}</p>
                        <p className="text-xs text-muted-foreground">/kg</p>
                      </div>
                    </div>

                    {/* Certifications */}
                    <div className="flex flex-wrap gap-2">
                      {coffee.certifications.map((cert) => (
                        <span
                          key={cert}
                          className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded font-medium"
                        >
                          ✓ {cert}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <Button
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedCoffee(coffee)
                      }}
                    >
                      View Details
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            {filteredCoffee.length === 0 && (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">No coffee listings match your filters.</p>
                <p className="text-sm text-muted-foreground mt-2">Try adjusting your search criteria.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
