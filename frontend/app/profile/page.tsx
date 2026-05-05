"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { FooterNav } from "@/components/footer-nav"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, X, Lock, Sparkles, Pencil } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { useSettings } from "@/lib/settings"
import { cn } from "@/lib/utils"
import { EditProfileModal } from "@/components/edit-profile-modal"
import { DisputesSection } from "@/components/disputes-section"

const profileTranslations: Record<string, Record<string, string>> = {
  ru: {
    profile: "Профиль",
    rank: "Ранг",
    master: "Мастер",
    premium: "Premium",
    subscription: "Подписка",
    subscriptionDesc: "Получите доступ к премиум функциям",
    withoutSub: "Без подписки",
    withSub: "С подпиской",
    oldPrice: "Старая цена",
    newPrice: "Со скидкой",
    subscribe: "Оформить подписку",
    skinChanger: "Skin Changer",
    locked: "Заблокировано",
    day: "1 день",
    month: "1 месяц",
    months3: "3 месяца",
    months6: "6 месяцев",
    year: "1 год",
    feature1: "Базовые дуэли",
    feature2: "Просмотр статистики",
    feature3: "Участие в турнирах",
    feature4: "Skin Changer",
    feature5: "Приоритетный матчмейкинг",
    feature6: "Эксклюзивные турниры",
    feature7: "VIP поддержка 24/7",
    discount: "скидка",
    popular: "Популярный",
    aboutMe: "О себе",
    noDescription: "Описание не указано",
    edit: "Изменить",
  },
  en: {
    profile: "Profile",
    rank: "Rank",
    master: "Master",
    premium: "Premium",
    subscription: "Subscription",
    subscriptionDesc: "Get access to premium features",
    withoutSub: "Without subscription",
    withSub: "With subscription",
    oldPrice: "Old price",
    newPrice: "Discounted",
    subscribe: "Subscribe",
    skinChanger: "Skin Changer",
    locked: "Locked",
    day: "1 day",
    month: "1 month",
    months3: "3 months",
    months6: "6 months",
    year: "1 year",
    feature1: "Basic duels",
    feature2: "View statistics",
    feature3: "Tournament participation",
    feature4: "Skin Changer",
    feature5: "Priority matchmaking",
    feature6: "Exclusive tournaments",
    feature7: "VIP support 24/7",
    discount: "discount",
    popular: "Popular",
    aboutMe: "About me",
    noDescription: "No description provided",
    edit: "Edit",
  },
  de: {
    profile: "Profil",
    rank: "Rang",
    master: "Meister",
    premium: "Premium",
    subscription: "Abonnement",
    subscriptionDesc: "Erhalten Sie Zugang zu Premium-Funktionen",
    withoutSub: "Ohne Abonnement",
    withSub: "Mit Abonnement",
    oldPrice: "Alter Preis",
    newPrice: "Rabattiert",
    subscribe: "Abonnieren",
    skinChanger: "Skin Changer",
    locked: "Gesperrt",
    day: "1 Tag",
    month: "1 Monat",
    months3: "3 Monate",
    months6: "6 Monate",
    year: "1 Jahr",
    feature1: "Basis-Duelle",
    feature2: "Statistiken anzeigen",
    feature3: "Turnierteilnahme",
    feature4: "Skin Changer",
    feature5: "Prioritäts-Matchmaking",
    feature6: "Exklusive Turniere",
    feature7: "VIP-Support 24/7",
    discount: "Rabatt",
    popular: "Beliebt",
    aboutMe: "Über mich",
    noDescription: "Keine Beschreibung angegeben",
    edit: "Bearbeiten",
  },
  zh: {
    profile: "个人资料",
    rank: "等级",
    master: "大师",
    premium: "高级",
    subscription: "订阅",
    subscriptionDesc: "获取高级功能访问权限",
    withoutSub: "无订阅",
    withSub: "有订阅",
    oldPrice: "原价",
    newPrice: "折扣价",
    subscribe: "订阅",
    skinChanger: "皮肤更换器",
    locked: "已锁定",
    day: "1天",
    month: "1个月",
    months3: "3个月",
    months6: "6个月",
    year: "1年",
    feature1: "基础对决",
    feature2: "查看统计",
    feature3: "锦标赛参与",
    feature4: "皮肤更换器",
    feature5: "优先匹配",
    feature6: "独家锦标赛",
    feature7: "VIP全天候支持",
    discount: "折扣",
    popular: "热门",
    aboutMe: "关于我",
    noDescription: "暂无描述",
    edit: "编辑",
  },
  fr: {
    profile: "Profil",
    rank: "Rang",
    master: "Maître",
    premium: "Premium",
    subscription: "Abonnement",
    subscriptionDesc: "Accédez aux fonctionnalités premium",
    withoutSub: "Sans abonnement",
    withSub: "Avec abonnement",
    oldPrice: "Ancien prix",
    newPrice: "Remise",
    subscribe: "S'abonner",
    skinChanger: "Skin Changer",
    locked: "Verrouillé",
    day: "1 jour",
    month: "1 mois",
    months3: "3 mois",
    months6: "6 mois",
    year: "1 an",
    feature1: "Duels de base",
    feature2: "Voir les statistiques",
    feature3: "Participation aux tournois",
    feature4: "Skin Changer",
    feature5: "Matchmaking prioritaire",
    feature6: "Tournois exclusifs",
    feature7: "Support VIP 24/7",
    discount: "réduction",
    popular: "Populaire",
    aboutMe: "À propos",
    noDescription: "Aucune description fournie",
    edit: "Modifier",
  },
  es: {
    profile: "Perfil",
    rank: "Rango",
    master: "Maestro",
    premium: "Premium",
    subscription: "Suscripción",
    subscriptionDesc: "Obtén acceso a funciones premium",
    withoutSub: "Sin suscripción",
    withSub: "Con suscripción",
    oldPrice: "Precio anterior",
    newPrice: "Con descuento",
    subscribe: "Suscribirse",
    skinChanger: "Skin Changer",
    locked: "Bloqueado",
    day: "1 día",
    month: "1 mes",
    months3: "3 meses",
    months6: "6 meses",
    year: "1 año",
    feature1: "Duelos básicos",
    feature2: "Ver estadísticas",
    feature3: "Participación en torneos",
    feature4: "Skin Changer",
    feature5: "Matchmaking prioritario",
    feature6: "Torneos exclusivos",
    feature7: "Soporte VIP 24/7",
    discount: "descuento",
    popular: "Popular",
    aboutMe: "Sobre mí",
    noDescription: "Sin descripción",
    edit: "Editar",
  },
}

