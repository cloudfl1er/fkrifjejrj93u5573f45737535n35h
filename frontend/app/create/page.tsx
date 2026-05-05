"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { FooterNav } from "@/components/footer-nav"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useI18n } from "@/lib/i18n"
import { Plus, Swords, MapPin, DollarSign, Users, CheckCircle } from "lucide-react"

const CS2_MAPS = [
  { id: "mirage", name: "Mirage", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=200&h=120&fit=crop" },
  { id: "dust2", name: "Dust 2", image: "https://images.unsplash.com/photo-1552820728-8b83bb6b2b0b?w=200&h=120&fit=crop" },
  { id: "inferno", name: "Inferno", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=200&h=120&fit=crop" },
  { id: "nuke", name: "Nuke", image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=200&h=120&fit=crop" },
  { id: "ancient", name: "Ancient", image: "https://images.unsplash.com/photo-1493711662062-fa541f7f76c2?w=200&h=120&fit=crop" },
  { id: "vertigo", name: "Vertigo", image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=200&h=120&fit=crop" },
  { id: "overpass", name: "Overpass", image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=200&h=120&fit=crop" },
  { id: "anubis", name: "Anubis", image: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?w=200&h=120&fit=crop" },
]

export default function CreatePage() {
  const { t } = useI18n()
  const [selectedMaps, setSelectedMaps] = useState<string[]>([])
  const [betAmount, setBetAmount] = useState<string>("")
  const [minRank, setMinRank] = useState<string>("")
  const [maxRank, setMaxRank] = useState<string>("")
  const [isCreated, setIsCreated] = useState(false)

  const toggleMap = (mapName: string) => {
    setSelectedMaps(prev => 
      prev.includes(mapName) 
        ? prev.filter(m => m !== mapName)
        : [...prev, mapName]
    )
  }

  const selectAllMaps = () => {
    if (selectedMaps.length === CS2_MAPS.length) {
      setSelectedMaps([])
    } else {
      setSelectedMaps(CS2_MAPS.map(m => m.name))
    }
  }

  const handleCreate = () => {
    // Validation
    if (selectedMaps.length === 0 || !betAmount || !minRank || !maxRank) {
      return
    }
    
    // Here you would send data to the backend
    console.log({
      maps: selectedMaps,
      bet: betAmount,
      minRank,
      maxRank,
    })
    
    setIsCreated(true)
    
    // Reset after showing success
    setTimeout(() => {
      setIsCreated(false)
      setSelectedMaps([])
      setBetAmount("")
      setMinRank("")
      setMaxRank("")
    }, 3000)
  }

  const minRankNum = parseInt(minRank) || 0
  const maxRankNum = parseInt(maxRank) || 0
  
  const isFormValid = selectedMaps.length > 0 && betAmount && minRank && maxRank && 
    parseInt(betAmount) > 0 && 
    minRankNum >= 1 && minRankNum <= 10 &&
    maxRankNum >= 1 && maxRankNum <= 10 &&
    minRankNum <= maxRankNum

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Header />

      <main className="container mx-auto px-4 pb-24 pt-6">
        {/* Page Title */}
        <div className="flex items-center gap-3 mb-6">
          <Plus className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-bold text-foreground">{t("createDuel")}</h1>
        </div>

        {/* Success Message */}
        {isCreated && (
          <Card className="mb-6 border-green-500/50 bg-green-500/10">
            <CardContent className="flex items-center gap-4 p-4">
              <CheckCircle className="h-8 w-8 text-green-500" />
              <div>
                <p className="font-semibold text-green-500">{t("duelCreated")}</p>
                <p className="text-sm text-muted-foreground">{t("duelCreatedDesc")}</p>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Map Selection */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-lg">
                  <MapPin className="h-5 w-5 text-primary" />
                  {t("selectMap")}
                </span>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={selectAllMaps}
                  className="text-xs"
                >
                  {selectedMaps.length === CS2_MAPS.length ? t("resetFilters") : "All"}
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {CS2_MAPS.map((map) => (
                  <button
                    key={map.id}
                    onClick={() => toggleMap(map.name)}
                    className={`relative rounded-lg overflow-hidden border-2 transition-all ${
                      selectedMaps.includes(map.name)
                        ? "border-primary ring-2 ring-primary/30"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="aspect-[16/10] bg-muted relative">
                      <img
                        src={map.image}
                        alt={map.name}
                        className="w-full h-full object-cover opacity-80"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                      <span className="absolute bottom-2 left-2 text-xs font-semibold text-white">
                        {map.name}
                      </span>
                    </div>
                    {selectedMaps.includes(map.name) && (
                      <div className="absolute top-1 right-1 bg-primary rounded-full p-0.5">
                        <CheckCircle className="h-4 w-4 text-primary-foreground" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
              {selectedMaps.length > 0 && (
                <p className="mt-3 text-xs text-muted-foreground">
                  {t("map")}: {selectedMaps.length} / {CS2_MAPS.length}
                </p>
              )}
            </CardContent>
          </Card>

          {/* Settings */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Swords className="h-5 w-5 text-primary" />
                {t("settings")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Bet Amount */}
              <div className="space-y-2">
                <Label htmlFor="betAmount" className="flex items-center gap-2 text-sm text-muted-foreground">
                  <DollarSign className="h-4 w-4" />
                  {t("yourBet")}
                </Label>
                <div className="relative">
                  <Input
                    id="betAmount"
                    type="number"
                    placeholder="1000"
                    min="1"
                    value={betAmount}
                    onChange={(e) => setBetAmount(e.target.value)}
                    className="bg-background pl-8"
                  />
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
                </div>
              </div>

              {/* Rank Range */}
              <div className="space-y-4">
                <Label className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  {t("level")} (1-10)
                </Label>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="minRank" className="text-xs text-muted-foreground">
                      {t("minRank")}
                    </Label>
                    <Input
                      id="minRank"
                      type="number"
                      placeholder="1"
                      min="1"
                      max="10"
                      value={minRank}
                      onChange={(e) => setMinRank(e.target.value)}
                      className="bg-background"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="maxRank" className="text-xs text-muted-foreground">
                      {t("maxRank")}
                    </Label>
                    <Input
                      id="maxRank"
                      type="number"
                      placeholder="10"
                      min="1"
                      max="10"
                      value={maxRank}
                      onChange={(e) => setMaxRank(e.target.value)}
                      className="bg-background"
                    />
                  </div>
                </div>
              </div>

              {/* Summary */}
              {isFormValid && (
                <div className="rounded-lg bg-primary/10 border border-primary/30 p-4">
                  <h4 className="font-semibold text-sm mb-2 text-foreground">Предпросмотр дуэли</h4>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p><span className="text-foreground">{t("map")}:</span> {selectedMaps.join(", ")}</p>
                    <p><span className="text-foreground">{t("bet")}:</span> ${parseInt(betAmount).toLocaleString()}</p>
                    <p><span className="text-foreground">{t("level")}:</span> {minRank} - {maxRank}</p>
                  </div>
                </div>
              )}

              {/* Create Button */}
              <Button 
                onClick={handleCreate}
                disabled={!isFormValid || isCreated}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 text-base font-semibold"
              >
                <Swords className="h-5 w-5 mr-2" />
                {t("createDuelBtn")}
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>

      <FooterNav />
    </div>
  )
}
