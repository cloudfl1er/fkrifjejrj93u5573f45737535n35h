"use client"

import { useState, useMemo } from "react"
import { Header } from "@/components/header"
import { FooterNav } from "@/components/footer-nav"
import { DuelCard } from "@/components/duel-card"
import { DuelModal } from "@/components/duel-modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { useI18n } from "@/lib/i18n"
import { Filter, RotateCcw, Search, ArrowUpDown } from "lucide-react"

// All available duels data (more than on main page for search)
const allDuelsData = [
  {
    id: 1,
    username: "ProPlayer228",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=pro1",
    level: 67,
    map: "Mirage",
    amount: 5000,
    odds: "1.8x",
    createdAt: new Date("2025-05-01T10:00:00"),
  },
  {
    id: 2,
    username: "HeadshotKing",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=king2",
    level: 45,
    map: "Dust 2",
    amount: 2500,
    odds: "2.0x",
    createdAt: new Date("2025-05-02T14:30:00"),
  },
  {
    id: 3,
    username: "SniperElite",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sniper3",
    level: 38,
    map: "Inferno",
    amount: 10000,
    odds: "1.5x",
    createdAt: new Date("2025-05-03T09:15:00"),
  },
  {
    id: 4,
    username: "FlashMaster",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=flash4",
    level: 22,
    map: "Nuke",
    amount: 1500,
    odds: "2.2x",
    createdAt: new Date("2025-05-04T16:45:00"),
  },
  {
    id: 5,
    username: "AimBot9000",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=aim5",
    level: 89,
    map: "Ancient",
    amount: 25000,
    odds: "1.3x",
    createdAt: new Date("2025-05-05T11:20:00"),
  },
  {
    id: 6,
    username: "CyberNinja",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ninja6",
    level: 12,
    map: "Vertigo",
    amount: 750,
    odds: "2.5x",
    createdAt: new Date("2025-04-28T08:00:00"),
  },
  {
    id: 7,
    username: "RushB_Master",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=rush7",
    level: 54,
    map: "Dust 2",
    amount: 8000,
    odds: "1.6x",
    createdAt: new Date("2025-04-25T19:30:00"),
  },
  {
    id: 8,
    username: "SmokeGod",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=smoke8",
    level: 31,
    map: "Mirage",
    amount: 3500,
    odds: "1.9x",
    createdAt: new Date("2025-04-20T12:00:00"),
  },
  {
    id: 9,
    username: "AWPLegend",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=awp9",
    level: 78,
    map: "Inferno",
    amount: 15000,
    odds: "1.4x",
    createdAt: new Date("2025-04-15T15:45:00"),
  },
  {
    id: 10,
    username: "EntryFragger",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=entry10",
    level: 5,
    map: "Overpass",
    amount: 500,
    odds: "3.0x",
    createdAt: new Date("2025-04-10T20:00:00"),
  },
  {
    id: 11,
    username: "ClutchKing",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=clutch11",
    level: 95,
    map: "Anubis",
    amount: 50000,
    odds: "1.2x",
    createdAt: new Date("2025-04-05T07:30:00"),
  },
  {
    id: 12,
    username: "NoobSlayer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=noob12",
    level: 18,
    map: "Nuke",
    amount: 1000,
    odds: "2.4x",
    createdAt: new Date("2025-04-01T13:15:00"),
  },
]

const CS2_MAPS = [
  "Mirage",
  "Dust 2",
  "Inferno",
  "Nuke",
  "Ancient",
  "Vertigo",
  "Overpass",
  "Anubis",
]

interface Filters {
  betFrom: string
  betTo: string
  rankFrom: string
  rankTo: string
  map: string
}

type SortOption = "date_asc" | "date_desc" | "price_asc" | "price_desc" | "rank_asc" | "rank_desc"