type PlanKey = "day" | "month" | "months3" | "months6" | "year"

const subscriptionPlans: { key: PlanKey; oldPrice: number; newPrice: number; discount: number; popular?: boolean }[] = [
  { key: "day", oldPrice: 1.99, newPrice: 0.99, discount: 50 },
  { key: "month", oldPrice: 9.99, newPrice: 6.99, discount: 30, popular: true },
  { key: "months3", oldPrice: 24.99, newPrice: 16.99, discount: 32 },
  { key: "months6", oldPrice: 49.99, newPrice: 29.99, discount: 40 },
  { key: "year", oldPrice: 89.99, newPrice: 49.99, discount: 44 },
]

// Premium diamond icon component
function PremiumDiamond({ className }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      className={cn("w-5 h-5", className)}
      fill="none"
    >
      <defs>
        <linearGradient id="diamondGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A855F7" />
          <stop offset="50%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#F97316" />
        </linearGradient>
      </defs>
      <path 
        d="M12 2L2 9L12 22L22 9L12 2Z" 
        fill="url(#diamondGradient)"
      />
      <path 
        d="M12 2L7 9H17L12 2Z" 
        fill="white" 
        fillOpacity="0.3"
      />
      <path 
        d="M2 9L7 9L12 22L2 9Z" 
        fill="white" 
        fillOpacity="0.1"
      />
    </svg>
  )
}

