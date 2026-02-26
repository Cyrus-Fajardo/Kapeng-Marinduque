"use client"

import { BarChart3, Leaf, Target, TrendingUp, Users } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts"

const programs = [
  {
    name: "Coffee Seedling Distribution",
    agency: "DA-MIMAROPA",
    target: 50000,
    achieved: 38750,
    status: "On Track",
    municipalities: ["Boac", "Mogpog", "Gasan", "Buenavista", "Torrijos", "Sta. Cruz"],
  },
  {
    name: "Farmer Training & Extension",
    agency: "DTI Marinduque",
    target: 500,
    achieved: 412,
    status: "On Track",
    municipalities: ["Boac", "Gasan", "Sta. Cruz"],
  },
  {
    name: "Processing Equipment Grant",
    agency: "DOST-MIMAROPA",
    target: 12,
    achieved: 8,
    status: "Delayed",
    municipalities: ["Boac", "Gasan"],
  },
  {
    name: "Market Access Road Improvement",
    agency: "DPWH",
    target: 15,
    achieved: 11,
    status: "On Track",
    municipalities: ["Mogpog", "Torrijos", "Buenavista"],
  },
]

const yieldByMunicipality = [
  { name: "Boac", yield: 42.5 },
  { name: "Mogpog", yield: 28.3 },
  { name: "Gasan", yield: 35.8 },
  { name: "Buenavista", yield: 12.1 },
  { name: "Torrijos", yield: 15.6 },
  { name: "Sta. Cruz", yield: 8.2 },
]

const varietyDistribution = [
  { name: "Robusta", value: 58 },
  { name: "Liberica", value: 25 },
  { name: "Arabica", value: 17 },
]

const pieColors = ["#5c3d2e", "#4a6741", "#c17f3e"]

export default function ProgramAnalytics() {
  return (
    <section>
      <div>
        <h2 className="font-serif text-2xl font-bold text-foreground">
          Program Monitoring & Analytics
        </h2>
        <p className="text-sm text-muted-foreground">
          Track government programs, provincial yield analytics, and industry KPIs.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: "Total Production", value: "142.5 MT", change: "+12.3%", icon: <Leaf className="size-5" /> },
          { label: "Registered Farmers", value: "1,248", change: "+8.5%", icon: <Users className="size-5" /> },
          { label: "Programs Active", value: "4", change: "Province-wide", icon: <Target className="size-5" /> },
          { label: "Avg Income / Farmer", value: "P 45,200", change: "+15.2%", icon: <TrendingUp className="size-5" /> },
        ].map((kpi) => (
          <Card key={kpi.label} className="border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-primary">
                {kpi.icon}
              </div>
              <p className="mt-2 text-2xl font-bold text-card-foreground">{kpi.value}</p>
              <p className="text-xs text-muted-foreground">{kpi.label}</p>
              <Badge variant="secondary" className="mt-2 text-[10px] text-[#4a6741] bg-[#4a6741]/10 border-none">
                {kpi.change}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-card-foreground">Yield by Municipality</CardTitle>
            <CardDescription>Metric tons of green coffee beans (2025-2026 season)</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                yield: { label: "Yield (MT)", color: "#5c3d2e" },
              }}
              className="h-64 w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={yieldByMunicipality} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ddd0c0" />
                  <XAxis dataKey="name" tick={{ fill: "#78614e", fontSize: 11 }} />
                  <YAxis tick={{ fill: "#78614e", fontSize: 11 }} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="yield" fill="#5c3d2e" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-card-foreground">Variety Distribution</CardTitle>
            <CardDescription>Percentage of total production by coffee variety</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                Robusta: { label: "Robusta", color: "#5c3d2e" },
                Liberica: { label: "Liberica", color: "#4a6741" },
                Arabica: { label: "Arabica", color: "#c17f3e" },
              }}
              className="h-64 w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={varietyDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={90}
                    paddingAngle={4}
                    dataKey="value"
                    label={({ name, value }) => `${name} ${value}%`}
                  >
                    {varietyDistribution.map((_, idx) => (
                      <Cell key={idx} fill={pieColors[idx]} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Programs */}
      <div className="mt-6">
        <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
          <BarChart3 className="size-5 text-primary" />
          Active Government Programs
        </h3>
        <div className="flex flex-col gap-3">
          {programs.map((p) => {
            const pct = Math.round((p.achieved / p.target) * 100)
            return (
              <Card key={p.name} className="border-border">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between flex-wrap gap-2">
                    <div>
                      <h4 className="font-semibold text-card-foreground">{p.name}</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">{p.agency}</p>
                    </div>
                    <Badge
                      variant="secondary"
                      className={
                        p.status === "On Track"
                          ? "bg-[#4a6741]/10 text-[#4a6741] border-none"
                          : "bg-[#c17f3e]/10 text-[#c17f3e] border-none"
                      }
                    >
                      {p.status}
                    </Badge>
                  </div>
                  <div className="mt-3">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-muted-foreground">
                        {p.achieved.toLocaleString()} / {p.target.toLocaleString()}
                      </span>
                      <span className="text-sm font-bold text-card-foreground">{pct}%</span>
                    </div>
                    <Progress value={pct} className="h-2 bg-muted [&>div]:bg-primary" />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {p.municipalities.map((m) => (
                      <Badge key={m} variant="outline" className="text-[10px] text-muted-foreground border-border">
                        {m}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