export default function SearchPage() {
  const { t } = useI18n()
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedDuel, setSelectedDuel] = useState<typeof allDuelsData[0] | null>(null)
  
  // Filter state
  const [filters, setFilters] = useState<Filters>({
    betFrom: "",
    betTo: "",
    rankFrom: "",
    rankTo: "",
    map: "all",
  })
  
  // Applied filters (only update when user clicks Apply)
  const [appliedFilters, setAppliedFilters] = useState<Filters>({
    betFrom: "",
    betTo: "",
    rankFrom: "",
    rankTo: "",
    map: "all",
  })

  // Sort state
  const [sortBy, setSortBy] = useState<SortOption>("date_asc")

  const handleOpenModal = (duel: typeof allDuelsData[0]) => {
    setSelectedDuel(duel)
    setModalOpen(true)
  }

  const handleApplyFilters = () => {
    setAppliedFilters({ ...filters })
  }

  const handleResetFilters = () => {
    const resetState = {
      betFrom: "",
      betTo: "",
      rankFrom: "",
      rankTo: "",
      map: "all",
    }
    setFilters(resetState)
    setAppliedFilters(resetState)
  }

  // Filter and sort duels
  const filteredDuels = useMemo(() => {
    let result = [...allDuelsData]

    // Apply bet filter
    if (appliedFilters.betFrom) {
      const min = parseInt(appliedFilters.betFrom)
      if (!isNaN(min)) {
        result = result.filter((duel) => duel.amount >= min)
      }
    }
    if (appliedFilters.betTo) {
      const max = parseInt(appliedFilters.betTo)
      if (!isNaN(max)) {
        result = result.filter((duel) => duel.amount <= max)
      }
    }

    // Apply rank/level filter
    if (appliedFilters.rankFrom) {
      const min = parseInt(appliedFilters.rankFrom)
      if (!isNaN(min)) {
        result = result.filter((duel) => duel.level >= min)
      }
    }
    if (appliedFilters.rankTo) {
      const max = parseInt(appliedFilters.rankTo)
      if (!isNaN(max)) {
        result = result.filter((duel) => duel.level <= max)
      }
    }

    // Apply map filter
    if (appliedFilters.map && appliedFilters.map !== "all") {
      result = result.filter((duel) => duel.map === appliedFilters.map)
    }

    // Apply sorting
    switch (sortBy) {
      case "date_asc":
        result.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime())
        break
      case "date_desc":
        result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
        break
      case "price_asc":
        result.sort((a, b) => a.amount - b.amount)
        break
      case "price_desc":
        result.sort((a, b) => b.amount - a.amount)
        break
      case "rank_asc":
        result.sort((a, b) => a.level - b.level)
        break
      case "rank_desc":
        result.sort((a, b) => b.level - a.level)
        break
    }

    return result
  }, [appliedFilters, sortBy])

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Header />

      <main className="container mx-auto px-4 pb-24 pt-6">
        {/* Page Title */}
        <div className="flex items-center gap-3 mb-6">
          <Search className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-bold text-foreground">{t("searchDuels")}</h1>
        </div>

        {/* Filters Card */}
        <Card className="mb-6 border-border bg-card">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <Filter className="h-5 w-5 text-primary" />
              <h2 className="font-semibold text-foreground">{t("filters")}</h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {/* Bet From */}
              <div className="space-y-2">
                <Label htmlFor="betFrom" className="text-sm text-muted-foreground">
                  {t("betFrom")}
                </Label>
                <Input
                  id="betFrom"
                  type="number"
                  placeholder="0"
                  value={filters.betFrom}
                  onChange={(e) => setFilters({ ...filters, betFrom: e.target.value })}
                  className="bg-background"
                />
              </div>

              {/* Bet To */}
              <div className="space-y-2">
                <Label htmlFor="betTo" className="text-sm text-muted-foreground">
                  {t("betTo")}
                </Label>
                <Input
                  id="betTo"
                  type="number"
                  placeholder="100000"
                  value={filters.betTo}
                  onChange={(e) => setFilters({ ...filters, betTo: e.target.value })}
                  className="bg-background"
                />
              </div>

              {/* Rank From */}
              <div className="space-y-2">
                <Label htmlFor="rankFrom" className="text-sm text-muted-foreground">
                  {t("rankFrom")}
                </Label>
                <Input
                  id="rankFrom"
                  type="number"
                  placeholder="1"
                  min="1"
                  max="100"
                  value={filters.rankFrom}
                  onChange={(e) => setFilters({ ...filters, rankFrom: e.target.value })}
                  className="bg-background"
                />
              </div>

              {/* Rank To */}
              <div className="space-y-2">
                <Label htmlFor="rankTo" className="text-sm text-muted-foreground">
                  {t("rankTo")}
                </Label>
                <Input
                  id="rankTo"
                  type="number"
                  placeholder="100"
                  min="1"
                  max="100"
                  value={filters.rankTo}
                  onChange={(e) => setFilters({ ...filters, rankTo: e.target.value })}
                  className="bg-background"
                />
              </div>

              {/* Map Select */}
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">{t("map")}</Label>
                <Select
                  value={filters.map}
                  onValueChange={(value) => setFilters({ ...filters, map: value })}
                >
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder={t("allMaps")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t("allMaps")}</SelectItem>
                    {CS2_MAPS.map((map) => (
                      <SelectItem key={map} value={map}>
                        {map}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Filter Actions */}
            <div className="flex flex-wrap gap-3 mt-6">
              <Button onClick={handleApplyFilters} className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Filter className="h-4 w-4 mr-2" />
                {t("applyFilters")}
              </Button>
              <Button variant="outline" onClick={handleResetFilters}>
                <RotateCcw className="h-4 w-4 mr-2" />
                {t("resetFilters")}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results Count and Sort */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <div className="text-sm text-muted-foreground">
            {t("foundDuels")}: <span className="font-semibold text-foreground">{filteredDuels.length}</span>
          </div>
          
          {/* Sort Select */}
          <div className="flex items-center gap-2">
            <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
            <Select value={sortBy} onValueChange={(value: SortOption) => setSortBy(value)}>
              <SelectTrigger className="w-[180px] bg-background">
                <SelectValue placeholder={t("sortBy")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date_asc">{t("sortDateAsc")}</SelectItem>
                <SelectItem value="date_desc">{t("sortDateDesc")}</SelectItem>
                <SelectItem value="price_asc">{t("sortPriceAsc")}</SelectItem>
                <SelectItem value="price_desc">{t("sortPriceDesc")}</SelectItem>
                <SelectItem value="rank_asc">{t("sortRankAsc")}</SelectItem>
                <SelectItem value="rank_desc">{t("sortRankDesc")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Duels Grid */}
        {filteredDuels.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDuels.map((duel) => (
              <DuelCard
                key={duel.id}
                duel={duel}
                onOpenModal={() => handleOpenModal(duel)}
              />
            ))}
          </div>
        ) : (
          <Card className="border-border bg-card">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Search className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground text-center">{t("noResults")}</p>
            </CardContent>
          </Card>
        )}
      </main>

      <FooterNav />

      <DuelModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        duel={selectedDuel}
      />
    </div>
  )
}
