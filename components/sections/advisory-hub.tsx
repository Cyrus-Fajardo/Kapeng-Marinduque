"use client"

import { BookOpen, Calendar, ChevronRight, FileText, Sprout, Video } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const articles = [
  {
    title: "Best Practices for Robusta Pruning in Tropical Climate",
    category: "Farm Management",
    date: "Feb 20, 2026",
    type: "article",
    description:
      "Learn the optimal pruning techniques for Robusta coffee trees to maximize yield and maintain tree health.",
  },
  {
    title: "Post-Harvest Processing: Washed vs Natural Method",
    category: "Processing",
    date: "Feb 15, 2026",
    type: "video",
    description:
      "A video guide comparing washed and natural coffee processing methods appropriate for Marinduque farmers.",
  },
  {
    title: "Understanding Soil pH for Coffee Cultivation",
    category: "Soil & Nutrition",
    date: "Feb 10, 2026",
    type: "article",
    description:
      "How to test and manage soil acidity levels for optimal coffee tree growth and cherry quality.",
  },
  {
    title: "Climate-Adaptive Coffee Farming Techniques",
    category: "Climate Resilience",
    date: "Feb 5, 2026",
    type: "guide",
    description:
      "Strategies for adjusting farming practices to cope with changing weather patterns in Marinduque.",
  },
  {
    title: "Organic Pest Management for Coffee Farms",
    category: "Pest Control",
    date: "Jan 28, 2026",
    type: "article",
    description:
      "Eco-friendly methods to control coffee berry borer and other common pests without harmful chemicals.",
  },
]

const upcomingEvents = [
  {
    title: "Coffee Seedling Distribution Program",
    date: "Mar 5, 2026",
    location: "Boac Municipal Hall",
    organizer: "DA-MIMAROPA",
  },
  {
    title: "Cupping & Quality Assessment Workshop",
    date: "Mar 12, 2026",
    location: "Gasan Community Center",
    organizer: "Philippine Coffee Board",
  },
  {
    title: "Farm Business Planning Seminar",
    date: "Mar 20, 2026",
    location: "Provincial Capitol",
    organizer: "DTI Marinduque",
  },
]

function TypeIcon({ type }: { type: string }) {
  if (type === "video") return <Video className="size-4" />
  if (type === "guide") return <FileText className="size-4" />
  return <BookOpen className="size-4" />
}

export default function AdvisoryHub() {
  return (
    <section>
      <div>
        <h2 className="font-serif text-2xl font-bold text-foreground">
          Advisory & Knowledge Hub
        </h2>
        <p className="text-sm text-muted-foreground">
          Guides, best practices, and upcoming training events for coffee stakeholders.
        </p>
      </div>

      <Tabs defaultValue="knowledge" className="mt-6">
        <TabsList>
          <TabsTrigger value="knowledge">Knowledge Base</TabsTrigger>
          <TabsTrigger value="events">Events & Training</TabsTrigger>
        </TabsList>

        <TabsContent value="knowledge">
          <div className="flex flex-col gap-3">
            {articles.map((a) => (
              <Card key={a.title} className="border-border group cursor-pointer transition-all hover:border-primary/30 hover:shadow-md">
                <CardContent className="flex items-start gap-4 p-5">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                    <TypeIcon type={a.type} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="outline" className="text-[10px] uppercase text-muted-foreground border-border">
                        {a.category}
                      </Badge>
                      <Badge variant="secondary" className="text-[10px] uppercase text-muted-foreground border-none">
                        {a.type}
                      </Badge>
                    </div>
                    <h4 className="mt-1.5 font-semibold text-card-foreground leading-snug group-hover:text-primary transition-colors">
                      {a.title}
                    </h4>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed line-clamp-2">
                      {a.description}
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">{a.date}</p>
                  </div>
                  <ChevronRight className="mt-2 size-4 shrink-0 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="events">
          <div className="flex flex-col gap-3">
            {upcomingEvents.map((e) => (
              <Card key={e.title} className="border-border">
                <CardContent className="flex items-start gap-4 p-5">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#c17f3e]/10 text-[#c17f3e]">
                    <Calendar className="size-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-card-foreground">{e.title}</h4>
                    <div className="mt-1 flex flex-col gap-0.5 text-sm text-muted-foreground">
                      <span>{e.date}</span>
                      <span>{e.location}</span>
                      <span className="text-xs">Organized by {e.organizer}</span>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="shrink-0 text-foreground border-border">
                    Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <Card className="mt-4 border-dashed border-border bg-secondary/30">
            <CardContent className="flex flex-col items-center py-8">
              <Sprout className="size-8 text-[#4a6741]" />
              <p className="mt-2 text-sm font-medium text-card-foreground">
                More events coming soon
              </p>
              <p className="text-xs text-muted-foreground">
                Check back regularly for new training and extension activities.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </section>
  )
}
