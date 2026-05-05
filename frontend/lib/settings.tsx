"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type ColorTheme = "yellow" | "green" | "red" | "purple"

interface SettingsContextType {
  isDarkTheme: boolean
  toggleTheme: () => void
  effectsEnabled: boolean
  toggleEffects: () => void
  colorTheme: ColorTheme
  setColorTheme: (theme: ColorTheme) => void
}

const SettingsContext = createContext<SettingsContextType | null>(null)

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [isDarkTheme, setIsDarkTheme] = useState(true)
  const [effectsEnabled, setEffectsEnabled] = useState(true)
  const [colorTheme, setColorThemeState] = useState<ColorTheme>("yellow")
  const [mounted, setMounted] = useState(false)

  // Load saved settings from localStorage on mount
  useEffect(() => {
    setMounted(true)
    
    // Load color theme
    const savedColorTheme = localStorage.getItem("colorTheme") as ColorTheme | null
    if (savedColorTheme && ["yellow", "green", "red", "purple"].includes(savedColorTheme)) {
      setColorThemeState(savedColorTheme)
    }
    
    // Load dark theme preference
    const savedDarkTheme = localStorage.getItem("isDarkTheme")
    if (savedDarkTheme !== null) {
      setIsDarkTheme(savedDarkTheme === "true")
    }
    
    // Load effects preference
    const savedEffects = localStorage.getItem("effectsEnabled")
    if (savedEffects !== null) {
      setEffectsEnabled(savedEffects === "true")
    }
  }, [])

  // Apply dark/light theme to html element
  useEffect(() => {
    if (!mounted) return
    
    if (isDarkTheme) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
    localStorage.setItem("isDarkTheme", String(isDarkTheme))
  }, [isDarkTheme, mounted])

  // Apply color theme to html element
  useEffect(() => {
    if (!mounted) return
    
    // Remove all color theme classes
    document.documentElement.classList.remove(
      "theme-yellow",
      "theme-green",
      "theme-red",
      "theme-purple"
    )
    // Add current color theme class
    document.documentElement.classList.add(`theme-${colorTheme}`)
    localStorage.setItem("colorTheme", colorTheme)
  }, [colorTheme, mounted])

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme)
  }

  const toggleEffects = () => {
    const newValue = !effectsEnabled
    setEffectsEnabled(newValue)
    localStorage.setItem("effectsEnabled", String(newValue))
  }

  const setColorTheme = (theme: ColorTheme) => {
    setColorThemeState(theme)
  }

  return (
    <SettingsContext.Provider
      value={{ isDarkTheme, toggleTheme, effectsEnabled, toggleEffects, colorTheme, setColorTheme }}
    >
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings() {
  const context = useContext(SettingsContext)
  if (!context) {
    throw new Error("useSettings must be used within SettingsProvider")
  }
  return context
}
