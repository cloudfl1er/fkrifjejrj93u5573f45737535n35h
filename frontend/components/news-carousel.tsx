"use client"

import { useCallback, useEffect, useState, useRef } from "react"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n"
import { useSettings } from "@/lib/settings"
import { cn } from "@/lib/utils"

const newsItems = [
  {
    id: 1,
    titleKey: "news1Title",
    descriptionKey: "news1Desc",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&h=400&fit=crop",
    tagKey: "event",
  },
  {
    id: 2,
    titleKey: "news2Title",
    descriptionKey: "news2Desc",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200&h=400&fit=crop",
    tagKey: "tournament",
  },
  {
    id: 3,
    titleKey: "news3Title",
    descriptionKey: "news3Desc",
    image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=1200&h=400&fit=crop",
    tagKey: "update",
  },
  {
    id: 4,
    titleKey: "news4Title",
    descriptionKey: "news4Desc",
    image: "https://images.unsplash.com/photo-1493711662062-fa541f7f0e0b?w=1200&h=400&fit=crop",
    tagKey: "promo",
  },
]

const newsTranslations: Record<string, Record<string, string>> = {
  ru: {
    news1Title: "Major Update 2.0",
    news1Desc: "Новый сезон дуэлей начинается! Призовой фонд $100,000",
    news2Title: "Турнир Champions League",
    news2Desc: "Регистрация открыта. Топ-100 игроков сражаются за главный приз",
    news3Title: "Новые карты добавлены",
    news3Desc: "Ancient, Anubis и Vertigo теперь доступны для дуэлей",
    news4Title: "Бонус для новых игроков",
    news4Desc: "Получите $5 на первую дуэль при регистрации",
  },
  en: {
    news1Title: "Major Update 2.0",
    news1Desc: "New duel season begins! Prize pool $100,000",
    news2Title: "Champions League Tournament",
    news2Desc: "Registration is open. Top 100 players compete for the grand prize",
    news3Title: "New Maps Added",
    news3Desc: "Ancient, Anubis and Vertigo are now available for duels",
    news4Title: "New Player Bonus",
    news4Desc: "Get $5 for your first duel when you register",
  },
  de: {
    news1Title: "Major Update 2.0",
    news1Desc: "Neue Duell-Saison beginnt! Preisgeld $100,000",
    news2Title: "Champions League Turnier",
    news2Desc: "Anmeldung offen. Top-100 Spieler kämpfen um den Hauptpreis",
    news3Title: "Neue Karten hinzugefügt",
    news3Desc: "Ancient, Anubis und Vertigo sind jetzt für Duelle verfügbar",
    news4Title: "Bonus für neue Spieler",
    news4Desc: "Erhalten Sie $5 für Ihr erstes Duell bei der Registrierung",
  },
  zh: {
    news1Title: "重大更新 2.0",
    news1Desc: "新对决赛季开始！奖金池 $100,000",
    news2Title: "冠军联赛锦标赛",
    news2Desc: "报名开放。前100名玩家争夺大奖",
    news3Title: "新增地图",
    news3Desc: "Ancient、Anubis 和 Vertigo 现已可用于对决",
    news4Title: "新玩家奖励",
    news4Desc: "注册即可获得 $5 用于首次对决",
  },
  fr: {
    news1Title: "Mise à jour majeure 2.0",
    news1Desc: "La nouvelle saison de duels commence ! Cagnotte de $100,000",
    news2Title: "Tournoi Champions League",
    news2Desc: "Inscriptions ouvertes. Les 100 meilleurs joueurs s'affrontent pour le grand prix",
    news3Title: "Nouvelles cartes ajoutées",
    news3Desc: "Ancient, Anubis et Vertigo sont maintenant disponibles pour les duels",
    news4Title: "Bonus pour les nouveaux joueurs",
    news4Desc: "Obtenez $5 pour votre premier duel lors de l'inscription",
  },
  es: {
    news1Title: "Actualización Mayor 2.0",
    news1Desc: "¡Comienza la nueva temporada de duelos! Premio de $100,000",
    news2Title: "Torneo Champions League",
    news2Desc: "Inscripciones abiertas. Los 100 mejores jugadores compiten por el gran premio",
    news3Title: "Nuevos mapas añadidos",
    news3Desc: "Ancient, Anubis y Vertigo ya están disponibles para duelos",
    news4Title: "Bono para nuevos jugadores",
    news4Desc: "Obtén $5 para tu primer duelo al registrarte",
  },
}

export function NewsCarousel() {
  const { t, language } = useI18n()
  const { effectsEnabled } = useSettings()
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  ])
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([])
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const getNewsText = (key: string) => {
    return newsTranslations[language]?.[key] || newsTranslations.en[key] || key
  }

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index)
    },
    [emblaApi]
  )

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    setScrollSnaps(emblaApi.scrollSnapList())
    emblaApi.on("select", onSelect)
    onSelect()
  }, [emblaApi, onSelect])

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

  return (
    <section 
      ref={sectionRef}
      className={cn(
        "relative transition-all duration-700",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
    >
      <h2 className="mb-4 text-xl font-semibold text-foreground">{t("news")}</h2>

      <div className="relative overflow-hidden rounded-xl">
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex">
            {newsItems.map((item) => (
              <div
                key={item.id}
                className="relative min-w-0 flex-[0_0_100%]"
              >
                <div className="relative aspect-[2/1] sm:aspect-[3/1] overflow-hidden rounded-xl">
                  <img
                    src={item.image}
                    alt={getNewsText(item.titleKey)}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="mb-2 inline-block rounded-full bg-primary/90 px-3 py-1 text-xs font-medium text-primary-foreground">
                      {t(item.tagKey)}
                    </span>
                    <h3 className="mb-1 text-2xl font-bold text-foreground">
                      {getNewsText(item.titleKey)}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {getNewsText(item.descriptionKey)}
                    </p>
                  </div>

                  {effectsEnabled && (
                    <div className="absolute inset-0 bg-primary/5 opacity-0 transition-opacity duration-300 hover:opacity-100" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Buttons - Hidden on mobile */}
        <Button
          variant="ghost"
          size="icon"
          onClick={scrollPrev}
          className="absolute left-3 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background hover:text-primary hidden sm:flex"
        >
          <ChevronLeft className="h-6 w-6" />
          <span className="sr-only">Previous</span>
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={scrollNext}
          className="absolute right-3 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background hover:text-primary hidden sm:flex"
        >
          <ChevronRight className="h-6 w-6" />
          <span className="sr-only">Next</span>
        </Button>

        {/* Dots Indicator */}
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
          {scrollSnaps.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === selectedIndex
                  ? "w-6 bg-primary"
                  : "w-2 bg-muted-foreground/50 hover:bg-muted-foreground"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
