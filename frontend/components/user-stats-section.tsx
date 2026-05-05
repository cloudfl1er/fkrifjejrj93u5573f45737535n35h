"use client"

import { useEffect, useState, useRef } from "react"
import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const statsTranslations: Record<string, Record<string, string>> = {
  ru: {
    kd: "K/D СООТНОШЕНИЕ",
    matches: "ВСЕГО МАТЧЕЙ",
    wins: "ПОБЕДЫ",
    winrate: "ПРОЦЕНТ ПОБЕД",
    earned: "ЗАРАБОТАНО",
    bestPlace: "ЛУЧШЕЕ МЕСТО",
    rank: "РАНГ",
    systemOnline: "СИСТЕМА ОНЛАЙН // ДАННЫЕ СИНХРОНИЗИРОВАНЫ",
  },
  en: {
    kd: "K/D RATIO",
    matches: "TOTAL MATCHES",
    wins: "WINS",
    winrate: "WIN RATE",
    earned: "TOTAL EARNED",
    bestPlace: "BEST PLACE",
    rank: "RANK",
    systemOnline: "SYSTEM ONLINE // DATA SYNCED",
  },
  de: {
    kd: "K/D VERHÄLTNIS",
    matches: "GESAMTE SPIELE",
    wins: "SIEGE",
    winrate: "SIEGRATE",
    earned: "VERDIENT",
    bestPlace: "BESTE PLATZIERUNG",
    rank: "RANG",
    systemOnline: "SYSTEM ONLINE // DATEN SYNCHRONISIERT",
  },
  zh: {
    kd: "K/D 比率",
    matches: "总比赛数",
    wins: "胜利",
    winrate: "胜率",
    earned: "总收益",
    bestPlace: "最佳名次",
    rank: "段位",
    systemOnline: "系统在线 // 数据已同步",
  },
  fr: {
    kd: "RATIO K/D",
    matches: "TOTAL MATCHS",
    wins: "VICTOIRES",
    winrate: "TAUX DE VICTOIRE",
    earned: "TOTAL GAGNÉ",
    bestPlace: "MEILLEUR CLASSEMENT",
    rank: "RANG",
    systemOnline: "SYSTÈME EN LIGNE // DONNÉES SYNCHRONISÉES",
  },
  es: {
    kd: "RATIO K/D",
    matches: "PARTIDAS TOTALES",
    wins: "VICTORIAS",
    winrate: "TASA DE VICTORIA",
    earned: "TOTAL GANADO",
    bestPlace: "MEJOR POSICIÓN",
    rank: "RANGO",
    systemOnline: "SISTEMA EN LÍNEA // DATOS SINCRONIZADOS",
  },
}

function TypewriterText({ text, delay = 0, speed = 30 }: { text: string; delay?: number; speed?: number }) {
  const [displayText, setDisplayText] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [showCursor, setShowCursor] = useState(true)
  const hasStarted = useRef(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    // Reset when text changes
    setDisplayText("")
    setShowCursor(true)
    hasStarted.current = false

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted.current) {
          hasStarted.current = true
          setTimeout(() => {
            setIsTyping(true)
            let index = 0
            const timer = setInterval(() => {
              if (index < text.length) {
                setDisplayText(text.slice(0, index + 1))
                index++
              } else {
                clearInterval(timer)
                setIsTyping(false)
                setTimeout(() => setShowCursor(false), 1000)
              }
            }, speed)
            return () => clearInterval(timer)
          }, delay)
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [text, delay, speed])

  return (
    <span ref={ref} className="font-mono">
      {displayText}
      <span 
        className={cn(
          "inline-block w-2 h-4 ml-0.5 bg-primary align-middle transition-opacity",
          showCursor ? (isTyping ? "animate-pulse" : "opacity-100") : "opacity-0"
        )} 
      />
    </span>
  )
}

