"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  BarChart3,
  Bean,
  BookOpen,
  Factory,
  Home,
  Leaf,
  Menu,
  Search,
  Shield,
  ShoppingBag,
  TrendingUp,
  Users,
  X,
  ChevronRight,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface NavItem {
  label: string
  icon: React.ReactNode
  id: string
}

const navItems: NavItem[] = [
  { label: "Home", icon: <Home className="size-5" />, id: "home" },
  { label: "Market Insights", icon: <TrendingUp className="size-5" />, id: "market" },
  { label: "Farmer Registry", icon: <Users className="size-5" />, id: "registry" },
  { label: "Farm & Harvest", icon: <Leaf className="size-5" />, id: "harvest" },
  { label: "Advisory Hub", icon: <BookOpen className="size-5" />, id: "advisory" },
  { label: "Processing", icon: <Factory className="size-5" />, id: "processing" },
  { label: "Marketplace", icon: <ShoppingBag className="size-5" />, id: "marketplace" },
  { label: "Traceability", icon: <Search className="size-5" />, id: "traceability" },
  { label: "Program Analytics", icon: <BarChart3 className="size-5" />, id: "analytics" },
  { label: "Access Control", icon: <Shield className="size-5" />, id: "access" },
]

export default function AppShell({
  activeSection,
  onNavigate,
}: {
  activeSection: string
  onNavigate: (id: string) => void
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <>
      {/* Top Bar */}
      <header className="fixed top-0 right-0 left-0 z-50 flex h-16 items-center justify-between border-b border-border bg-card px-4 lg:pl-72">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-foreground"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open navigation"
          >
            <Menu className="size-5" />
          </Button>
          <div className="flex items-center gap-2 lg:hidden">
            <Bean className="size-6 text-primary" />
            <span className="font-serif text-lg font-bold text-foreground">Kapeng Marinduque</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="hidden text-muted-foreground border-border sm:inline-flex">
            Prototype v1.0
          </Badge>
          <div className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-semibold">
            AD
          </div>
        </div>
      </header>

      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 bg-foreground/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-50 flex h-full w-72 flex-col bg-sidebar text-sidebar-foreground transition-transform duration-300 lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-between px-5 border-b border-sidebar-border">
          <div className="flex items-center gap-2.5">
            <Bean className="size-7 text-sidebar-primary" />
            <div>
              <h1 className="font-serif text-lg font-bold leading-tight text-sidebar-foreground">
                Kapeng Marinduque
              </h1>
              <p className="text-[10px] uppercase tracking-widest text-sidebar-primary">
                Coffee Market System
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-sidebar-foreground hover:bg-sidebar-accent"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation"
          >
            <X className="size-5" />
          </Button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Main navigation">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => {
                    onNavigate(item.id)
                    setSidebarOpen(false)
                  }}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    activeSection === item.id
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                  )}
                >
                  {item.icon}
                  {item.label}
                  {activeSection === item.id && (
                    <ChevronRight className="ml-auto size-4" />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-sidebar-border p-4">
          <p className="text-xs text-sidebar-foreground/50 text-center">
            Province of Marinduque
          </p>
        </div>
      </aside>
    </>
  )
}
