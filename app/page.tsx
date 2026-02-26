"use client"

import { useState } from "react"
import AppShell from "@/components/app-shell"
import HeroSection from "@/components/sections/hero-section"
import MarketInsights from "@/components/sections/market-insights"
import FarmerRegistry from "@/components/sections/farmer-registry"
import FarmHarvest from "@/components/sections/farm-harvest"
import AdvisoryHub from "@/components/sections/advisory-hub"
import ProcessingDirectory from "@/components/sections/processing-directory"
import Marketplace from "@/components/sections/marketplace"
import Traceability from "@/components/sections/traceability"
import ProgramAnalytics from "@/components/sections/program-analytics"
import AccessControl from "@/components/sections/access-control"

export default function Page() {
  const [activeSection, setActiveSection] = useState("home")

  function renderSection() {
    switch (activeSection) {
      case "home":
        return <HeroSection onNavigate={setActiveSection} />
      case "market":
        return <MarketInsights />
      case "registry":
        return <FarmerRegistry />
      case "harvest":
        return <FarmHarvest />
      case "advisory":
        return <AdvisoryHub />
      case "processing":
        return <ProcessingDirectory />
      case "marketplace":
        return <Marketplace />
      case "traceability":
        return <Traceability />
      case "analytics":
        return <ProgramAnalytics />
      case "access":
        return <AccessControl />
      default:
        return <HeroSection onNavigate={setActiveSection} />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <AppShell activeSection={activeSection} onNavigate={setActiveSection} />
      <main className="pt-16 lg:pl-72">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
          {renderSection()}
        </div>
      </main>
    </div>
  )
}
