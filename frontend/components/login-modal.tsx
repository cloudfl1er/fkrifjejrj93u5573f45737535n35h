"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n"
import { useSettings } from "@/lib/settings"

const modalTranslations: Record<string, Record<string, string>> = {
  ru: {
    loginRequired: "Требуется авторизация",
    loginRequiredDesc: "Войдите через Steam, чтобы участвовать в дуэлях и зарабатывать на своем мастерстве в CS2",
    loginWithSteam: "Войти через Steam",
    benefits: "Преимущества платформы:",
    benefit1: "Играйте дуэли 1 на 1 на деньги",
    benefit2: "Быстрый вывод выигрышей",
    benefit3: "Честная система коэффициентов",
    benefit4: "Турниры с крупными призами",
  },
  en: {
    loginRequired: "Login Required",
    loginRequiredDesc: "Login with Steam to participate in duels and earn from your CS2 skills",
    loginWithSteam: "Login with Steam",
    benefits: "Platform benefits:",
    benefit1: "Play 1v1 duels for money",
    benefit2: "Fast withdrawal of winnings",
    benefit3: "Fair odds system",
    benefit4: "Tournaments with big prizes",
  },
  de: {
    loginRequired: "Anmeldung erforderlich",
    loginRequiredDesc: "Melden Sie sich mit Steam an, um an Duellen teilzunehmen und mit Ihren CS2-Fähigkeiten zu verdienen",
    loginWithSteam: "Mit Steam anmelden",
    benefits: "Plattformvorteile:",
    benefit1: "Spielen Sie 1v1-Duelle um Geld",
    benefit2: "Schnelle Auszahlung von Gewinnen",
    benefit3: "Faires Quotensystem",
    benefit4: "Turniere mit großen Preisen",
  },
  zh: {
    loginRequired: "需要登录",
    loginRequiredDesc: "使用Steam登录参与对决，通过您的CS2技能赚钱",
    loginWithSteam: "使用Steam登录",
    benefits: "平台优势：",
    benefit1: "参加1v1金钱对决",
    benefit2: "快速提取奖金",
    benefit3: "公平的赔率系统",
    benefit4: "大奖锦标赛",
  },
  fr: {
    loginRequired: "Connexion requise",
    loginRequiredDesc: "Connectez-vous avec Steam pour participer aux duels et gagner grâce à vos compétences CS2",
    loginWithSteam: "Se connecter avec Steam",
    benefits: "Avantages de la plateforme :",
    benefit1: "Jouez des duels 1v1 pour de l'argent",
    benefit2: "Retrait rapide des gains",
    benefit3: "Système de cotes équitable",
    benefit4: "Tournois avec gros prix",
  },
  es: {
    loginRequired: "Inicio de sesión requerido",
    loginRequiredDesc: "Inicia sesión con Steam para participar en duelos y ganar con tus habilidades en CS2",
    loginWithSteam: "Iniciar sesión con Steam",
    benefits: "Beneficios de la plataforma:",
    benefit1: "Juega duelos 1v1 por dinero",
    benefit2: "Retiro rápido de ganancias",
    benefit3: "Sistema de cuotas justo",
    benefit4: "Torneos con grandes premios",
  },
}

interface LoginModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function LoginModal({ open, onOpenChange }: LoginModalProps) {
  const { language } = useI18n()
  const { effectsEnabled } = useSettings()

  const getText = (key: string) => {
    return modalTranslations[language]?.[key] || modalTranslations.en[key] || key
  }

  const handleSteamLogin = () => {
    // In production, this would redirect to Steam OAuth
    // For now, we'll just close the modal
    console.log("Steam login clicked")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="text-center sm:text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <svg 
              className="h-8 w-8 text-primary" 
              viewBox="0 0 24 24" 
              fill="currentColor"
            >
              <path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.253 0-2.265-1.014-2.265-2.265z"/>
            </svg>
          </div>
          <DialogTitle className="text-xl">{getText("loginRequired")}</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {getText("loginRequiredDesc")}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 space-y-3">
          <p className="text-sm font-medium text-foreground">{getText("benefits")}</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {getText("benefit1")}
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {getText("benefit2")}
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {getText("benefit3")}
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {getText("benefit4")}
            </li>
          </ul>
        </div>

        <Button
          onClick={handleSteamLogin}
          className={`mt-6 w-full bg-[#171a21] hover:bg-[#2a475e] text-white gap-3 h-12 text-base ${
            effectsEnabled ? "shadow-lg hover:shadow-xl transition-shadow" : ""
          }`}
        >
          <svg 
            className="h-6 w-6" 
            viewBox="0 0 24 24" 
            fill="currentColor"
          >
            <path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.253 0-2.265-1.014-2.265-2.265z"/>
          </svg>
          {getText("loginWithSteam")}
        </Button>
      </DialogContent>
    </Dialog>
  )
}
