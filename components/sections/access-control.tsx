"use client"

import { useState } from "react"
import {
  Check,
  Eye,
  Pencil,
  Shield,
  User,
  Users,
  X,
} from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const roles = [
  {
    name: "Farmer",
    description: "Individual coffee grower with their own farm profile",
    count: 600,
    color: "#4a6741",
    permissions: {
      "View own profile": true,
      "Edit own harvest records": true,
      "View market prices": true,
      "List on marketplace": true,
      "View other farmer profiles": false,
      "Access analytics dashboard": false,
      "Manage other users": false,
    },
  },
  {
    name: "Buyer / Trader",
    description: "Coffee buyers, exporters, and traders",
    count: 86,
    color: "#c17f3e",
    permissions: {
      "View market prices": true,
      "Browse marketplace listings": true,
      "Contact farmers directly": true,
      "View traceability data": true,
      "Edit farmer profiles": false,
      "Access analytics dashboard": false,
      "Manage other users": false,
    },
  },
  {
    name: "Processor / Roaster",
    description: "Coffee mills, roasters, and processing centers",
    count: 14,
    color: "#8b6f56",
    permissions: {
      "View market prices": true,
      "Manage processing listings": true,
      "View traceability data": true,
      "Edit own service profile": true,
      "Edit farmer profiles": false,
      "Access analytics dashboard": false,
      "Manage other users": false,
    },
  },
  {
    name: "Government / Admin",
    description: "Provincial agriculture office and program coordinators",
    count: 8,
    color: "#5c3d2e",
    permissions: {
      "View all profiles": true,
      "Edit farmer profiles": true,
      "Access analytics dashboard": true,
      "Manage programs": true,
      "Manage other users": true,
      "Export data": true,
      "System configuration": true,
    },
  },
]

const recentUsers = [
  { name: "Juan Dela Cruz", role: "Farmer", lastActive: "2 hours ago", status: "Online" },
  { name: "Manila Coffee Exchange", role: "Buyer / Trader", lastActive: "30 min ago", status: "Online" },
  { name: "Gasan Artisan Roasters", role: "Processor / Roaster", lastActive: "1 day ago", status: "Offline" },
  { name: "Provincial Agriculture Office", role: "Government / Admin", lastActive: "5 min ago", status: "Online" },
  { name: "Maria Santos", role: "Farmer", lastActive: "3 hours ago", status: "Online" },
]

export default function AccessControl() {
  const [selectedRole, setSelectedRole] = useState("Farmer")

  const activeRole = roles.find((r) => r.name === selectedRole)!

  return (
    <section>
      <div>
        <h2 className="font-serif text-2xl font-bold text-foreground">
          Role-Based Access Control
        </h2>
        <p className="text-sm text-muted-foreground">
          Manage user roles, permissions, and system access across stakeholder types.
        </p>
      </div>

      <Tabs defaultValue="roles" className="mt-6">
        <TabsList>
          <TabsTrigger value="roles">
            <Shield className="size-4 mr-1.5" />
            Roles & Permissions
          </TabsTrigger>
          <TabsTrigger value="users">
            <Users className="size-4 mr-1.5" />
            Recent Users
          </TabsTrigger>
        </TabsList>

        <TabsContent value="roles">
          {/* Role Selector */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {roles.map((role) => (
              <button
                key={role.name}
                onClick={() => setSelectedRole(role.name)}
                className={`rounded-xl border p-4 text-left transition-all ${
                  selectedRole === role.name
                    ? "border-primary bg-primary/5 shadow-sm"
                    : "border-border bg-card hover:border-primary/30"
                }`}
              >
                <div
                  className="flex size-9 items-center justify-center rounded-lg text-[#faf6f1]"
                  style={{ backgroundColor: role.color }}
                >
                  <Shield className="size-4" />
                </div>
                <p className="mt-2 text-sm font-semibold text-card-foreground">{role.name}</p>
                <p className="text-xs text-muted-foreground">{role.count} users</p>
              </button>
            ))}
          </div>

          {/* Permissions */}
          <Card className="mt-4 border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-card-foreground">
                <div
                  className="flex size-7 items-center justify-center rounded-md text-[#faf6f1]"
                  style={{ backgroundColor: activeRole.color }}
                >
                  <Shield className="size-3.5" />
                </div>
                {activeRole.name} Permissions
              </CardTitle>
              <CardDescription>{activeRole.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col divide-y divide-border">
                {Object.entries(activeRole.permissions).map(([perm, enabled]) => (
                  <div key={perm} className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-3">
                      {enabled ? (
                        <div className="flex size-6 items-center justify-center rounded-full bg-[#4a6741]/10">
                          <Check className="size-3.5 text-[#4a6741]" />
                        </div>
                      ) : (
                        <div className="flex size-6 items-center justify-center rounded-full bg-muted">
                          <X className="size-3.5 text-muted-foreground" />
                        </div>
                      )}
                      <span className="text-sm text-card-foreground">{perm}</span>
                    </div>
                    <Switch checked={enabled} disabled aria-label={`Toggle ${perm}`} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Assisted Encoding */}
          <Card className="mt-4 border-dashed border-[#c17f3e] bg-[#c17f3e]/5">
            <CardContent className="p-5">
              <div className="flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#c17f3e]/10 text-[#c17f3e]">
                  <Pencil className="size-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-card-foreground">Assisted Encoding Mode</h4>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    For farmers with limited digital access, field workers can use Assisted Encoding mode to input data on their behalf. This mobile-optimized interface uses simplified forms, voice input support, and offline capability.
                  </p>
                  <Button size="sm" className="mt-3 bg-[#c17f3e] text-[#faf6f1] hover:bg-[#a96c32]">
                    <Eye className="size-3.5 mr-1.5" />
                    Preview Assisted Mode
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users">
          <Card className="border-border">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-secondary/30">
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">User</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Role</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Last Active</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentUsers.map((u) => (
                      <tr key={u.name} className="border-b border-border/50">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="flex size-8 items-center justify-center rounded-full bg-secondary text-primary">
                              <User className="size-3.5" />
                            </div>
                            <span className="font-medium text-card-foreground">{u.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant="outline" className="text-xs text-muted-foreground border-border">
                            {u.role}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">{u.lastActive}</td>
                        <td className="px-4 py-3">
                          <Badge
                            variant="secondary"
                            className={
                              u.status === "Online"
                                ? "bg-[#4a6741]/10 text-[#4a6741] border-none text-xs"
                                : "bg-muted text-muted-foreground border-none text-xs"
                            }
                          >
                            {u.status}
                          </Badge>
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
