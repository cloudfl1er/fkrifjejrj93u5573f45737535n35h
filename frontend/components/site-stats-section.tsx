"use client"

import { useRef, useState, useEffect } from "react"
import { Users, DollarSign, Trophy, Gamepad2, TrendingUp, Shield, Zap } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { useSettings } from "@/lib/settings"
import { cn, formatNumber } from "@/lib/utils"

const statsTranslations: Record<string, Record<string, string>> = {
  ru: {
    totalUsers: "Активных игроков",
    totalEarned: "Выплачено игрокам",
    topSite: "Платформа #1",
    topSiteDesc: "для дуэлей в CS2",
    earnTitle: "Заработай на своем таланте",
    earnDesc: "Присоединяйся к тысячам игроков и начни зарабатывать уже сегодня",
    fairPlay: "Честная игра",
    fairPlayDesc: "Античит и верификация",
    fastPayout: "Быстрые выплаты",
    fastPayoutDesc: "Вывод за 5 минут",
    support: "Поддержка 24/7",
    supportDesc: "Всегда на связи",
  },
  en: {
    totalUsers: "Active players",
    totalEarned: "Paid to players",
    topSite: "Platform #1",
    topSiteDesc: "for CS2 duels",
    earnTitle: "Earn with your talent",
    earnDesc: "Join thousands of players and start earning today",
    fairPlay: "Fair play",
    fairPlayDesc: "Anti-cheat & verification",
    fastPayout: "Fast payouts",
    fastPayoutDesc: "Withdrawal in 5 minutes",
    support: "24/7 Support",
    supportDesc: "Always online",
  },
  de: {
    totalUsers: "Aktive Spieler",
    totalEarned: "An Spieler ausgezahlt",
    topSite: "Plattform #1",
    topSiteDesc: "für CS2 Duelle",
    earnTitle: "Verdiene mit deinem Talent",
    earnDesc: "Schließe dich tausenden Spielern an",
    fairPlay: "Faires Spiel",
    fairPlayDesc: "Anti-Cheat & Verifizierung",
    fastPayout: "Schnelle Auszahlung",
    fastPayoutDesc: "Auszahlung in 5 Minuten",
    support: "24/7 Support",
    supportDesc: "Immer online",
  },
  zh: {
    totalUsers: "活跃玩家",
    totalEarned: "已支付给玩家",
    topSite: "平台 #1",
    topSiteDesc: "CS2对决",
    earnTitle: "用您的才华赚钱",
    earnDesc: "加入数千名玩家，立即开始赚钱",
    fairPlay: "公平游戏",
    fairPlayDesc: "反作弊和验证",
    fastPayout: "快速提现",
    fastPayoutDesc: "5分钟内提现",
    support: "24/7支持",
    supportDesc: "随时在线",
  },
  fr: {
    totalUsers: "Joueurs actifs",
    totalEarned: "Payé aux joueurs",
    topSite: "Plateforme #1",
    topSiteDesc: "pour les duels CS2",
    earnTitle: "Gagnez avec votre talent",
    earnDesc: "Rejoignez des milliers de joueurs",
    fairPlay: "Jeu équitable",
    fairPlayDesc: "Anti-triche & vérification",
    fastPayout: "Paiements rapides",
    fastPayoutDesc: "Retrait en 5 minutes",
    support: "Support 24/7",
    supportDesc: "Toujours en ligne",
  },
  es: {
    totalUsers: "Jugadores activos",
    totalEarned: "Pagado a jugadores",
    topSite: "Plataforma #1",
    topSiteDesc: "para duelos CS2",
    earnTitle: "Gana con tu talento",
    earnDesc: "Únete a miles de jugadores",
    fairPlay: "Juego limpio",
    fairPlayDesc: "Anti-trampas y verificación",
    fastPayout: "Pagos rápidos",
    fastPayoutDesc: "Retiro en 5 minutos",
    support: "Soporte 24/7",
    supportDesc: "Siempre en línea",
  },
}

// Animated counter hook
function useCountUp(end: number, duration: number = 2000, start: boolean = false) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return

    let startTime: number | null = null
    let animationFrame: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      
      setCount(Math.floor(progress * end))
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationFrame)
  }, [end, duration, start])

  return count
}

