'use client'

import React, { useState } from 'react'
import LoginScreen from '@/components/LoginScreen'
import DashboardScreen from '@/components/DashboardScreen'
import MarketLinkageScreen from '@/components/MarketLinkageScreen'

type UserRole = null | 'buyer' | 'farmer' | 'manager' | 'dashboard'

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<UserRole>(null)

  const handleLogin = (role: Exclude<UserRole, null>) => {
    setCurrentScreen(role === 'buyer' ? 'dashboard' : role)
  }

  const handleLogout = () => {
    setCurrentScreen(null)
  }

  if (currentScreen === null) {
    return <LoginScreen onLogin={handleLogin} />
  }

  if (currentScreen === 'dashboard') {
    return (
      <DashboardScreen 
        onLogout={handleLogout}
        onViewMarket={() => setCurrentScreen('dashboard')}
      />
    )
  }

  return <LoginScreen onLogin={handleLogin} />
}
