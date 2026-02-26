"use client"

import { useState } from "react"
import {
  Bean,
  CheckCircle2,
  ChevronRight,
  Droplets,
  Factory,
  Leaf,
  MapPin,
  QrCode,
  Search,
  ShoppingBag,
  Truck,
  User,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const sampleTrace = {
  lotId: "KM-2026-RB-0142",
  variety: "Robusta",
  grade: "Grade A",
  origin: "Boac, Marinduque",
  farmer: "Juan Dela Cruz",
  farmerId: "F-2026-0001",
  altitude: "320m",
  harvestDate: "Feb 12, 2026",
  process: "Washed",
  moisture: "11.2%",
  cuppingScore: 82,
  steps: [
    {
      stage: "Farm Harvest",
      icon: <Leaf className="size-4" />,
      date: "Feb 12, 2026",
      detail: "Selective hand-picked at Brgy. Balaring, Boac",
      done: true,
    },
    {
      stage: "Wet Processing",
      icon: <Droplets className="size-4" />,
      date: "Feb 13, 2026",
      detail: "Pulped and fermented 36hrs at Marinduque Coop Mill",
      done: true,
    },
    {
      stage: "Drying & Sorting",
      icon: <Factory className="size-4" />,
      date: "Feb 17, 2026",
      detail: "Sun-dried to 11.2% moisture, hand-sorted",
      done: true,
    },
    {
      stage: "Quality Check",
      icon: <Bean className="size-4" />,
      date: "Feb 20, 2026",
      detail: "Cupping score 82, classified Grade A",
      done: true,
    },
    {
      stage: "Ready for Market",
      icon: <ShoppingBag className="size-4" />,
      date: "Feb 22, 2026",
      detail: "Listed on marketplace, 48kg available",
      done: true,
    },
    {
      stage: "In Transit",
      icon: <Truck className="size-4" />,
      date: "Pending",
      detail: "Awaiting buyer shipment",
      done: false,
    },
  ],
}

export default function Traceability() {
  const [lotSearch, setLotSearch] = useState("")
  const [showTrace, setShowTrace] = useState(true)

  return (
    <section>
      <div>
        <h2 className="font-serif text-2xl font-bold text-foreground">
          Traceability & Quality Metadata
        </h2>
        <p className="text-sm text-muted-foreground">
          Track coffee from farm to cup with full chain-of-custody records and quality data.
        </p>
      </div>

      {/* Search */}
      <Card className="mt-6 border-border">
        <CardContent className="p-5">
          <div className="flex items-center gap-2">
            <QrCode className="size-5 text-primary shrink-0" />
            <p className="text-sm font-medium text-card-foreground">
              Enter a Lot ID or scan a QR code to trace origin
            </p>
          </div>
          <div className="mt-3 flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="e.g. KM-2026-RB-0142"
                value={lotSearch}
                onChange={(e) => setLotSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Button
              className="bg-primary text-primary-foreground"
              onClick={() => setShowTrace(true)}
            >
              Trace
            </Button>
          </div>
        </CardContent>
      </Card>

      {showTrace && (
        <>
          {/* Lot Summary */}
          <Card className="mt-4 border-border">
            <CardHeader>
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <CardTitle className="flex items-center gap-2 text-card-foreground">
                    <Bean className="size-5 text-primary" />
                    Lot: {sampleTrace.lotId}
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Full traceability record for this coffee lot
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Badge variant="outline" className="text-muted-foreground border-border">{sampleTrace.variety}</Badge>
                  <Badge className="bg-[#4a6741] text-[#faf6f1] border-none">{sampleTrace.grade}</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div>
                  <p className="text-xs text-muted-foreground">Farmer</p>
                  <p className="text-sm font-medium text-card-foreground flex items-center gap-1 mt-0.5">
                    <User className="size-3" />
                    {sampleTrace.farmer}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Origin</p>
                  <p className="text-sm font-medium text-card-foreground flex items-center gap-1 mt-0.5">
                    <MapPin className="size-3" />
                    {sampleTrace.origin}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Process</p>
                  <p className="text-sm font-medium text-card-foreground mt-0.5">{sampleTrace.process}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Cupping Score</p>
                  <p className="text-sm font-bold text-[#c17f3e] mt-0.5">{sampleTrace.cuppingScore}/100</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Altitude</p>
                  <p className="text-sm font-medium text-card-foreground mt-0.5">{sampleTrace.altitude}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Moisture</p>
                  <p className="text-sm font-medium text-card-foreground mt-0.5">{sampleTrace.moisture}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Harvest Date</p>
                  <p className="text-sm font-medium text-card-foreground mt-0.5">{sampleTrace.harvestDate}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Farmer ID</p>
                  <p className="text-sm font-medium text-card-foreground mt-0.5">{sampleTrace.farmerId}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Timeline */}
          <Card className="mt-4 border-border">
            <CardHeader>
              <CardTitle className="text-card-foreground">Chain of Custody</CardTitle>
              <CardDescription>Step-by-step journey from farm to market</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative">
                {sampleTrace.steps.map((step, i) => (
                  <div key={step.stage} className="flex gap-4 pb-6 last:pb-0">
                    {/* Line */}
                    <div className="flex flex-col items-center">
                      <div
                        className={`flex size-8 shrink-0 items-center justify-center rounded-full ${
                          step.done
                            ? "bg-[#4a6741] text-[#faf6f1]"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {step.done ? <CheckCircle2 className="size-4" /> : step.icon}
                      </div>
                      {i < sampleTrace.steps.length - 1 && (
                        <div className={`w-px flex-1 mt-1 ${step.done ? "bg-[#4a6741]/30" : "bg-border"}`} />
                      )}
                    </div>
                    <div className="pt-1">
                      <p className="text-sm font-semibold text-card-foreground">{step.stage}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{step.date}</p>
                      <p className="text-sm text-muted-foreground mt-1">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </section>
  )
}