export function SiteStatsSection() {
  const { language } = useI18n()
  const { effectsEnabled } = useSettings()
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const getText = (key: string) => {
    return statsTranslations[language]?.[key] || statsTranslations.en[key] || key
  }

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

  const usersCount = useCountUp(125847, 2000, isVisible)
  const earnedCount = useCountUp(2, 2000, isVisible)

  return (
    <section
      ref={sectionRef}
      className={cn(
        "mt-8 transition-all duration-700 delay-100",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
    >
      {/* Main Stats Row */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
        {/* Users Count */}
        <div
          className={cn(
            "relative overflow-hidden rounded-2xl bg-card border border-border p-4 sm:p-6 transition-all duration-500",
            effectsEnabled && "hover:border-primary/50",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
          style={{ transitionDelay: "200ms" }}
        >
          <div className="flex flex-col items-center text-center">
            <div className="mb-2 sm:mb-3 rounded-full bg-primary/10 p-2 sm:p-3">
              <Users className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
            </div>
            <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-primary mb-1">
              {formatNumber(usersCount)}
            </p>
            <p className="text-[10px] sm:text-xs text-muted-foreground leading-tight">
              {getText("totalUsers")}
            </p>
          </div>
          {effectsEnabled && (
            <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-primary/5 blur-2xl" />
          )}
        </div>

        {/* Total Earned */}
        <div
          className={cn(
            "relative overflow-hidden rounded-2xl bg-card border border-border p-4 sm:p-6 transition-all duration-500",
            effectsEnabled && "hover:border-accent/50",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
          style={{ transitionDelay: "300ms" }}
        >
          <div className="flex flex-col items-center text-center">
            <div className="mb-2 sm:mb-3 rounded-full bg-accent/10 p-2 sm:p-3">
              <DollarSign className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
            </div>
            <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-accent mb-1">
              ${earnedCount}M+
            </p>
            <p className="text-[10px] sm:text-xs text-muted-foreground leading-tight">
              {getText("totalEarned")}
            </p>
          </div>
          {effectsEnabled && (
            <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-accent/5 blur-2xl" />
          )}
        </div>

        {/* Top Platform */}
        <div
          className={cn(
            "relative overflow-hidden rounded-2xl bg-card border border-border p-4 sm:p-6 transition-all duration-500",
            effectsEnabled && "hover:border-primary/50",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
          style={{ transitionDelay: "400ms" }}
        >
          <div className="flex flex-col items-center text-center">
            <div className="mb-2 sm:mb-3 rounded-full bg-primary/10 p-2 sm:p-3">
              <Trophy className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
            </div>
            <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-primary mb-1">
              #1
            </p>
            <p className="text-[10px] sm:text-xs text-muted-foreground leading-tight">
              {getText("topSiteDesc")}
            </p>
          </div>
          {effectsEnabled && (
            <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-primary/5 blur-2xl" />
          )}
        </div>
      </div>

      {/* Earn With Talent Banner */}
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/20 via-accent/10 to-primary/20 border border-primary/30 p-5 sm:p-8 mb-6 transition-all duration-500",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
        style={{ transitionDelay: "500ms" }}
      >
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
          <div className="shrink-0">
            <div className="rounded-full bg-primary/20 p-4">
              <Gamepad2 className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
            </div>
          </div>
          <div className="text-center sm:text-left flex-1">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-foreground mb-1">
              {getText("earnTitle")}
            </h3>
            <p className="text-sm text-muted-foreground">
              {getText("earnDesc")}
            </p>
          </div>
          <div className="shrink-0">
            <TrendingUp className="h-6 w-6 sm:h-8 sm:w-8 text-accent" />
          </div>
        </div>
        {effectsEnabled && (
          <>
            <div className="absolute -left-8 -bottom-8 h-32 w-32 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent/10 blur-3xl" />
          </>
        )}
      </div>

      {/* Features Row */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        {/* Fair Play */}
        <div
          className={cn(
            "rounded-xl bg-card/50 border border-border/50 p-3 sm:p-4 text-center transition-all duration-500",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
          style={{ transitionDelay: "600ms" }}
        >
          <Shield className="h-5 w-5 sm:h-6 sm:w-6 text-primary mx-auto mb-2" />
          <p className="text-xs sm:text-sm font-medium text-foreground mb-0.5">
            {getText("fairPlay")}
          </p>
          <p className="text-[10px] sm:text-xs text-muted-foreground hidden sm:block">
            {getText("fairPlayDesc")}
          </p>
        </div>

        {/* Fast Payout */}
        <div
          className={cn(
            "rounded-xl bg-card/50 border border-border/50 p-3 sm:p-4 text-center transition-all duration-500",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
          style={{ transitionDelay: "700ms" }}
        >
          <Zap className="h-5 w-5 sm:h-6 sm:w-6 text-accent mx-auto mb-2" />
          <p className="text-xs sm:text-sm font-medium text-foreground mb-0.5">
            {getText("fastPayout")}
          </p>
          <p className="text-[10px] sm:text-xs text-muted-foreground hidden sm:block">
            {getText("fastPayoutDesc")}
          </p>
        </div>

        {/* Support */}
        <div
          className={cn(
            "rounded-xl bg-card/50 border border-border/50 p-3 sm:p-4 text-center transition-all duration-500",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
          style={{ transitionDelay: "800ms" }}
        >
          <Users className="h-5 w-5 sm:h-6 sm:w-6 text-primary mx-auto mb-2" />
          <p className="text-xs sm:text-sm font-medium text-foreground mb-0.5">
            {getText("support")}
          </p>
          <p className="text-[10px] sm:text-xs text-muted-foreground hidden sm:block">
            {getText("supportDesc")}
          </p>
        </div>
      </div>
    </section>
  )
}
