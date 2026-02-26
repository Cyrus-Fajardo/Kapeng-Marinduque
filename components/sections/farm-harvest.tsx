"use client"

import {
  Calendar,
  Droplets,
  Leaf,
  Scale,
  Sun,
  ThermometerSun,
} from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"

const harvestRecords = [
  {
    id: "HRV-001",
    farmer: "Juan Dela Cruz",
    date: "Feb 12, 2026",
    variety: "Robusta",
    cherryWeight: 145,
    greenWeight: 48,
    quality: "Grade A",
    method: "Selective Picking",
    moisture: 11.2,
    altitude: "320m",
    process: "Washed",
  },
  {
    id: "HRV-002",
    farmer: "Maria Santos",
    date: "Feb 10, 2026",
    variety: "Arabica",
    cherryWeight: 98,
    greenWeight: 32,
    quality: "Grade A",
    method: "Selective Picking",
    moisture: 10.8,
    altitude: "580m",
    process: "Natural",
  },
  {
    id: "HRV-003",
    farmer: "Pedro Reyes",
    date: "Feb 8, 2026",
    variety: "Robusta",
    cherryWeight: 210,
    greenWeight: 70,
    quality: "Grade B",
    method: "Strip Picking",
    moisture: 12.1,
    altitude: "250m",
    process: "Honey",
  },
  {
    id: "HRV-004",
    farmer: "Antonio Bonifacio",
    date: "Feb 5, 2026",
    variety: "Liberica",
    cherryWeight: 175,
    greenWeight: 55,
    quality: "Grade A",
    method: "Selective Picking",
    moisture: 11.5,
    altitude: "410m",
    process: "Washed",
  },
]

const seasonProgress = [
  { label: "Flowering", progress: 100, status: "Complete" },
  { label: "Cherry Development", progress: 100, status: "Complete" },
  { label: "Harvest Season", progress: 65, status: "In Progress" },
  { label: "Post-Harvest Processing", progress: 30, status: "In Progress" },
]

export default function FarmHarvest() {
  return (
    <section>
      <div>
        <h2 className="font-serif text-2xl font-bold text-foreground">
          Farm & Harvest Records
        </h2>
        <p className="text-sm text-muted-foreground">
          Track harvest logs, yields, and seasonal milestones per farm.
        </p>
      </div>

      {/* Season Overview */}
      <Card className="mt-6 border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-card-foreground">
            <Sun className="size-5 text-[#c17f3e]" />
            2025-2026 Harvest Season Progress
          </CardTitle>
          <CardDescription>Marinduque province-wide crop cycle status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4">
            {seasonProgress.map((sp) => (
              <div key={sp.label}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-card-foreground">{sp.label}</span>
                  <Badge
                    variant="secondary"
                    className={
                      sp.status === "Complete"
                        ? "bg-[#4a6741]/10 text-[#4a6741] border-none text-xs"
                        : "bg-[#c17f3e]/10 text-[#c17f3e] border-none text-xs"
                    }
                  >
                    {sp.status}
                  </Badge>
                </div>
                <Progress value={sp.progress} className="h-2 bg-muted [&>div]:bg-primary" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="records" className="mt-6">
        <TabsList>
          <TabsTrigger value="records">Harvest Logs</TabsTrigger>
          <TabsTrigger value="summary">Yield Summary</TabsTrigger>
        </TabsList>

        <TabsContent value="records">
          <div className="flex flex-col gap-3">
            {harvestRecords.map((r) => (
              <Card key={r.id} className="border-border">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between flex-wrap gap-2">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-semibold text-card-foreground">{r.farmer}</p>
                        <Badge variant="outline" className="text-xs text-muted-foreground border-border">
                          {r.variety}
                        </Badge>
                        <Badge
                          variant="secondary"
                          className={
                            r.quality === "Grade A"
                              ? "bg-[#4a6741]/10 text-[#4a6741] border-none text-xs"
                              : "bg-[#c17f3e]/10 text-[#c17f3e] border-none text-xs"
                          }
                        >
                          {r.quality}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                        <Calendar className="size-3" />
                        {r.date}
                        <span className="mx-1">|</span>
                        {r.id}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <div className="flex items-center gap-2">
                      <Scale className="size-4 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground">Cherry</p>
                        <p className="text-sm font-semibold text-card-foreground">{r.cherryWeight} kg</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Leaf className="size-4 text-[#4a6741]" />
                      <div>
                        <p className="text-xs text-muted-foreground">Green</p>
                        <p className="text-sm font-semibold text-card-foreground">{r.greenWeight} kg</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Droplets className="size-4 text-[#8b6f56]" />
                      <div>
                        <p className="text-xs text-muted-foreground">Moisture</p>
                        <p className="text-sm font-semibold text-card-foreground">{r.moisture}%</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <ThermometerSun className="size-4 text-[#c17f3e]" />
                      <div>
                        <p className="text-xs text-muted-foreground">Process</p>
                        <p className="text-sm font-semibold text-card-foreground">{r.process}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="summary">
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { label: "Total Cherry Harvested", value: "628 kg", icon: <Scale className="size-5" /> },
              { label: "Total Green Bean Yield", value: "205 kg", icon: <Leaf className="size-5" /> },
              { label: "Average Recovery Rate", value: "32.6%", icon: <ThermometerSun className="size-5" /> },
              { label: "Grade A Percentage", value: "75%", icon: <Sun className="size-5" /> },
            ].map((item) => (
              <Card key={item.label} className="border-border">
                <CardContent className="flex items-center gap-4 p-5">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{item.label}</p>
                    <p className="text-2xl font-bold text-card-foreground">{item.value}</p>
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
