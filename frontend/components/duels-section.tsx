"use client"

import { useState, useEffect, useRef } from "react"
import { DuelCard } from "@/components/duel-card"
import { DuelModal } from "@/components/duel-modal"
import { useI18n } from "@/lib/i18n"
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

export function DuelsSection() {
  const { t } = useI18n()
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedDuel, setSelectedDuel] = useState<typeof duelsData[0] | null>(null)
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

  const handleOpenModal = (duel: typeof duelsData[0]) => {
    setSelectedDuel(duel)
    setModalOpen(true)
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

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {duelsData.map((duel, index) => (
          <div
            key={duel.id}
            className={cn(
              "transition-all duration-500",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
            style={{ transitionDelay: `${300 + index * 100}ms` }}
          >
            <DuelCard 
              duel={duel} 
              onOpenModal={() => handleOpenModal(duel)}
            />
          </div>
        ))}
      </div>

      <DuelModal 
        open={modalOpen} 
        onOpenChange={setModalOpen} 
        duel={selectedDuel}
      />
    </section>
  )
}
