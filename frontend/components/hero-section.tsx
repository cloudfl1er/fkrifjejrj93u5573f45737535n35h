"use client"

import { useRef, useState, useEffect } from "react"
import { Crosshair, Trophy, Wallet, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n"
import { useSettings } from "@/lib/settings"
import { cn } from "@/lib/utils"

const heroTranslations: Record<string, Record<string, string>> = {
  ru: {
    title: "Дуэли CS2 на деньги",
    subtitle: "Зарабатывай на своем хобби и таланте",
    description: "Присоединяйся к тысячам игроков, которые уже зарабатывают на своих навыках в Counter-Strike 2",
    cta: "Начать играть",
    feature1: "Честные дуэли 1 на 1",
    feature2: "Быстрые выплаты",
    feature3: "Защита от читеров",
    feature4: "Турниры каждый день",
  },
  en: {
    title: "CS2 Duels for Money",
    subtitle: "Earn from your hobby and talent",
    description: "Join thousands of players already earning from their Counter-Strike 2 skills",
    cta: "Start Playing",
    feature1: "Fair 1v1 duels",
    feature2: "Fast payouts",
    feature3: "Anti-cheat protection",
    feature4: "Daily tournaments",
  },
  de: {
    title: "CS2 Duelle um Geld",
    subtitle: "Verdiene mit deinem Hobby und Talent",
    description: "Schließe dich Tausenden von Spielern an, die bereits mit ihren Counter-Strike 2 Fähigkeiten verdienen",
    cta: "Jetzt spielen",
    feature1: "Faire 1v1 Duelle",
    feature2: "Schnelle Auszahlungen",
    feature3: "Anti-Cheat Schutz",
    feature4: "Tägliche Turniere",
  },
  zh: {
    title: "CS2 金钱对决",
    subtitle: "用你的爱好和才华赚钱",
    description: "加入成千上万已经通过Counter-Strike 2技能赚钱的玩家",
    cta: "开始游戏",
    feature1: "公平的1v1对决",
    feature2: "快速支付",
    feature3: "防作弊保护",
    feature4: "每日锦标赛",
  },
  fr: {
    title: "Duels CS2 pour de l'argent",
    subtitle: "Gagnez de votre hobby et talent",
    description: "Rejoignez des milliers de joueurs qui gagnent déjà avec leurs compétences Counter-Strike 2",
    cta: "Commencer à jouer",
    feature1: "Duels 1v1 équitables",
    feature2: "Paiements rapides",
    feature3: "Protection anti-triche",
    feature4: "Tournois quotidiens",
  },
  es: {
    title: "Duelos CS2 por dinero",
    subtitle: "Gana con tu hobby y talento",
    description: "Únete a miles de jugadores que ya ganan con sus habilidades en Counter-Strike 2",
    cta: "Empezar a jugar",
    feature1: "Duelos 1v1 justos",
    feature2: "Pagos rápidos",
    feature3: "Protección anti-trampas",
    feature4: "Torneos diarios",
  },
}

interface HeroSectionProps {
  onLoginClick: () => void
}

export function HeroSection({ onLoginClick }: HeroSectionProps) {
  const { language } = useI18n()
  const { effectsEnabled } = useSettings()
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const getText = (key: string) => {
    return heroTranslations[language]?.[key] || heroTranslations.en[key] || key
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

  const features = [
    { icon: Crosshair, text: getText("feature1") },
    { icon: Wallet, text: getText("feature2") },
    { icon: Shield, text: getText("feature3") },
    { icon: Trophy, text: getText("feature4") },
  ]

  return (
    <section
      ref={sectionRef}
      className={cn(
        "relative overflow-hidden rounded-2xl bg-gradient-to-br from-card via-card to-primary/5 border border-border p-6 sm:p-10 transition-all duration-700",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
    >
      {/* Background decorations */}
      {effectsEnabled && (
        <>
          <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-accent/10 blur-2xl" />
        </>
      )}

      <div className="relative z-10 text-center max-w-2xl mx-auto">
        {/* Main heading */}
        <h1 
          className={cn(
            "text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-3 transition-all duration-500 delay-100",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          <span className="text-primary">Duel</span>CS2
        </h1>

        <h2 
          className={cn(
            "text-xl sm:text-2xl font-semibold text-foreground mb-2 transition-all duration-500 delay-200",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          {getText("title")}
        </h2>

        <p 
          className={cn(
            "text-lg sm:text-xl text-primary font-medium mb-4 transition-all duration-500 delay-300",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          {getText("subtitle")}
        </p>

        <p 
          className={cn(
            "text-muted-foreground mb-8 transition-all duration-500 delay-400",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          {getText("description")}
        </p>

        {/* CTA Button */}
        <div
          className={cn(
            "mb-8 transition-all duration-500 delay-500",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          <Button
            onClick={onLoginClick}
            size="lg"
            className={`bg-[#171a21] hover:bg-[#2a475e] text-white gap-3 px-8 h-14 text-lg ${
              effectsEnabled ? "shadow-lg hover:shadow-xl transition-shadow" : ""
            }`}
          >
            <svg 
              className="h-6 w-6" 
              viewBox="0 0 24 24" 
              fill="currentColor"
            >
              <path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.253 0-2.265-1.014-2.265-2.265z"/>
            </svg>
            {getText("cta")}
          </Button>
        </div>

        {/* Features */}
        <div 
          className={cn(
            "grid grid-cols-2 sm:grid-cols-4 gap-4 transition-all duration-500 delay-600",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="flex flex-col items-center gap-2 p-3 rounded-lg bg-secondary/50"
              >
                <Icon className="h-5 w-5 text-primary" />
                <span className="text-xs sm:text-sm text-muted-foreground text-center">
                  {feature.text}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
