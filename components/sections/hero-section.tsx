"use client"

import Image from "next/image"
import {
  ArrowRight,
  BarChart3,
  Bean,
  Leaf,
  ShoppingBag,
  TrendingUp,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const stats = [
  { label: "Registered Farmers", value: "1,248", icon: <Users className="size-5" /> },
  { label: "Active Buyers", value: "86", icon: <ShoppingBag className="size-5" /> },
  { label: "Avg Price / kg", value: "P 285", icon: <TrendingUp className="size-5" /> },
  { label: "Harvest Volume (MT)", value: "142.5", icon: <Leaf className="size-5" /> },
]

const features = [
  {
    title: "Price & Market Insights",
    desc: "Real-time coffee pricing, trends, and market intelligence for Marinduque.",
    icon: <TrendingUp className="size-6" />,
    id: "market",
  },
  {
    title: "Farmer Registry",
    desc: "Comprehensive profiling and digital records for every coffee grower.",
    icon: <Users className="size-6" />,
    id: "registry",
  },
  {
    title: "Marketplace & Buyer Search",
    desc: "Connect farmers directly with buyers, processors, and traders.",
    icon: <ShoppingBag className="size-6" />,
    id: "marketplace",
  },
  {
    title: "Program Analytics",
    desc: "Monitor government programs, yields, and industry progress province-wide.",
    icon: <BarChart3 className="size-6" />,
    id: "analytics",
  },
]

export default function HeroSection({
  onNavigate,
}: {
  onNavigate: (id: string) => void
}) {
  return (
    <section>
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl">
        <Image
          src="/images/hero-coffee.jpg"
          alt="Coffee plantation in Marinduque"
          width={1200}
          height={500}
          className="h-64 w-full object-cover sm:h-80 lg:h-96"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c1810] via-[#2c1810]/60 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10">
          <div className="flex items-center gap-2 mb-3">
            <Bean className="size-5 text-[#c17f3e]" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#c17f3e]">
              Kapeng Marinduque
            </span>
          </div>
          <h2 className="font-serif text-2xl font-bold leading-tight text-[#faf6f1] sm:text-4xl lg:text-5xl text-balance max-w-2xl">
            Connecting Every Cup to Its Origin
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#faf6f1]/80 sm:text-base">
            A unified platform empowering Marinduque coffee stakeholders with market intelligence, traceability, and direct trade access.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button
              onClick={() => onNavigate("market")}
              className="bg-[#c17f3e] text-[#faf6f1] hover:bg-[#a96c32]"
            >
              View Market Prices
              <ArrowRight className="ml-2 size-4" />
            </Button>
            <Button
              variant="outline"
              onClick={() => onNavigate("registry")}
              className="border-[#faf6f1]/30 text-[#faf6f1] bg-transparent hover:bg-[#faf6f1]/10 hover:text-[#faf6f1]"
            >
              Farmer Registry
            </Button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="border-border bg-card">
            <CardContent className="flex items-center gap-3 py-4 px-4">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                {s.icon}
              </div>
              <div>
                <p className="text-lg font-bold text-card-foreground leading-none">{s.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Feature Grid */}
      <div className="mt-10">
        <h3 className="font-serif text-xl font-bold text-foreground sm:text-2xl">
          Platform Features
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Everything you need to participate in Marinduque{"'"}s coffee value chain.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {features.map((f) => (
            <button
              key={f.id}
              onClick={() => onNavigate(f.id)}
              className="group flex items-start gap-4 rounded-xl border border-border bg-card p-5 text-left transition-all hover:border-primary/30 hover:shadow-md"
            >
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                {f.icon}
              </div>
              <div>
                <h4 className="font-semibold text-card-foreground">{f.title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </div>
              <ArrowRight className="ml-auto mt-1 size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