export default function ProfilePage() {
  const { language } = useI18n()
  const { effectsEnabled } = useSettings()
  const [selectedPlan, setSelectedPlan] = useState<PlanKey>("month")
  const [hasPremium, setHasPremium] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [editModalOpen, setEditModalOpen] = useState(false)
  
  // User data state
  const [userData, setUserData] = useState({
    nickname: "PlayerOne",
    aboutMe: "",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=user",
  })
  
  // For demo: assume user is viewing their own profile
  const isOwner = true

  useEffect(() => {
    setMounted(true)
  }, [])

  const getText = (key: string) => {
    return profileTranslations[language]?.[key] || profileTranslations.en[key] || key
  }

  const features = [
    { key: "feature1", freeAccess: true },
    { key: "feature2", freeAccess: true },
    { key: "feature3", freeAccess: true },
    { key: "feature4", freeAccess: false },
    { key: "feature5", freeAccess: false },
    { key: "feature6", freeAccess: false },
    { key: "feature7", freeAccess: false },
  ]

  const selectedPlanData = subscriptionPlans.find(p => p.key === selectedPlan)

  const handleProfileSave = (data: { nickname: string; aboutMe: string; avatarUrl: string }) => {
    setUserData(data)
  }

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      
      <main className="container mx-auto px-4 py-6 pb-24 overflow-x-hidden">
        {/* Profile Header */}
        <div className={cn(
          "flex flex-col items-center mb-8",
          mounted && "animate-fade-in-up"
        )}>
          {/* Avatar with RGB border for premium */}
          <div className={cn(
            "relative mb-4",
            hasPremium && "avatar-rgb-border"
          )}>
            <Avatar className={cn(
              "h-24 w-24 sm:h-28 sm:w-28 border-4",
              hasPremium ? "border-transparent" : "border-primary/50"
            )}>
              <AvatarImage src={userData.avatarUrl} alt="User" />
              <AvatarFallback className="bg-secondary text-secondary-foreground text-2xl">
                {userData.nickname.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            {hasPremium && effectsEnabled && (
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 -z-10 blur-sm animate-spin-slow opacity-70" />
            )}
          </div>
          
          {/* Username with premium badge */}
          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">{userData.nickname}</h1>
            {hasPremium && <PremiumDiamond className="w-6 h-6 animate-pulse" />}
          </div>
          
          {/* Rank */}
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">{getText("rank")}:</span>
            <Badge variant="outline" className="border-primary text-primary">
              {getText("master")}
            </Badge>
            {hasPremium && (
              <Badge className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white border-0">
                {getText("premium")}
              </Badge>
            )}
          </div>

          {/* Edit Button */}
          {isOwner && (
            <Button
              size="sm"
              className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => setEditModalOpen(true)}
            >
              <Pencil className="h-4 w-4 mr-2" />
              {getText("edit")}
            </Button>
          )}
        </div>

        {/* About Me Section */}
        <Card className={cn(
          "mb-6",
          mounted && "animate-fade-in-up"
        )} style={{ animationDelay: "0.05s" }}>
          <CardContent className="p-4 sm:p-6">
            <h2 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
              {getText("aboutMe")}
            </h2>
            <p className={cn(
              "text-sm leading-relaxed",
              userData.aboutMe ? "text-foreground" : "text-muted-foreground italic"
            )}>
              {userData.aboutMe || getText("noDescription")}
            </p>
          </CardContent>
        </Card>

        {/* Subscription Card */}
        <Card className={cn(
          "relative overflow-hidden mb-6",
          mounted && "animate-fade-in-up",
          effectsEnabled && "animate-card-glow"
        )} style={{ animationDelay: "0.1s" }}>
          <CardContent className="p-4 sm:p-6">
            {/* Header */}
            <div className="text-center mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-1 flex items-center justify-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                {getText("subscription")}
                <Sparkles className="h-5 w-5 text-primary" />
              </h2>
              <p className="text-sm text-muted-foreground">{getText("subscriptionDesc")}</p>
            </div>

            {/* Plan Selection */}
            <div className="flex flex-wrap justify-center gap-2 mb-6">
              {subscriptionPlans.map((plan) => (
                <button
                  key={plan.key}
                  onClick={() => setSelectedPlan(plan.key)}
                  className={cn(
                    "relative px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-300",
                    selectedPlan === plan.key
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  {plan.popular && (
                    <span className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-[10px] rounded-full whitespace-nowrap">
                      {getText("popular")}
                    </span>
                  )}
                  {getText(plan.key)}
                </button>
              ))}
            </div>

            {/* Features Comparison */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {/* Without Subscription */}
              <div className="p-4 rounded-xl bg-secondary/30 border border-border/50">
                <h3 className="text-sm font-semibold text-muted-foreground mb-4 text-center">
                  {getText("withoutSub")}
                </h3>
                <ul className="space-y-3">
                  {features.map((feature) => (
                    <li key={feature.key} className="flex items-center gap-2 text-sm">
                      {feature.freeAccess ? (
                        <Check className="h-4 w-4 text-green-500 shrink-0" />
                      ) : (
                        <X className="h-4 w-4 text-red-500 shrink-0" />
                      )}
                      <span className={cn(
                        feature.freeAccess ? "text-foreground" : "text-muted-foreground line-through"
                      )}>
                        {getText(feature.key)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* With Subscription */}
              <div className="p-4 rounded-xl bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-orange-500/10 border border-purple-500/30">
                <h3 className="text-sm font-semibold text-foreground mb-4 text-center flex items-center justify-center gap-2">
                  <PremiumDiamond className="w-4 h-4" />
                  {getText("withSub")}
                </h3>
                <ul className="space-y-3">
                  {features.map((feature) => (
                    <li key={feature.key} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-green-500 shrink-0" />
                      <span className="text-foreground">{getText(feature.key)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Pricing */}
            {selectedPlanData && (
              <div className="text-center mb-6">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <span className="text-lg text-muted-foreground line-through">
                    ${selectedPlanData.oldPrice}
                  </span>
                  <Badge className="bg-red-500/20 text-red-500 border-red-500/30">
                    -{selectedPlanData.discount}% {getText("discount")}
                  </Badge>
                </div>
                <div className="text-3xl sm:text-4xl font-bold text-primary">
                  ${selectedPlanData.newPrice}
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {getText(selectedPlanData.key)}
                </p>
              </div>
            )}

            {/* Subscribe Button */}
            {!hasPremium && (
              <Button 
                className={cn(
                  "w-full h-12 text-base font-semibold rounded-xl transition-all duration-300",
                  "bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white",
                  effectsEnabled && "hover:shadow-lg hover:shadow-purple-500/30"
                )}
                onClick={() => setHasPremium(true)}
              >
                <Sparkles className="h-5 w-5 mr-2" />
                {getText("subscribe")}
              </Button>
            )}

            {hasPremium && (
              <div className="text-center p-4 rounded-xl bg-green-500/10 border border-green-500/30">
                <Check className="h-6 w-6 text-green-500 mx-auto mb-2" />
                <p className="text-green-500 font-semibold">{getText("premium")} Active</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Skin Changer Button */}
        <div className={cn(
          mounted && "animate-fade-in-up"
        )} style={{ animationDelay: "0.2s" }}>
          {hasPremium ? (
            <Button 
              className={cn(
                "w-full h-14 text-base font-semibold rounded-xl relative overflow-hidden",
                "bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white",
                "premium-shimmer-button"
              )}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <Sparkles className="h-5 w-5" />
                {getText("skinChanger")}
              </span>
            </Button>
          ) : (
            <Button 
              disabled
              className="w-full h-14 text-sm sm:text-base font-semibold rounded-xl bg-muted text-muted-foreground cursor-not-allowed whitespace-normal px-4"
            >
              <Lock className="h-5 w-5 mr-2 shrink-0" />
              <span className="truncate">{getText("skinChanger")} - {getText("locked")}</span>
            </Button>
          )}
        </div>

        {/* Disputes Section */}
        <div className={cn(
          mounted && "animate-fade-in-up"
        )} style={{ animationDelay: "0.3s" }}>
          <DisputesSection />
        </div>

        {/* Dev toggle for testing */}
        <div className="mt-8 text-center">
          <button 
            onClick={() => setHasPremium(!hasPremium)}
            className="text-xs text-muted-foreground hover:text-foreground underline"
          >
            Toggle Premium (dev)
          </button>
        </div>
      </main>
      
      <FooterNav />

      {/* Edit Profile Modal */}
      <EditProfileModal
        open={editModalOpen}
        onOpenChange={setEditModalOpen}
        currentNickname={userData.nickname}
        currentAboutMe={userData.aboutMe}
        currentAvatarUrl={userData.avatarUrl}
        onSave={handleProfileSave}
      />
    </div>
  )
}
