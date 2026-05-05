"use client"

import { useState } from "react"
import { ChevronDown, Plus, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useI18n } from "@/lib/i18n"
import { useSettings } from "@/lib/settings"

export function BalanceDropdown() {
  const { t } = useI18n()
  const { effectsEnabled } = useSettings()
  const [balance] = useState(125)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className={`flex items-center gap-1 sm:gap-2 rounded-full border border-primary/30 bg-primary/10 px-2 sm:px-4 py-1.5 sm:py-2 hover:bg-primary/20 hover:border-primary/50 transition-all ${
            effectsEnabled ? "hover:shadow-[0_0_15px_rgba(220,80,60,0.3)]" : ""
          }`}
        >
          <span className="text-xs sm:text-sm font-bold text-primary">
            ${balance}
          </span>
          <ChevronDown className="h-3 w-3 sm:h-4 sm:w-4 text-primary/70 transition-transform duration-200 group-data-[state=open]:rotate-180" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        align="end" 
        className="w-48 border-primary/20 bg-card/95 backdrop-blur-xl"
      >
        <DropdownMenuItem className="flex items-center gap-3 cursor-pointer hover:bg-primary/10 focus:bg-primary/10">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-500/20">
            <Plus className="h-4 w-4 text-green-500" />
          </div>
          <span className="font-medium">{t("deposit")}</span>
        </DropdownMenuItem>
        <DropdownMenuItem className="flex items-center gap-3 cursor-pointer hover:bg-primary/10 focus:bg-primary/10">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/20">
            <ArrowUpRight className="h-4 w-4 text-accent" />
          </div>
          <span className="font-medium">{t("withdraw")}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
