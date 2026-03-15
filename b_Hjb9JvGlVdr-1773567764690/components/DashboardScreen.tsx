'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { 
  LogOut, 
  ShoppingCart, 
  TrendingUp, 
  Users, 
  AlertCircle,
  MapPin,
  Calendar,
  Search
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import MarketLinkageScreen from './MarketLinkageScreen'

interface DashboardScreenProps {
  onLogout: () => void
  onViewMarket: () => void
}

export default function DashboardScreen({ onLogout, onViewMarket }: DashboardScreenProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'market' | 'orders'>('overview')
  const [searchQuery, setSearchQuery] = useState('')

  // Sample buyer data
  const buyerProfile = {
    name: 'Golden Star Coffee Imports',
    email: 'buyer@goldenstar.com',
    location: 'Manila, Philippines',
    totalOrders: 24,
    activeSuppliers: 8,
    totalSpent: '₱2,450,000'
  }

  const dashboardStats = [
    {
      label: 'Active Suppliers',
      value: buyerProfile.activeSuppliers,
      icon: Users,
      color: 'text-blue-500'
    },
    {
      label: 'Total Orders',
      value: buyerProfile.totalOrders,
      icon: ShoppingCart,
      color: 'text-green-500'
    },
    {
      label: 'Avg. Price per kg',
      value: '₱450',
      icon: TrendingUp,
      color: 'text-amber-600'
    }
  ]

  const recentOrders = [
    {
      id: 'ORD-001',
      supplier: 'Benguet Coffee Coop',
      status: 'Delivered',
      date: '2024-03-10',
      quantity: '500 kg'
    },
    {
      id: 'ORD-002',
      supplier: 'Cordillera Farmers Union',
      status: 'In Transit',
      date: '2024-03-08',
      quantity: '750 kg'
    },
    {
      id: 'ORD-003',
      supplier: 'Bukidnon Coffee Growers',
      status: 'Processing',
      date: '2024-03-05',
      quantity: '300 kg'
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header/Navigation */}
      <header className="bg-primary text-primary-foreground sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-foreground text-primary rounded-lg flex items-center justify-center font-bold">
              K
            </div>
            <div>
              <h1 className="text-xl font-bold">KapeKONEK</h1>
              <p className="text-xs text-primary-foreground/80">Buyer Dashboard</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">{buyerProfile.name}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={onLogout}
              className="bg-primary-foreground/20 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/30"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      {activeTab === 'market' ? (
        <MarketLinkageScreen onBack={() => setActiveTab('overview')} />
      ) : (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Tabs */}
          <div className="flex gap-2 mb-8 border-b border-border">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
                activeTab === 'overview'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('market')}
              className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
                activeTab === 'market'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              Market Linkage
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
                activeTab === 'orders'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              Order History
            </button>
          </div>

          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Key Metrics */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Dashboard Overview</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {dashboardStats.map((stat, idx) => {
                    const Icon = stat.icon
                    return (
                      <Card key={idx} className="p-6 border border-border hover:shadow-lg transition-shadow">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                            <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                          </div>
                          <Icon className={`w-8 h-8 ${stat.color}`} />
                        </div>
                      </Card>
                    )
                  })}
                </div>
              </div>

              {/* Alert */}
              <Card className="p-4 bg-blue-50 border border-blue-200 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-blue-900 mb-1">New Listings Available</h3>
                  <p className="text-sm text-blue-800">
                    5 new coffee listings from verified farmers added this week. Check Market Linkage to browse.
                  </p>
                </div>
              </Card>

              {/* Recent Orders */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-foreground">Recent Orders</h2>
                  <button
                    onClick={() => setActiveTab('orders')}
                    className="text-primary hover:underline text-sm font-medium"
                  >
                    View All →
                  </button>
                </div>
                
                <div className="space-y-3">
                  {recentOrders.map((order) => (
                    <Card key={order.id} className="p-4 border border-border hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className="font-semibold text-foreground">{order.supplier}</p>
                          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {order.date}
                            </span>
                            <span>{order.quantity}</span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              Order {order.id}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              order.status === 'Delivered'
                                ? 'bg-green-100 text-green-700'
                                : order.status === 'In Transit'
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-yellow-100 text-yellow-700'
                            }`}
                          >
                            {order.status}
                          </span>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Call-to-Action */}
              <Card className="p-8 bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 text-center">
                <h3 className="text-xl font-bold text-foreground mb-3">Explore Available Coffee Listings</h3>
                <p className="text-muted-foreground mb-6">
                  Browse verified coffee suppliers and compare prices, varieties, and quality metrics
                </p>
                <Button
                  onClick={() => setActiveTab('market')}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                >
                  View Market Linkage
                </Button>
              </Card>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mb-6">Order History</h2>
              {recentOrders.map((order) => (
                <Card key={order.id} className="p-4 border border-border hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">{order.supplier}</p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {order.date}
                        </span>
                        <span>{order.quantity}</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          Order {order.id}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          order.status === 'Delivered'
                            ? 'bg-green-100 text-green-700'
                            : order.status === 'In Transit'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {order.status}
                      </span>
                      <Button variant="outline" size="sm">
                        Details
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </main>
      )}
    </div>
  )
}
