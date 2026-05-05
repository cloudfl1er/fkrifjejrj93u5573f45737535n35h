"use client"

import { Header } from "@/components/header"
import { FooterNav } from "@/components/footer-nav"
import { RainEffect } from "@/components/rain-effect"
import { useI18n } from "@/lib/i18n"
import { useSettings } from "@/lib/settings"
import { Users, User, Clock } from "lucide-react"

export default function TournamentsPage() {
  const { t } = useI18n()
  const { rainEffect } = useSettings()

  const tournamentTypes = [
    {
      id: "team",
      titleKey: "teamTournament",
      icon: Users,
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80",
      description: "5v5",
    },
    {
      id: "solo",
      titleKey: "soloTournament",
      icon: User,
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80",
      description: "1v1",
    },
  ]

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {rainEffect && <RainEffect />}
      <Header />

      <main className="flex-1 container mx-auto px-4 py-6 pb-24">
        {/* Page Title */}
        <h1 className="text-2xl font-bold mb-6">{t("tournaments")}</h1>

        {/* Tournament Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {tournamentTypes.map((tournament) => {
            const Icon = tournament.icon
            return (
              <div
                key={tournament.id}
                className="relative rounded-xl overflow-hidden border border-border cursor-not-allowed"
              >
                {/* Image with grayscale filter */}
                <div className="aspect-[16/10] relative">
                  <img
                    src={tournament.image}
                    alt={t(tournament.titleKey)}
                    className="w-full h-full object-cover grayscale opacity-60"
                  />
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-black/50" />
                  
                  {/* Coming Soon Badge */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-primary/90 text-primary-foreground px-3 py-1.5 rounded-full text-xs font-semibold">
                    <Clock className="h-3.5 w-3.5" />
                    {t("comingSoon")}
                  </div>
                  
                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <div className="bg-white/10 backdrop-blur-sm rounded-full p-4 mb-3">
                      <Icon className="h-10 w-10" />
                    </div>
                    <h3 className="text-xl font-bold mb-1">{t(tournament.titleKey)}</h3>
                    <p className="text-sm text-white/70">{tournament.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </main>

      <FooterNav />
    </div>
  )
}
