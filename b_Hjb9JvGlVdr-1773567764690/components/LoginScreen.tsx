'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Coffee, Leaf, Users } from 'lucide-react'

interface LoginScreenProps {
  onLogin: (role: 'buyer' | 'farmer' | 'manager') => void
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [selectedRole, setSelectedRole] = useState<'buyer' | 'farmer' | 'manager' | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showLoginForm, setShowLoginForm] = useState(false)

  const roleOptions = [
    {
      id: 'buyer',
      label: 'Buyer',
      description: 'Coffee importer or retailer',
      icon: Users,
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'farmer',
      label: 'Farmer',
      description: 'Coffee producer',
      icon: Leaf,
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'manager',
      label: 'Group Manager',
      description: 'Cooperative or association leader',
      icon: Coffee,
      color: 'from-amber-600 to-amber-700'
    }
  ]

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (email && password && selectedRole) {
      onLogin(selectedRole as 'buyer' | 'farmer' | 'manager')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-amber-50 flex flex-col items-center justify-center p-4">
      {/* Header Section */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Coffee className="w-10 h-10 text-primary" />
          <h1 className="text-4xl font-bold text-foreground">KapeKONEK</h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-md mx-auto">
          Coffee Market Linkage & Advisory Knowledge Hub
        </p>
        <p className="text-sm text-muted-foreground mt-2">
          Connecting coffee farmers, traders, and buyers across markets
        </p>
      </div>

      {/* Main Content */}
      <div className="w-full max-w-2xl">
        {!showLoginForm ? (
          // Role Selection Screen
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-foreground mb-2">
                Select Your Role
              </h2>
              <p className="text-muted-foreground">
                Choose your role to access the platform
              </p>
            </div>

            {/* Role Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {roleOptions.map((role) => {
                const IconComponent = role.icon
                const isSelected = selectedRole === role.id
                return (
                  <Card
                    key={role.id}
                    className={`p-6 cursor-pointer transition-all transform ${
                      isSelected
                        ? 'ring-2 ring-primary shadow-lg scale-105'
                        : 'hover:shadow-lg hover:scale-102'
                    }`}
                    onClick={() => {
                      setSelectedRole(role.id as any)
                      setShowLoginForm(true)
                    }}
                  >
                    <div className="flex flex-col items-center text-center gap-4">
                      <div className={`p-4 rounded-lg bg-gradient-to-br ${role.color}`}>
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground text-lg">
                          {role.label}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {role.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                )
              })}
            </div>

            {/* System Diagram Info */}
            <div className="bg-white rounded-lg p-6 border border-border">
              <h3 className="font-semibold text-foreground mb-3">System Model</h3>
              <p className="text-sm text-muted-foreground mb-3">
                KapeKONEK connects three main stakeholder groups:
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">1.</span>
                  <span><strong>Farmers:</strong> Coffee producers who upload harvest details and quality information</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">2.</span>
                  <span><strong>Group Managers:</strong> Aggregate farmer data, manage logistics, and quality assurance</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">3.</span>
                  <span><strong>Buyers:</strong> Browse market listings, compare prices, and establish direct connections</span>
                </li>
              </ul>
            </div>
          </div>
        ) : (
          // Login Form
          <Card className="p-8 space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-foreground mb-2">
                {roleOptions.find(r => r.id === selectedRole)?.label} Login
              </h2>
              <button
                onClick={() => setShowLoginForm(false)}
                className="text-sm text-primary hover:underline mt-2"
              >
                Change role
              </button>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email Address
                </label>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Password
                </label>
                <Input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full"
                />
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                >
                  Sign In
                </Button>
              </div>

              <div className="text-center text-sm text-muted-foreground">
                Don't have an account?{' '}
                <button className="text-primary hover:underline font-medium">
                  Sign up here
                </button>
              </div>
            </form>
          </Card>
        )}
      </div>

      {/* Footer */}
      <div className="mt-12 text-center text-sm text-muted-foreground">
        <p>Empowering coffee farmers and sustainable trade practices</p>
      </div>
    </div>
  )
}
