"use client"

import { useState, useEffect, useRef } from "react"
import { MapPin, Coins, TrendingUp } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useI18n } from "@/lib/i18n"
import { useSettings } from "@/lib/settings"
import { cn } from "@/lib/utils"

const duelsData = [
  {
    id: 1,
    username: "ProPlayer228",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=pro1",
    level: 67,
    map: "Mirage",
    amount: 50,
    odds: "1.8x",
  },
  {
    id: 2,
    username: "HeadshotKing",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=king2",
    level: 45,
    map: "Dust 2",
    amount: 25,
    odds: "2.0x",
  },
  {
    id: 3,
    username: "SniperElite",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sniper3",
    level: 38,
    map: "Inferno",
    amount: 100,
    odds: "1.5x",
  },
  {
    id: 4,
    username: "FlashMaster",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=flash4",
    level: 22,
    map: "Nuke",
    amount: 15,
    odds: "2.2x",
  },
  {
    id: 5,
    username: "AimBot9000",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=aim5",
    level: 89,
    map: "Ancient",
    amount: 250,
    odds: "1.3x",
  },
  {
    id: 6,
    username: "CyberNinja",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ninja6",
    level: 12,
    map: "Vertigo",
    amount: 10,
    odds: "2.5x",
  },
]

interface GuestDuelsSectionProps {
  onLoginClick: () => void
}

export function GuestDuelsSection({ onLoginClick }: GuestDuelsSectionProps) {
  const { t } = useI18n()
  const { effectsEnabled } = useSettings()
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const getLevelColor = (level: number) => {
    if (level >= 50) return "text-accent bg-accent/20 border-accent/50"
    if (level >= 30) return "text-primary bg-primary/20 border-primary/50"
    if (level >= 15) return "text-blue-400 bg-blue-400/20 border-blue-400/50"
    return "text-muted-foreground bg-muted border-border"
  }

  return (
    <section 
      ref={sectionRef}
      className={cn(
        "mt-8 transition-all duration-700 delay-200",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
    >
      <h2 className="mb-4 text-xl font-semibold text-foreground">
        {t("recommendedDuels")}
      </h2>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {duelsData.map((duel, index) => (
          <div
            key={duel.id}
            className={cn(
              "transition-all duration-500",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
            style={{ transitionDelay: `${300 + index * 100}ms` }}
          >
            <Card
              className={cn(
                "group relative overflow-hidden border-border bg-card transition-all duration-300 hover:border-primary/50 cursor-pointer h-full",
                effectsEnabled && "hover:glow-primary"
              )}
              onClick={onLoginClick}
            >
              <CardContent className="p-4 flex flex-col h-full">
                {/* User Info */}
                <div className="mb-4 flex items-center gap-3">
                  <div className="relative shrink-0">
                    <Avatar className="h-12 w-12 border-2 border-primary/30">
                      <AvatarImage src={duel.avatar} alt={duel.username} />
                      <AvatarFallback className="bg-secondary text-secondary-foreground">
                        {duel.username[0]}
                      </AvatarFallback>
                    </Avatar>
                    {effectsEnabled && (
                      <div className="absolute -inset-1 -z-10 rounded-full bg-primary/20 opacity-0 blur-md transition-opacity group-hover:opacity-100" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-foreground text-sm truncate max-w-[120px]">
                        {duel.username}
                      </span>
                      <Badge
                        variant="outline"
                        className={cn("text-xs shrink-0", getLevelColor(duel.level))}
                      >
                        {t("level")} {duel.level}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Duel Info */}
                <div className="space-y-3 flex-1">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-primary shrink-0" />
                    <span className="text-muted-foreground">{t("map")}:</span>
                    <span className="font-medium text-foreground">{duel.map}</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    <Coins className="h-4 w-4 text-accent shrink-0" />
                    <span className="text-muted-foreground">{t("bet")}:</span>
                    <span className="font-bold text-accent">${duel.amount}</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    <TrendingUp className="h-4 w-4 text-primary shrink-0" />
                    <span className="text-muted-foreground">{t("odds")}:</span>
                    <span className="font-medium text-foreground">{duel.odds}</span>
                  </div>
                </div>

                {/* Action Button */}
                <Button
                  className="mt-4 w-full bg-primary text-primary-foreground hover:bg-primary/90 text-sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    onLoginClick()
                  }}
                >
                  {t("details")}
                </Button>
              </CardContent>

              {/* Decorative corner */}
              {effectsEnabled && (
                <div className="absolute -right-8 -top-8 h-16 w-16 rounded-full bg-primary/10 blur-2xl transition-all group-hover:bg-primary/20" />
              )}
            </Card>
          </div>
        ))}
      </div>
    </section>
  )
}
