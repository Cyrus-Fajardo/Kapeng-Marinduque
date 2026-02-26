"use client"

import {
  ArrowDown,
  ArrowUp,
  TrendingUp,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts"

const priceHistory = [
  { month: "Jul", robusta: 180, liberica: 240, arabica: 320 },
  { month: "Aug", robusta: 185, liberica: 245, arabica: 315 },
  { month: "Sep", robusta: 195, liberica: 250, arabica: 330 },
  { month: "Oct", robusta: 200, liberica: 260, arabica: 340 },
  { month: "Nov", robusta: 210, liberica: 270, arabica: 355 },
  { month: "Dec", robusta: 220, liberica: 280, arabica: 360 },
  { month: "Jan", robusta: 230, liberica: 285, arabica: 370 },
  { month: "Feb", robusta: 240, liberica: 290, arabica: 380 },
]

const volumeData = [
  { month: "Jul", volume: 12.4 },
  { month: "Aug", volume: 14.2 },
  { month: "Sep", volume: 18.6 },
  { month: "Oct", volume: 22.1 },
  { month: "Nov", volume: 25.8 },
  { month: "Dec", volume: 20.3 },
  { month: "Jan", volume: 15.7 },
  { month: "Feb", volume: 13.4 },
]

const municipalPrices = [
  { name: "Boac", avg: 285, change: 5.2 },
  { name: "Mogpog", avg: 278, change: 3.1 },
  { name: "Gasan", avg: 292, change: 7.4 },
  { name: "Buenavista", avg: 268, change: -1.2 },
  { name: "Torrijos", avg: 275, change: 2.8 },
  { name: "Sta. Cruz", avg: 290, change: 6.1 },
]

const coffeeVariant = "#5c3d2e"
const greenVariant = "#4a6741"
const amberVariant = "#c17f3e"
const tanVariant = "#8b6f56"

export default function MarketInsights() {
  return (
    <section>
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Price & Market Insights
          </h2>
          <p className="text-sm text-muted-foreground">
            Real-time pricing data and trade volume across Marinduque municipalities.
          </p>
        </div>
        <Select defaultValue="feb">
          <SelectTrigger className="w-40 mt-2 sm:mt-0">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="feb">February 2026</SelectItem>
            <SelectItem value="jan">January 2026</SelectItem>
            <SelectItem value="dec">December 2025</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Price Cards */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { variety: "Robusta", price: 240, change: 4.3, trend: "up" },
          { variety: "Liberica", price: 290, change: 1.8, trend: "up" },
          { variety: "Arabica", price: 380, change: 2.7, trend: "up" },
        ].map((c) => (
          <Card key={c.variety} className="border-border">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">{c.variety}</p>
                <Badge
                  variant="secondary"
                  className={
                    c.trend === "up"
                      ? "bg-[#4a6741]/10 text-[#4a6741] border-none"
                      : "bg-destructive/10 text-destructive border-none"
                  }
                >
                  {c.trend === "up" ? (
                    <ArrowUp className="mr-1 size-3" />
                  ) : (
                    <ArrowDown className="mr-1 size-3" />
                  )}
                  {c.change}%
                </Badge>
              </div>
              <p className="mt-2 text-3xl font-bold text-card-foreground">
                {"P "}{c.price}
                <span className="text-base font-normal text-muted-foreground">/kg</span>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <Tabs defaultValue="trends" className="mt-6">
        <TabsList>
          <TabsTrigger value="trends">Price Trends</TabsTrigger>
          <TabsTrigger value="volume">Trade Volume</TabsTrigger>
          <TabsTrigger value="municipal">By Municipality</TabsTrigger>
        </TabsList>

        <TabsContent value="trends">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-card-foreground">
                <TrendingUp className="size-5 text-primary" />
                8-Month Price Trend
              </CardTitle>
              <CardDescription>Average farm-gate prices per kilogram (PHP)</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  robusta: { label: "Robusta", color: coffeeVariant },
                  liberica: { label: "Liberica", color: greenVariant },
                  arabica: { label: "Arabica", color: amberVariant },
                }}
                className="h-72 w-full"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={priceHistory} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ddd0c0" />
                    <XAxis dataKey="month" tick={{ fill: "#78614e", fontSize: 12 }} />
                    <YAxis tick={{ fill: "#78614e", fontSize: 12 }} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line type="monotone" dataKey="robusta" stroke={coffeeVariant} strokeWidth={2} dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="liberica" stroke={greenVariant} strokeWidth={2} dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="arabica" stroke={amberVariant} strokeWidth={2} dot={{ r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="volume">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-card-foreground">Monthly Trade Volume</CardTitle>
              <CardDescription>Total metric tons traded per month</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  volume: { label: "Volume (MT)", color: greenVariant },
                }}
                className="h-72 w-full"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={volumeData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ddd0c0" />
                    <XAxis dataKey="month" tick={{ fill: "#78614e", fontSize: 12 }} />
                    <YAxis tick={{ fill: "#78614e", fontSize: 12 }} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Area type="monotone" dataKey="volume" stroke={greenVariant} fill={greenVariant} fillOpacity={0.15} strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="municipal">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-card-foreground">Municipal Average Prices</CardTitle>
              <CardDescription>Farm-gate average across Marinduque municipalities</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  avg: { label: "Avg Price (PHP/kg)", color: coffeeVariant },
                }}
                className="h-72 w-full"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={municipalPrices} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ddd0c0" />
                    <XAxis dataKey="name" tick={{ fill: "#78614e", fontSize: 12 }} />
                    <YAxis tick={{ fill: "#78614e", fontSize: 12 }} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="avg" fill={coffeeVariant} radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
              {/* Price Table */}
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-muted-foreground">
                      <th className="pb-2 text-left font-medium">Municipality</th>
                      <th className="pb-2 text-right font-medium">Avg (PHP/kg)</th>
                      <th className="pb-2 text-right font-medium">Change</th>
                    </tr>
                  </thead>
                  <tbody>
                    {municipalPrices.map((m) => (
                      <tr key={m.name} className="border-b border-border/50">
                        <td className="py-2.5 font-medium text-card-foreground">{m.name}</td>
                        <td className="py-2.5 text-right text-card-foreground">{m.avg}</td>
                        <td className="py-2.5 text-right">
                          <span className={m.change >= 0 ? "text-[#4a6741]" : "text-destructive"}>
                            {m.change >= 0 ? "+" : ""}
                            {m.change}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </section>
  )
}
