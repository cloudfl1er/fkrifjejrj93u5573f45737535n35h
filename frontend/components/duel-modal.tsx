"use client"

import { ExternalLink, MapPin, Coins, Zap, User } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useI18n } from "@/lib/i18n"
import { useSettings } from "@/lib/settings"

interface DuelModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  duel: {
    id: number
    username: string
    avatar: string
    level: number
    map: string
    amount: number
    odds: string
  } | null
}

export function DuelModal({ open, onOpenChange, duel }: DuelModalProps) {
  const { t } = useI18n()
  const { effectsEnabled } = useSettings()

  if (!duel) return null

  const potentialWin = Math.floor(duel.amount * 1.9)

  const getLevelColor = (level: number) => {
    if (level >= 50) return "text-accent bg-accent/20 border-accent/50"
    if (level >= 30) return "text-primary bg-primary/20 border-primary/50"
    if (level >= 15) return "text-blue-400 bg-blue-400/20 border-blue-400/50"
    return "text-muted-foreground bg-muted border-border"
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md border-primary/20 bg-card/95 backdrop-blur-xl overflow-hidden">
        {/* Decorative background */}
        {effectsEnabled && (
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-accent/10 blur-3xl" />
          </div>
        )}

        <DialogHeader className="relative">
          <DialogTitle className="text-xl font-bold text-center">
            {t("duelDetails")}
          </DialogTitle>
          <DialogDescription className="text-center text-muted-foreground">
            {t("duelDescription")}
          </DialogDescription>
        </DialogHeader>

        <div className="relative space-y-6 py-4">
          {/* Player Info */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <Avatar className={`h-24 w-24 border-4 border-primary/50 ${effectsEnabled ? "shadow-[0_0_30px_rgba(220,80,60,0.3)]" : ""}`}>
                <AvatarImage src={duel.avatar} alt={duel.username} />
                <AvatarFallback className="bg-secondary text-secondary-foreground text-2xl">
                  {duel.username[0]}
                </AvatarFallback>
              </Avatar>
              {effectsEnabled && (
                <div className="absolute -inset-2 rounded-full bg-primary/20 blur-xl -z-10 animate-pulse" />
              )}
            </div>

            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-foreground">{duel.username}</span>
                <Badge variant="outline" className={`${getLevelColor(duel.level)}`}>
                  {t("level")} {duel.level}
                </Badge>
              </div>
              
              <a 
                href={`/profile/${duel.username}`}
                className="flex items-center gap-1 text-sm text-primary hover:text-primary/80 transition-colors"
              >
                <User className="h-3 w-3" />
                {t("viewProfile")}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Duel Details */}
          <div className="space-y-3 rounded-xl border border-border/50 bg-background/50 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span>{t("map")}</span>
              </div>
              <span className="font-semibold text-foreground">{duel.map}</span>
            </div>

            <div className="h-px bg-border/50" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Coins className="h-4 w-4 text-accent" />
                <span>{t("bet")}</span>
              </div>
              <span className="font-bold text-accent">${duel.amount}</span>
            </div>

            <div className="h-px bg-border/50" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Zap className="h-4 w-4 text-green-500" />
                <span>{t("potentialWin")}</span>
              </div>
              <span className="font-bold text-green-500">${potentialWin}</span>
            </div>
          </div>

          {/* Action Button */}
          <Button 
            className={`w-full h-12 text-lg font-bold bg-primary text-primary-foreground hover:bg-primary/90 ${
              effectsEnabled ? "shadow-[0_0_20px_rgba(220,80,60,0.4)] hover:shadow-[0_0_30px_rgba(220,80,60,0.6)]" : ""
            } transition-all duration-300`}
            onClick={() => onOpenChange(false)}
          >
            {t("sendRequest")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
