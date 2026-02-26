"use client"

import { useState } from "react"
import {
  ArrowRight,
  Bean,
  Filter,
  MapPin,
  Package,
  Search,
  ShoppingBag,
  Star,
  User,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const listings = [
  {
    id: "LST-001",
    type: "sell",
    title: "Robusta Green Beans - Grade A",
    seller: "Juan Dela Cruz",
    location: "Boac",
    variety: "Robusta",
    quantity: "48 kg",
    pricePerKg: 250,
    process: "Washed",
    posted: "Feb 24, 2026",
  },
  {
    id: "LST-002",
    type: "sell",
    title: "Arabica Specialty - Natural Process",
    seller: "Maria Santos",
    location: "Gasan",
    variety: "Arabica",
    quantity: "32 kg",
    pricePerKg: 420,
    process: "Natural",
    posted: "Feb 22, 2026",
  },
  {
    id: "LST-003",
    type: "sell",
    title: "Liberica Dried Cherries",
    seller: "Antonio Bonifacio",
    location: "Torrijos",
    variety: "Liberica",
    quantity: "55 kg",
    pricePerKg: 180,
    process: "Honey",
    posted: "Feb 20, 2026",
  },
]

const buyers = [
  {
    name: "Manila Coffee Exchange",
    type: "Trader",
    lookingFor: ["Robusta", "Arabica"],
    minQty: "100 kg",
    rating: 4.9,
    verified: true,
  },
  {
    name: "Batangas Roasters Co.",
    type: "Roaster",
    lookingFor: ["Arabica"],
    minQty: "50 kg",
    rating: 4.7,
    verified: true,
  },
  {
    name: "Island Brew Cafe",
    type: "Retailer",
    lookingFor: ["Robusta", "Liberica"],
    minQty: "20 kg",
    rating: 4.5,
    verified: false,
  },
  {
    name: "PH Coffee Exports Inc.",
    type: "Exporter",
    lookingFor: ["Arabica", "Liberica"],
    minQty: "500 kg",
    rating: 4.8,
    verified: true,
  },
]

export default function Marketplace() {
  const [search, setSearch] = useState("")

  return (
    <section>
      <div>
        <h2 className="font-serif text-2xl font-bold text-foreground">
          Marketplace & Buyer Search
        </h2>
        <p className="text-sm text-muted-foreground">
          Browse coffee listings, find buyers, and connect for direct trade.
        </p>
      </div>

      <Tabs defaultValue="listings" className="mt-6">
        <TabsList>
          <TabsTrigger value="listings">
            <Package className="size-4 mr-1.5" />
            Listings
          </TabsTrigger>
          <TabsTrigger value="buyers">
            <ShoppingBag className="size-4 mr-1.5" />
            Buyers
          </TabsTrigger>
        </TabsList>

        <TabsContent value="listings">
          <div className="flex gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search listings..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Button variant="outline" className="text-foreground border-border">
              <Filter className="size-4 mr-1.5" />
              Filter
            </Button>
          </div>

          <div className="flex flex-col gap-3">
            {listings.map((l) => (
              <Card key={l.id} className="border-border group cursor-pointer transition-all hover:border-primary/30 hover:shadow-md">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge variant="outline" className="text-[10px] uppercase text-muted-foreground border-border">
                          {l.variety}
                        </Badge>
                        <Badge variant="secondary" className="text-[10px] uppercase border-none text-muted-foreground">
                          {l.process}
                        </Badge>
                      </div>
                      <h4 className="mt-2 font-semibold text-card-foreground group-hover:text-primary transition-colors">
                        {l.title}
                      </h4>
                      <div className="mt-1.5 flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <User className="size-3" />
                          {l.seller}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="size-3" />
                          {l.location}
                        </span>
                      </div>
                    </div>
                    <div className="text-right shrink-0 ml-4">
                      <p className="text-xl font-bold text-card-foreground">
                        {"P "}{l.pricePerKg}
                      </p>
                      <p className="text-xs text-muted-foreground">per kg</p>
                      <p className="mt-1 text-xs font-medium text-primary">{l.quantity} available</p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">Posted {l.posted}</p>
                    <Button size="sm" className="bg-primary text-primary-foreground">
                      Inquire
                      <ArrowRight className="ml-1.5 size-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="buyers">
          <div className="grid gap-3 sm:grid-cols-2">
            {buyers.map((b) => (
              <Card key={b.name} className="border-border">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-card-foreground">{b.name}</h4>
                        {b.verified && (
                          <Badge className="bg-[#4a6741] text-[#faf6f1] border-none text-[10px]">
                            Verified
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{b.type}</p>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-[#c17f3e]">
                      <Star className="size-3.5 fill-[#c17f3e]" />
                      {b.rating}
                    </div>
                  </div>
                  <div className="mt-3">
                    <p className="text-xs text-muted-foreground mb-1.5">Looking for:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {b.lookingFor.map((v) => (
                        <Badge key={v} variant="outline" className="text-xs text-muted-foreground border-border">
                          <Bean className="size-3 mr-1" />
                          {v}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">
                      Min order: {b.minQty}
                    </p>
                    <Button size="sm" variant="outline" className="text-foreground border-border">
                      Connect
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </section>
  )
}
