"use client"

import { MapPin, Coins, TrendingUp } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useI18n } from "@/lib/i18n"
import { useSettings } from "@/lib/settings"

interface DuelCardProps {
  duel: {
    id: number
    username: string
    avatar: string
    level: number
    map: string
    amount: number
    odds: string
  }
  onOpenModal: () => void
}

export function DuelCard({ duel, onOpenModal }: DuelCardProps) {
  const { t } = useI18n()
  const { effectsEnabled } = useSettings()

  const getLevelColor = (level: number) => {
    if (level >= 50) return "text-accent bg-accent/20 border-accent/50"
    if (level >= 30) return "text-primary bg-primary/20 border-primary/50"
    if (level >= 15) return "text-blue-400 bg-blue-400/20 border-blue-400/50"
    return "text-muted-foreground bg-muted border-border"
  }

  return (
    <Card
      className={`group relative overflow-hidden border-border bg-card transition-all duration-300 hover:border-primary/50 cursor-pointer ${
        effectsEnabled ? "hover:glow-primary" : ""
      }`}
      onClick={onOpenModal}
    >
      <CardContent className="p-3 sm:p-4">
        {/* User Info */}
        <div className="mb-3 sm:mb-4 flex items-center gap-2 sm:gap-3">
          <div className="relative shrink-0">
            <Avatar className="h-10 w-10 sm:h-12 sm:w-12 border-2 border-primary/30">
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
            <div className="flex items-center gap-1 sm:gap-2 flex-wrap">
              <span className="font-semibold text-foreground text-sm sm:text-base truncate">{duel.username}</span>
              <Badge
                variant="outline"
                className={`text-[10px] sm:text-xs ${getLevelColor(duel.level)}`}
              >
                {t("level")} {duel.level}
              </Badge>
            </div>
          </div>
        </div>

        {/* Duel Info */}
        <div className="space-y-2 sm:space-y-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary shrink-0" />
            <span className="text-muted-foreground">{t("map")}:</span>
            <span className="font-medium text-foreground">{duel.map}</span>
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <Coins className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-accent shrink-0" />
            <span className="text-muted-foreground">{t("bet")}:</span>
            <span className="font-bold text-accent">${duel.amount}</span>
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <TrendingUp className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary shrink-0" />
            <span className="text-muted-foreground">{t("odds")}:</span>
            <span className="font-medium text-foreground">{duel.odds}</span>
          </div>
        </div>

        {/* Action Button */}
        <Button
          className="mt-3 sm:mt-4 w-full bg-primary text-primary-foreground hover:bg-primary/90 text-sm"
          onClick={(e) => {
            e.stopPropagation()
            onOpenModal()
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
  )
}
