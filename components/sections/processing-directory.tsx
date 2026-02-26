"use client"

import { Factory, MapPin, Phone, Star, Clock, CheckCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const processors = [
  {
    name: "Marinduque Coffee Cooperative Mill",
    location: "Boac",
    services: ["Wet Milling", "Dry Milling", "Sorting"],
    capacity: "500 kg/day",
    rating: 4.8,
    certified: true,
    contact: "+63 917 111 2222",
    hours: "Mon-Sat, 6AM-5PM",
  },
  {
    name: "Gasan Artisan Roasters",
    location: "Gasan",
    services: ["Roasting", "Cupping", "Packaging"],
    capacity: "100 kg/day",
    rating: 4.9,
    certified: true,
    contact: "+63 918 222 3333",
    hours: "Mon-Fri, 7AM-4PM",
  },
  {
    name: "Isla Verde Processing Center",
    location: "Sta. Cruz",
    services: ["Wet Milling", "Fermentation", "Drying"],
    capacity: "300 kg/day",
    rating: 4.5,
    certified: false,
    contact: "+63 919 333 4444",
    hours: "Mon-Sat, 6AM-6PM",
  },
  {
    name: "Torrijos Highland Roastery",
    location: "Torrijos",
    services: ["Roasting", "Grinding", "Retail Packaging"],
    capacity: "80 kg/day",
    rating: 4.7,
    certified: true,
    contact: "+63 920 444 5555",
    hours: "Tue-Sun, 8AM-5PM",
  },
]

export default function ProcessingDirectory() {
  return (
    <section>
      <div>
        <h2 className="font-serif text-2xl font-bold text-foreground">
          Processing & Roasting Service Directory
        </h2>
        <p className="text-sm text-muted-foreground">
          Find certified processing mills, roasters, and packaging facilities.
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {processors.map((p) => (
          <Card key={p.name} className="border-border overflow-hidden">
            <CardContent className="p-0">
              <div className="bg-primary/5 p-4 border-b border-border">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                      <Factory className="size-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-card-foreground leading-snug">{p.name}</h4>
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                        <MapPin className="size-3" />
                        {p.location}
                      </p>
                    </div>
                  </div>
                  {p.certified && (
                    <Badge className="bg-[#4a6741] text-[#faf6f1] border-none text-[10px]">
                      <CheckCircle className="size-3 mr-1" />
                      Certified
                    </Badge>
                  )}
                </div>
              </div>
              <div className="p-4">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {p.services.map((s) => (
                    <Badge key={s} variant="outline" className="text-xs text-muted-foreground border-border">
                      {s}
                    </Badge>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Star className="size-3.5 text-[#c17f3e]" />
                    <span>{p.rating} rating</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Factory className="size-3.5" />
                    <span>{p.capacity}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Phone className="size-3.5" />
                    <span>{p.contact}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Clock className="size-3.5" />
                    <span className="text-xs">{p.hours}</span>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button size="sm" className="flex-1 bg-primary text-primary-foreground">
                    Contact
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 text-foreground border-border">
                    View Details
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
