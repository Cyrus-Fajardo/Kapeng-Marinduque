"use client"

import { useState } from "react"
import {
  MapPin,
  Phone,
  Search,
  User,
  ChevronDown,
  ChevronUp,
  Leaf,
  Trees,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const farmers = [
  {
    id: "F-2026-0001",
    name: "Juan Dela Cruz",
    municipality: "Boac",
    barangay: "Balaring",
    phone: "+63 917 123 4567",
    varieties: ["Robusta", "Liberica"],
    farmSize: 2.5,
    trees: 1200,
    status: "Active",
    yearsExperience: 15,
  },
  {
    id: "F-2026-0002",
    name: "Maria Santos",
    municipality: "Gasan",
    barangay: "Tiguion",
    phone: "+63 918 234 5678",
    varieties: ["Arabica"],
    farmSize: 1.8,
    trees: 850,
    status: "Active",
    yearsExperience: 8,
  },
  {
    id: "F-2026-0003",
    name: "Pedro Reyes",
    municipality: "Mogpog",
    barangay: "Hinapulan",
    phone: "+63 919 345 6789",
    varieties: ["Robusta"],
    farmSize: 3.2,
    trees: 1600,
    status: "Active",
    yearsExperience: 22,
  },
  {
    id: "F-2026-0004",
    name: "Rosa Magsaysay",
    municipality: "Sta. Cruz",
    barangay: "Buenavista",
    phone: "+63 920 456 7890",
    varieties: ["Liberica", "Arabica"],
    farmSize: 1.5,
    trees: 700,
    status: "Inactive",
    yearsExperience: 5,
  },
  {
    id: "F-2026-0005",
    name: "Antonio Bonifacio",
    municipality: "Torrijos",
    barangay: "Poctoy",
    phone: "+63 921 567 8901",
    varieties: ["Robusta", "Arabica"],
    farmSize: 4.1,
    trees: 2100,
    status: "Active",
    yearsExperience: 18,
  },
  {
    id: "F-2026-0006",
    name: "Elena Rizal",
    municipality: "Buenavista",
    barangay: "Sihi",
    phone: "+63 922 678 9012",
    varieties: ["Robusta"],
    farmSize: 2.0,
    trees: 980,
    status: "Active",
    yearsExperience: 11,
  },
]

export default function FarmerRegistry() {
  const [searchTerm, setSearchTerm] = useState("")
  const [municipality, setMunicipality] = useState("all")
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const filtered = farmers.filter((f) => {
    const matchesSearch =
      f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesMunicipality = municipality === "all" || f.municipality === municipality
    return matchesSearch && matchesMunicipality
  })

  return (
    <section>
      <div>
        <h2 className="font-serif text-2xl font-bold text-foreground">
          Farmer Registry & Profiling
        </h2>
        <p className="text-sm text-muted-foreground">
          Digital profiles for registered coffee growers across all municipalities.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Total Farmers", value: "1,248" },
          { label: "Active", value: "1,102" },
          { label: "Municipalities", value: "6" },
          { label: "Total Hectares", value: "3,450" },
        ].map((s) => (
          <Card key={s.label} className="border-border">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="mt-1 text-2xl font-bold text-card-foreground">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={municipality} onValueChange={setMunicipality}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Municipality" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Municipalities</SelectItem>
            <SelectItem value="Boac">Boac</SelectItem>
            <SelectItem value="Mogpog">Mogpog</SelectItem>
            <SelectItem value="Gasan">Gasan</SelectItem>
            <SelectItem value="Buenavista">Buenavista</SelectItem>
            <SelectItem value="Torrijos">Torrijos</SelectItem>
            <SelectItem value="Sta. Cruz">Sta. Cruz</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Farmer Cards */}
      <div className="mt-4 flex flex-col gap-3">
        {filtered.map((farmer) => {
          const isExpanded = expandedId === farmer.id
          return (
            <Card key={farmer.id} className="border-border overflow-hidden">
              <button
                onClick={() => setExpandedId(isExpanded ? null : farmer.id)}
                className="flex w-full items-center gap-4 p-4 text-left"
              >
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <User className="size-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold text-card-foreground truncate">{farmer.name}</p>
                    <Badge
                      variant="secondary"
                      className={
                        farmer.status === "Active"
                          ? "bg-[#4a6741]/10 text-[#4a6741] border-none text-[10px]"
                          : "bg-muted text-muted-foreground border-none text-[10px]"
                      }
                    >
                      {farmer.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="size-3" />
                      {farmer.municipality}
                    </span>
                    <span>{farmer.id}</span>
                  </div>
                </div>
                <div className="hidden sm:flex items-center gap-2">
                  {farmer.varieties.map((v) => (
                    <Badge key={v} variant="outline" className="text-xs text-muted-foreground border-border">
                      {v}
                    </Badge>
                  ))}
                </div>
                {isExpanded ? (
                  <ChevronUp className="size-4 shrink-0 text-muted-foreground" />
                ) : (
                  <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
                )}
              </button>
              {isExpanded && (
                <div className="border-t border-border bg-secondary/30 px-4 py-4">
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Barangay</p>
                      <p className="font-medium text-card-foreground text-sm">{farmer.barangay}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Contact</p>
                      <p className="font-medium text-card-foreground text-sm flex items-center gap-1">
                        <Phone className="size-3" />
                        {farmer.phone}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Farm Size</p>
                      <p className="font-medium text-card-foreground text-sm flex items-center gap-1">
                        <Leaf className="size-3" />
                        {farmer.farmSize} ha
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Coffee Trees</p>
                      <p className="font-medium text-card-foreground text-sm flex items-center gap-1">
                        <Trees className="size-3" />
                        {farmer.trees.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Varieties Grown</p>
                      <div className="flex gap-1 mt-1">
                        {farmer.varieties.map((v) => (
                          <Badge key={v} variant="outline" className="text-xs text-muted-foreground border-border">
                            {v}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Experience</p>
                      <p className="font-medium text-card-foreground text-sm">
                        {farmer.yearsExperience} years
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Button size="sm" className="bg-primary text-primary-foreground">
                      View Full Profile
                    </Button>
                    <Button size="sm" variant="outline" className="text-foreground border-border">
                      Edit Record
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          )
        })}
        {filtered.length === 0 && (
          <Card className="border-border">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <User className="size-10 text-muted-foreground" />
              <p className="mt-3 font-medium text-card-foreground">No farmers found</p>
              <p className="text-sm text-muted-foreground">Try adjusting your search or filters.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  )
}
