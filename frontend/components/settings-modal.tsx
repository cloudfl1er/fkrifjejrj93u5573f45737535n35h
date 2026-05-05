"use client"

import { Moon, Sun, Sparkles, Check } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { useI18n, languages } from "@/lib/i18n"
import { useSettings } from "@/lib/settings"
import { cn } from "@/lib/utils"

interface SettingsModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

// Flag components using SVG for crisp rendering
const flags: Record<string, React.ReactNode> = {
  ru: (
    <svg viewBox="0 0 36 24" className="h-6 w-9 rounded-sm overflow-hidden">
      <rect width="36" height="8" fill="#fff" />
      <rect y="8" width="36" height="8" fill="#0039A6" />
      <rect y="16" width="36" height="8" fill="#D52B1E" />
    </svg>
  ),
  en: (
    <svg viewBox="0 0 36 24" className="h-6 w-9 rounded-sm overflow-hidden">
      <rect width="36" height="24" fill="#012169" />
      <path d="M0,0 L36,24 M36,0 L0,24" stroke="#fff" strokeWidth="2.4" />
      <path d="M0,0 L36,24 M36,0 L0,24" stroke="#C8102E" strokeWidth="1.2" />
      <path d="M18,0 V24 M0,12 H36" stroke="#fff" strokeWidth="4" />
      <path d="M18,0 V24 M0,12 H36" stroke="#C8102E" strokeWidth="2.4" />
    </svg>
  ),
  de: (
    <svg viewBox="0 0 36 24" className="h-6 w-9 rounded-sm overflow-hidden">
      <rect width="36" height="8" fill="#000" />
      <rect y="8" width="36" height="8" fill="#DD0000" />
      <rect y="16" width="36" height="8" fill="#FFCE00" />
    </svg>
  ),
  zh: (
    <svg viewBox="0 0 36 24" className="h-6 w-9 rounded-sm overflow-hidden">
      <rect width="36" height="24" fill="#DE2910" />
      <g fill="#FFDE00">
        <polygon points="6,4 7.2,7.5 4,5.5 8,5.5 4.8,7.5" />
        <polygon points="12,2 12.4,3.2 11.2,2.4 12.8,2.4 11.6,3.2" transform="scale(0.8) translate(3,0)" />
        <polygon points="14,4 14.4,5.2 13.2,4.4 14.8,4.4 13.6,5.2" transform="scale(0.8) translate(4,1)" />
        <polygon points="14,7 14.4,8.2 13.2,7.4 14.8,7.4 13.6,8.2" transform="scale(0.8) translate(4,2)" />
        <polygon points="12,9 12.4,10.2 11.2,9.4 12.8,9.4 11.6,10.2" transform="scale(0.8) translate(3,3)" />
      </g>
    </svg>
  ),
  fr: (
    <svg viewBox="0 0 36 24" className="h-6 w-9 rounded-sm overflow-hidden">
      <rect width="12" height="24" fill="#002654" />
      <rect x="12" width="12" height="24" fill="#fff" />
      <rect x="24" width="12" height="24" fill="#CE1126" />
    </svg>
  ),
  es: (
    <svg viewBox="0 0 36 24" className="h-6 w-9 rounded-sm overflow-hidden">
      <rect width="36" height="24" fill="#AA151B" />
      <rect y="6" width="36" height="12" fill="#F1BF00" />
    </svg>
  ),
}

export function SettingsModal({ open, onOpenChange }: SettingsModalProps) {
  const { t, language, setLanguage } = useI18n()
  const { isDarkTheme, toggleTheme, effectsEnabled, toggleEffects } = useSettings()

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md border-border/50 bg-card/95 backdrop-blur-xl p-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
        
        <DialogHeader className="relative p-6 pb-4 border-b border-border/50">
          <DialogTitle className="text-xl font-bold text-center">
            {t("settings")}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Configure theme, effects and language preferences
          </DialogDescription>
        </DialogHeader>

        <div className="relative p-6 space-y-6">
          {/* Theme Toggle */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              {t("theme")}
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => isDarkTheme && toggleTheme()}
                className={cn(
                  "relative flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all duration-300",
                  !isDarkTheme
                    ? "border-primary bg-primary/10 shadow-lg shadow-primary/20"
                    : "border-border/50 bg-secondary/30 hover:border-border hover:bg-secondary/50"
                )}
              >
                <div className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-full transition-all",
                  !isDarkTheme ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                )}>
                  <Sun className="h-6 w-6" />
                </div>
                <span className={cn(
                  "text-sm font-medium",
                  !isDarkTheme ? "text-foreground" : "text-muted-foreground"
                )}>
                  {t("lightTheme")}
                </span>
                {!isDarkTheme && (
                  <div className="absolute top-2 right-2 h-5 w-5 rounded-full bg-primary flex items-center justify-center">
                    <Check className="h-3 w-3 text-primary-foreground" />
                  </div>
                )}
              </button>

              <button
                onClick={() => !isDarkTheme && toggleTheme()}
                className={cn(
                  "relative flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all duration-300",
                  isDarkTheme
                    ? "border-primary bg-primary/10 shadow-lg shadow-primary/20"
                    : "border-border/50 bg-secondary/30 hover:border-border hover:bg-secondary/50"
                )}
              >
                <div className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-full transition-all",
                  isDarkTheme ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                )}>
                  <Moon className="h-6 w-6" />
                </div>
                <span className={cn(
                  "text-sm font-medium",
                  isDarkTheme ? "text-foreground" : "text-muted-foreground"
                )}>
                  {t("darkTheme")}
                </span>
                {isDarkTheme && (
                  <div className="absolute top-2 right-2 h-5 w-5 rounded-full bg-primary flex items-center justify-center">
                    <Check className="h-3 w-3 text-primary-foreground" />
                  </div>
                )}
              </button>
            </div>
          </div>

          {/* Effects Toggle */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              {t("effects")}
            </h3>
            <button
              onClick={toggleEffects}
              className={cn(
                "w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-300",
                effectsEnabled
                  ? "border-primary bg-primary/10"
                  : "border-border/50 bg-secondary/30 hover:border-border"
              )}
            >
              <div className="flex items-center gap-4">
                <div className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full transition-all",
                  effectsEnabled ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                )}>
                  <Sparkles className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <p className="font-medium">{t("rainEffect")}</p>
                  <p className="text-xs text-muted-foreground">
                    {effectsEnabled ? t("effectsOn") : t("effectsOff")}
                  </p>
                </div>
              </div>
              <div className={cn(
                "h-6 w-11 rounded-full transition-all duration-300 relative",
                effectsEnabled ? "bg-primary" : "bg-secondary"
              )}>
                <div className={cn(
                  "absolute top-1 h-4 w-4 rounded-full bg-white transition-all duration-300",
                  effectsEnabled ? "left-6" : "left-1"
                )} />
              </div>
            </button>
          </div>

          {/* Language Selection */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              {t("language")}
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={cn(
                    "relative flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all duration-300",
                    language === lang.code
                      ? "border-primary bg-primary/10 shadow-lg shadow-primary/20"
                      : "border-border/50 bg-secondary/30 hover:border-border hover:bg-secondary/50"
                  )}
                >
                  <div className="relative">
                    {flags[lang.code]}
                    {language === lang.code && (
                      <div className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary flex items-center justify-center">
                        <Check className="h-2.5 w-2.5 text-primary-foreground" />
                      </div>
                    )}
                  </div>
                  <span className={cn(
                    "text-xs font-medium",
                    language === lang.code ? "text-foreground" : "text-muted-foreground"
                  )}>
                    {lang.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
