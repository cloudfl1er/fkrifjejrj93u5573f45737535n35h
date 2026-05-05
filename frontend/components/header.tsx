"use client"

import { useState } from "react"
import { Settings, User, Crown, Bell } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { SettingsModal } from "@/components/settings-modal"
import { BalanceDropdown } from "@/components/balance-dropdown"
import { useSettings } from "@/lib/settings"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { useI18n } from "@/lib/i18n"
import Link from "next/link"

const headerTranslations: Record<string, Record<string, string>> = {
  ru: { 
    settings: "Настройки", 
    profile: "Профиль", 
    premium: "Premium",
    notifications: "Уведомления",
    duelInvite: "Приглашение в дуэль",
    viewProfile: "Профиль",
    noNotifications: "Нет уведомлений",
    amount: "Сумма",
    accept: "Принять",
  },
  en: { 
    settings: "Settings", 
    profile: "Profile", 
    premium: "Premium",
    notifications: "Notifications",
    duelInvite: "Duel invite",
    viewProfile: "Profile",
    noNotifications: "No notifications",
    amount: "Amount",
    accept: "Accept",
  },
  de: { 
    settings: "Einstellungen", 
    profile: "Profil", 
    premium: "Premium",
    notifications: "Benachrichtigungen",
    duelInvite: "Duell-Einladung",
    viewProfile: "Profil",
    noNotifications: "Keine Benachrichtigungen",
    amount: "Betrag",
    accept: "Annehmen",
  },
  zh: { 
    settings: "设置", 
    profile: "个人资料", 
    premium: "高级会员",
    notifications: "通知",
    duelInvite: "决斗邀请",
    viewProfile: "资料",
    noNotifications: "没有通知",
    amount: "金额",
    accept: "接受",
  },
  fr: { 
    settings: "Paramètres", 
    profile: "Profil", 
    premium: "Premium",
    notifications: "Notifications",
    duelInvite: "Invitation au duel",
    viewProfile: "Profil",
    noNotifications: "Pas de notifications",
    amount: "Montant",
    accept: "Accepter",
  },
  es: { 
    settings: "Configuración", 
    profile: "Perfil", 
    premium: "Premium",
    notifications: "Notificaciones",
    duelInvite: "Invitación a duelo",
    viewProfile: "Perfil",
    noNotifications: "Sin notificaciones",
    amount: "Monto",
    accept: "Aceptar",
  },
}

// Mock notifications data - in real app this would come from API/database
const mockNotifications = [
  {
    id: 1,
    nickname: "ProPlayer228",
    rank: "Master Guardian II",
    coefficient: 1.85,
    amount: 500,
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=player1",
    isNew: true,
  },
  {
    id: 2,
    nickname: "CS2_Legend",
    rank: "Legendary Eagle",
    coefficient: 2.10,
    amount: 1000,
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=player2",
    isNew: true,
  },
  {
    id: 3,
    nickname: "HeadshotKing",
    rank: "Supreme Master",
    coefficient: 1.65,
    amount: 250,
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=player3",
    isNew: false,
  },
]

