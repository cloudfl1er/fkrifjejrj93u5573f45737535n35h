"use client"

import { Home, Search, Plus, Trophy, Wallet } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n"
import { useSettings } from "@/lib/settings"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navItems = [
  { id: "home", icon: Home, labelKey: "home", href: "/" },
  { id: "search", icon: Search, labelKey: "search", href: "/search" },
  { id: "create", icon: Plus, labelKey: "create", isMain: true, href: "/create" },
  { id: "tournaments", icon: Trophy, labelKey: "tournaments", href: "/tournaments" },
  { id: "wallet", icon: Wallet, labelKey: "wallet", href: "/wallet" },
]

export function FooterNav() {
  const { t } = useI18n()
  const { effectsEnabled } = useSettings()
  const pathname = usePathname()

  const getActiveItem = () => {
    const item = navItems.find(item => item.href === pathname)
    return item?.id || "home"
  }

  const activeItem = getActiveItem()

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/95 backdrop-blur-xl safe-area-bottom">
      <nav className="w-full max-w-lg mx-auto px-2 sm:px-4">
        <ul className="flex items-center justify-between py-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeItem === item.id

            if (item.isMain) {
              return (
                <li key={item.id} className="relative -mt-6 flex-shrink-0">
                  <Link href={item.href}>
                    <Button
                      className={`h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 ${
                        effectsEnabled ? "glow-primary" : ""
                      }`}
                    >
                      <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                      <span className="sr-only">{t(item.labelKey)}</span>
                    </Button>
                  </Link>
                  {effectsEnabled && (
                    <div className="absolute -inset-2 -z-10 rounded-full bg-primary/30 blur-xl" />
                  )}
                </li>
              )
            }

            return (
              <li key={item.id} className="flex-1 flex justify-center">
                <Link
                  href={item.href}
                  className={`relative flex flex-col items-center gap-1 rounded-lg px-2 sm:px-4 py-2 transition-colors ${
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  <span className="text-[10px] sm:text-xs">{t(item.labelKey)}</span>
                  {isActive && effectsEnabled && (
                    <span className="absolute bottom-1 h-1 w-1 rounded-full bg-primary" />
                  )}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </footer>
  )
}
