"use client"

import { useState } from "react"
import { Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SettingsModal } from "@/components/settings-modal"
import { useSettings } from "@/lib/settings"
import { useI18n } from "@/lib/i18n"

const headerTranslations: Record<string, Record<string, string>> = {
  ru: { 
    settings: "Настройки", 
    login: "Войти",
  },
  en: { 
    settings: "Settings", 
    login: "Login",
  },
  de: { 
    settings: "Einstellungen", 
    login: "Anmelden",
  },
  zh: { 
    settings: "设置", 
    login: "登录",
  },
  fr: { 
    settings: "Paramètres", 
    login: "Connexion",
  },
  es: { 
    settings: "Configuración", 
    login: "Iniciar sesión",
  },
}

interface GuestHeaderProps {
  onLoginClick: () => void
}

export function GuestHeader({ onLoginClick }: GuestHeaderProps) {
  const [settingsOpen, setSettingsOpen] = useState(false)
  const { effectsEnabled } = useSettings()
  const { language } = useI18n()
  
  const getText = (key: string) => {
    return headerTranslations[language]?.[key] || headerTranslations.en[key] || key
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

          {/* Right side - Login button and Settings */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Steam Login Button */}
            <Button
              onClick={onLoginClick}
              className="bg-[#171a21] hover:bg-[#2a475e] text-white gap-2 px-3 sm:px-4"
            >
              <svg 
                className="h-5 w-5" 
                viewBox="0 0 24 24" 
                fill="currentColor"
              >
                <path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.253 0-2.265-1.014-2.265-2.265z"/>
              </svg>
              <span className="hidden sm:inline">{getText("login")}</span>
            </Button>

            {/* Settings */}
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 hover:bg-secondary hover:text-primary"
              onClick={() => setSettingsOpen(true)}
            >
              <Settings className="h-5 w-5" />
              <span className="sr-only">{getText("settings")}</span>
            </Button>
          </div>
        </div>
      </header>

      <SettingsModal open={settingsOpen} onOpenChange={setSettingsOpen} />
    </>
  )
}