export function Header() {
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [notifications, setNotifications] = useState(mockNotifications)
  const { effectsEnabled } = useSettings()
  const { language } = useI18n()
  
  const newNotificationsCount = notifications.filter(n => n.isNew).length
  
  const getText = (key: string) => {
    return headerTranslations[language]?.[key] || headerTranslations.en[key] || key
  }
  
  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isNew: false })))
  }

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          {/* Logo */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className={`relative flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg bg-primary ${effectsEnabled ? "glow-primary" : ""}`}>
              <span className="text-lg sm:text-xl font-bold text-primary-foreground">D</span>
            </div>
            <span className="text-lg sm:text-xl font-bold tracking-tight truncate">
              <span className="text-primary">Duel</span>
              <span className="text-foreground">CS2</span>
            </span>
          </div>

          {/* Right side - Desktop: Bell, Balance, Premium, Avatar, Settings */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Desktop layout */}
            <div className="hidden sm:flex items-center gap-3">
              {/* 1. Notifications Bell - Desktop */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="relative h-9 w-9 hover:bg-secondary"
                    onClick={markAllAsRead}
                  >
                    <Bell className="h-5 w-5" />
                    {newNotificationsCount > 0 && (
                      <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                        {newNotificationsCount > 9 ? "9+" : newNotificationsCount}
                      </span>
                    )}
                    <span className="sr-only">{getText("notifications")}</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="end" className="w-80 p-0">
                  <div className="border-b border-border px-4 py-3">
                    <h4 className="font-semibold text-sm">{getText("notifications")}</h4>
                  </div>
                  <ScrollArea className="h-[300px]">
                    {notifications.length === 0 ? (
                      <div className="p-4 text-center text-muted-foreground text-sm">
                        {getText("noNotifications")}
                      </div>
                    ) : (
                      <div className="divide-y divide-border">
                        {notifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={`p-3 hover:bg-muted/50 transition-colors ${notification.isNew ? "bg-primary/5" : ""}`}
                          >
                            <div className="flex items-start gap-3">
                              <img
                                src={notification.avatarUrl}
                                alt={notification.nickname}
                                className="h-10 w-10 rounded-full border border-border"
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="font-medium text-sm truncate">
                                    {notification.nickname}
                                  </span>
                                  {notification.isNew && (
                                    <span className="h-2 w-2 rounded-full bg-red-500 shrink-0" />
                                  )}
                                </div>
                                <p className="text-xs text-muted-foreground">{notification.rank}</p>
                                <div className="flex items-center gap-3 mt-1 text-xs">
                                  <span className="text-muted-foreground">
                                    K: <span className="text-foreground font-medium">{notification.coefficient.toFixed(2)}</span>
                                  </span>
                                  <span className="text-muted-foreground">
                                    {getText("amount")}: <span className="text-primary font-medium">${notification.amount}</span>
                                  </span>
                                </div>
                                <Link href={`/profile?user=${notification.id}`}>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="mt-2 h-7 text-xs w-full"
                                  >
                                    {getText("viewProfile")}
                                  </Button>
                                </Link>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </ScrollArea>
                </PopoverContent>
              </Popover>

              {/* 2. Balance - Desktop */}
              <BalanceDropdown />

              {/* 3. Premium Button - Desktop (icon only) */}
              <Link href="/profile">
                <Button
                  size="icon"
                  className="premium-btn text-white h-9 w-9 border-0 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <Crown className="h-4 w-4" />
                  <span className="sr-only">{getText("premium")}</span>
                </Button>
              </Link>

              {/* 4. Avatar - Desktop */}
              <Link href="/profile">
                <Avatar className="h-9 w-9 border-2 border-primary/50 cursor-pointer hover:border-primary transition-colors">
                  <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=user" alt="User" />
                  <AvatarFallback className="bg-secondary text-secondary-foreground">U</AvatarFallback>
                </Avatar>
              </Link>

              {/* 5. Settings - Desktop */}
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 hover:bg-secondary hover:text-primary"
                onClick={() => setSettingsOpen(true)}
              >
                <Settings className="h-5 w-5" />
                <span className="sr-only">Settings</span>
              </Button>
            </div>
            
            {/* Mobile layout */}
            <div className="sm:hidden flex items-center gap-2">
              {/* Balance - Mobile */}
              <BalanceDropdown />
              
              {/* Notifications Bell - Mobile */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="relative h-9 w-9 hover:bg-secondary"
                    onClick={markAllAsRead}
                  >
                    <Bell className="h-5 w-5" />
                    {newNotificationsCount > 0 && (
                      <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                        {newNotificationsCount > 9 ? "9+" : newNotificationsCount}
                      </span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="end" className="w-80 p-0">
                  <div className="border-b border-border px-4 py-3">
                    <h4 className="font-semibold text-sm">{getText("notifications")}</h4>
                  </div>
                  <ScrollArea className="h-[300px]">
                    {notifications.length === 0 ? (
                      <div className="p-4 text-center text-muted-foreground text-sm">
                        {getText("noNotifications")}
                      </div>
                    ) : (
                      <div className="divide-y divide-border">
                        {notifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={`p-3 hover:bg-muted/50 transition-colors ${notification.isNew ? "bg-primary/5" : ""}`}
                          >
                            <div className="flex items-start gap-3">
                              <img
                                src={notification.avatarUrl}
                                alt={notification.nickname}
                                className="h-10 w-10 rounded-full border border-border"
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="font-medium text-sm truncate">
                                    {notification.nickname}
                                  </span>
                                  {notification.isNew && (
                                    <span className="h-2 w-2 rounded-full bg-red-500 shrink-0" />
                                  )}
                                </div>
                                <p className="text-xs text-muted-foreground">{notification.rank}</p>
                                <div className="flex items-center gap-3 mt-1 text-xs">
                                  <span className="text-muted-foreground">
                                    K: <span className="text-foreground font-medium">{notification.coefficient.toFixed(2)}</span>
                                  </span>
                                  <span className="text-muted-foreground">
                                    {getText("amount")}: <span className="text-primary font-medium">${notification.amount}</span>
                                  </span>
                                </div>
                                <Link href={`/profile?user=${notification.id}`}>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="mt-2 h-7 text-xs w-full"
                                  >
                                    {getText("viewProfile")}
                                  </Button>
                                </Link>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </ScrollArea>
                </PopoverContent>
              </Popover>
              
              {/* Avatar with dropdown - Mobile */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="relative rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    <Avatar className="h-9 w-9 border-2 border-primary/50 cursor-pointer">
                      <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=user" alt="User" />
                      <AvatarFallback className="bg-secondary text-secondary-foreground">U</AvatarFallback>
                    </Avatar>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-44">
                  <DropdownMenuItem asChild className="cursor-pointer">
                    <Link href="/profile" className="flex items-center">
                      <Crown className="h-4 w-4 mr-2 text-purple-500" />
                      <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 bg-clip-text text-transparent font-semibold">
                        {getText("premium")}
                      </span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="cursor-pointer">
                    <Link href="/profile">
                      <User className="h-4 w-4 mr-2" />
                      {getText("profile")}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => setSettingsOpen(true)}
                    className="cursor-pointer"
                  >
                    <Settings className="h-4 w-4 mr-2" />
                    {getText("settings")}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      <SettingsModal open={settingsOpen} onOpenChange={setSettingsOpen} />
    </>
  )
}