function Crosshair() {
  return (
    <svg 
      viewBox="0 0 200 200" 
      className="w-full h-full text-primary/10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      {/* Outer circle */}
      <circle cx="100" cy="100" r="90" className="text-primary/5" />
      <circle cx="100" cy="100" r="70" className="text-primary/8" />
      <circle cx="100" cy="100" r="50" strokeDasharray="8 4" className="text-primary/10" />
      <circle cx="100" cy="100" r="30" className="text-primary/15" />
      <circle cx="100" cy="100" r="10" className="text-primary/20" />
      
      {/* Cross lines */}
      <line x1="100" y1="5" x2="100" y2="40" strokeWidth="2" className="text-primary/20" />
      <line x1="100" y1="160" x2="100" y2="195" strokeWidth="2" className="text-primary/20" />
      <line x1="5" y1="100" x2="40" y2="100" strokeWidth="2" className="text-primary/20" />
      <line x1="160" y1="100" x2="195" y2="100" strokeWidth="2" className="text-primary/20" />
      
      {/* Inner cross */}
      <line x1="100" y1="60" x2="100" y2="85" strokeWidth="1.5" className="text-primary/30" />
      <line x1="100" y1="115" x2="100" y2="140" strokeWidth="1.5" className="text-primary/30" />
      <line x1="60" y1="100" x2="85" y2="100" strokeWidth="1.5" className="text-primary/30" />
      <line x1="115" y1="100" x2="140" y2="100" strokeWidth="1.5" className="text-primary/30" />
      
      {/* Diagonal ticks */}
      <line x1="130" y1="70" x2="140" y2="60" strokeWidth="1" className="text-primary/15" />
      <line x1="130" y1="130" x2="140" y2="140" strokeWidth="1" className="text-primary/15" />
      <line x1="70" y1="70" x2="60" y2="60" strokeWidth="1" className="text-primary/15" />
      <line x1="70" y1="130" x2="60" y2="140" strokeWidth="1" className="text-primary/15" />
      
      {/* Center dot */}
      <circle cx="100" cy="100" r="3" fill="currentColor" className="text-primary/40" />
    </svg>
  )
}

export function UserStatsSection() {
  const { t, language } = useI18n()
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  const getStatText = (key: string) => {
    return statsTranslations[language]?.[key] || statsTranslations.en[key] || key
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const stats = [
    { labelKey: "kd", value: "1.87" },
    { labelKey: "matches", value: "1,247" },
    { labelKey: "wins", value: "847" },
    { labelKey: "winrate", value: "67.9%" },
    { labelKey: "earned", value: "$1,542" },
    { labelKey: "bestPlace", value: "#3" },
    { labelKey: "rank", value: "DIAMOND III" },
  ]

  return (
    <section ref={sectionRef} className="py-8">
      <div 
        className={cn(
          "relative overflow-hidden rounded-2xl border border-primary/20 bg-card/50 backdrop-blur-sm transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}
      >
        {/* Large crosshair background */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[400px] h-[400px] md:w-[500px] md:h-[500px] animate-pulse" style={{ animationDuration: "4s" }}>
            <Crosshair />
          </div>
        </div>

        {/* Scan line effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div 
            className={cn(
              "absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent",
              isVisible && "animate-scan-line"
            )}
            style={{ top: "0%" }}
          />
        </div>

        {/* Corner brackets */}
        <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-primary/40" />
        <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-primary/40" />
        <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-primary/40" />
        <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-primary/40" />

        {/* Content */}
        <div className="relative z-10 p-4 sm:p-6 md:p-8">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <h2 className="text-sm font-mono uppercase tracking-widest text-primary">
              <TypewriterText text={`// ${t("stats")}`} delay={0} speed={40} />
            </h2>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-4">
            {stats.map((stat, index) => (
              <div 
                key={stat.labelKey}
                className={cn(
                  "relative p-3 sm:p-4 rounded-lg border border-border/30 bg-background/30 backdrop-blur-sm",
                  "hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
                )}
              >
                <div className="text-[10px] sm:text-xs text-muted-foreground font-mono mb-1 tracking-wider truncate">
                  <TypewriterText text={getStatText(stat.labelKey)} delay={300 + index * 150} speed={25} />
                </div>
                <div className="text-lg sm:text-2xl font-bold text-foreground">
                  <TypewriterText text={stat.value} delay={300 + index * 150 + 400} speed={50} />
                </div>
                
                {/* Decorative line */}
                <div className="absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
              </div>
            ))}
          </div>

          {/* Footer status line */}
          <div className="mt-6 flex items-center gap-2 text-xs font-mono text-muted-foreground">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <TypewriterText text={getStatText("systemOnline")} delay={2000} speed={30} />
          </div>
        </div>

        {/* Glowing border effect */}
        <div className="absolute inset-0 rounded-2xl pointer-events-none" style={{
          boxShadow: isVisible ? "inset 0 0 60px rgba(var(--primary), 0.05)" : "none"
        }} />
      </div>
    </section>
  )
}
