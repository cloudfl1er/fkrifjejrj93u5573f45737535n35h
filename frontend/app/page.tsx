"use client"

import { useState } from "react"
import { GuestHeader } from "@/components/guest-header"
import { HeroSection } from "@/components/hero-section"
import { SiteStatsSection } from "@/components/site-stats-section"
import { GuestDuelsSection } from "@/components/guest-duels-section"
import { LoginModal } from "@/components/login-modal"
import { GuestFooterNav } from "@/components/guest-footer-nav"

export default function LandingPage() {
  const [loginModalOpen, setLoginModalOpen] = useState(false)

  const handleLoginClick = () => {
    setLoginModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <GuestHeader onLoginClick={handleLoginClick} />
      
      <main className="container mx-auto px-4 pb-24 pt-6">
        <HeroSection onLoginClick={handleLoginClick} />
        <SiteStatsSection />
        <GuestDuelsSection onLoginClick={handleLoginClick} />
      </main>

      <GuestFooterNav onLoginClick={handleLoginClick} />

      <LoginModal 
        open={loginModalOpen} 
        onOpenChange={setLoginModalOpen} 
      />
    </div>
  )
}
