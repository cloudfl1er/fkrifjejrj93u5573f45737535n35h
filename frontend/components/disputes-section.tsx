"use client"

import { useState } from "react"
import { AlertTriangle, CheckCircle2, Clock, FileText, MessageSquare, PartyPopper } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const disputeTranslations: Record<string, Record<string, string>> = {
  ru: {
    disputes: "Споры",
    noDisputes: "К счастью, у вас нет споров",
    noDisputesDesc: "Все ваши матчи прошли честно",
    statusCreated: "Заявка создана",
    statusReview: "На рассмотрении",
    statusWaiting: "Ожидает ответа",
    statusResolved: "Решение вынесено",
    opponent: "Соперник",
    match: "Матч",
    amount: "Сумма",
    createdAt: "Создано",
    result: "Результат",
    yourFavor: "В вашу пользу",
    opponentFavor: "В пользу соперника",
    refunded: "Возврат средств",
  },
  en: {
    disputes: "Disputes",
    noDisputes: "Fortunately, you have no disputes",
    noDisputesDesc: "All your matches were played fairly",
    statusCreated: "Request created",
    statusReview: "Under review",
    statusWaiting: "Awaiting response",
    statusResolved: "Decision made",
    opponent: "Opponent",
    match: "Match",
    amount: "Amount",
    createdAt: "Created",
    result: "Result",
    yourFavor: "In your favor",
    opponentFavor: "In opponent's favor",
    refunded: "Refunded",
  },
  de: {
    disputes: "Streitigkeiten",
    noDisputes: "Zum Glück haben Sie keine Streitigkeiten",
    noDisputesDesc: "Alle Ihre Spiele waren fair",
    statusCreated: "Anfrage erstellt",
    statusReview: "In Prüfung",
    statusWaiting: "Wartet auf Antwort",
    statusResolved: "Entscheidung getroffen",
    opponent: "Gegner",
    match: "Spiel",
    amount: "Betrag",
    createdAt: "Erstellt",
    result: "Ergebnis",
    yourFavor: "Zu Ihren Gunsten",
    opponentFavor: "Zugunsten des Gegners",
    refunded: "Erstattet",
  },
  zh: {
    disputes: "争议",
    noDisputes: "幸运的是，您没有争议",
    noDisputesDesc: "您的所有比赛都是公平进行的",
    statusCreated: "请求已创建",
    statusReview: "审核中",
    statusWaiting: "等待回复",
    statusResolved: "已做出决定",
    opponent: "对手",
    match: "比赛",
    amount: "金额",
    createdAt: "创建时间",
    result: "结果",
    yourFavor: "对您有利",
    opponentFavor: "对对手有利",
    refunded: "已退款",
  },
  fr: {
    disputes: "Litiges",
    noDisputes: "Heureusement, vous n'avez pas de litiges",
    noDisputesDesc: "Tous vos matchs se sont déroulés équitablement",
    statusCreated: "Demande créée",
    statusReview: "En cours d'examen",
    statusWaiting: "En attente de réponse",
    statusResolved: "Décision rendue",
    opponent: "Adversaire",
    match: "Match",
    amount: "Montant",
    createdAt: "Créé",
    result: "Résultat",
    yourFavor: "En votre faveur",
    opponentFavor: "En faveur de l'adversaire",
    refunded: "Remboursé",
  },
  es: {
    disputes: "Disputas",
    noDisputes: "Afortunadamente, no tienes disputas",
    noDisputesDesc: "Todos tus partidos fueron justos",
    statusCreated: "Solicitud creada",
    statusReview: "En revisión",
    statusWaiting: "Esperando respuesta",
    statusResolved: "Decisión tomada",
    opponent: "Oponente",
    match: "Partida",
    amount: "Cantidad",
    createdAt: "Creado",
    result: "Resultado",
    yourFavor: "A tu favor",
    opponentFavor: "A favor del oponente",
    refunded: "Reembolsado",
  },
}

type DisputeStatus = "created" | "review" | "waiting" | "resolved"

interface Dispute {
  id: string
  opponentName: string
  opponentAvatar: string
  map: string
  amount: number
  status: DisputeStatus
  createdAt: string
  result?: "your_favor" | "opponent_favor" | "refunded"
}

// Demo data - in production this would come from API
const demoDisputes: Dispute[] = [
  // Empty for demo - shows "no disputes" message
]

// For testing with disputes, uncomment this:
// const demoDisputes: Dispute[] = [
//   {
//     id: "1",
//     opponentName: "SuspectPlayer",
//     opponentAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=suspect1",
//     map: "Mirage",
//     amount: 50,
//     status: "review",
//     createdAt: "2024-01-15",
//   },
//   {
//     id: "2",
//     opponentName: "CheaterMaybe",
//     opponentAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=cheater2",
//     map: "Dust 2",
//     amount: 100,
//     status: "resolved",
//     createdAt: "2024-01-10",
//     result: "your_favor",
//   },
// ]

const statusConfig: Record<DisputeStatus, { index: number; color: string; bgColor: string }> = {
  created: { index: 0, color: "text-muted-foreground", bgColor: "bg-muted" },
  review: { index: 1, color: "text-primary", bgColor: "bg-primary/20" },
  waiting: { index: 2, color: "text-amber-500", bgColor: "bg-amber-500/20" },
  resolved: { index: 3, color: "text-green-500", bgColor: "bg-green-500/20" },
}

interface DisputesSectionProps {
  disputes?: Dispute[]
}

export function DisputesSection({ disputes = demoDisputes }: DisputesSectionProps) {
  const { language } = useI18n()

  const getText = (key: string) => {
    return disputeTranslations[language]?.[key] || disputeTranslations.en[key] || key
  }

  const getStatusText = (status: DisputeStatus) => {
    const statusMap: Record<DisputeStatus, string> = {
      created: getText("statusCreated"),
      review: getText("statusReview"),
      waiting: getText("statusWaiting"),
      resolved: getText("statusResolved"),
    }
    return statusMap[status]
  }

  const getResultText = (result?: "your_favor" | "opponent_favor" | "refunded") => {
    if (!result) return ""
    const resultMap = {
      your_favor: getText("yourFavor"),
      opponent_favor: getText("opponentFavor"),
      refunded: getText("refunded"),
    }
    return resultMap[result]
  }

  const getResultColor = (result?: "your_favor" | "opponent_favor" | "refunded") => {
    if (!result) return ""
    const colorMap = {
      your_favor: "text-green-500 bg-green-500/20 border-green-500/30",
      opponent_favor: "text-red-500 bg-red-500/20 border-red-500/30",
      refunded: "text-amber-500 bg-amber-500/20 border-amber-500/30",
    }
    return colorMap[result]
  }

  return (
    <Card className="mt-6">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <AlertTriangle className="h-5 w-5 text-amber-500" />
          {getText("disputes")}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {disputes.length === 0 ? (
          // No disputes state
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="mb-4 rounded-full bg-green-500/10 p-4">
              <PartyPopper className="h-8 w-8 text-green-500" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-1">
              {getText("noDisputes")}
            </h3>
            <p className="text-sm text-muted-foreground">
              {getText("noDisputesDesc")}
            </p>
          </div>
        ) : (
          // Disputes list
          <div className="space-y-4">
            {disputes.map((dispute) => (
              <div
                key={dispute.id}
                className="rounded-xl border border-border bg-card/50 p-4"
              >
                {/* Header with opponent info */}
                <div className="flex items-center gap-3 mb-4">
                  <Avatar className="h-10 w-10 border-2 border-border">
                    <AvatarImage src={dispute.opponentAvatar} alt={dispute.opponentName} />
                    <AvatarFallback>{dispute.opponentName[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm text-muted-foreground">{getText("opponent")}:</span>
                      <span className="font-medium text-foreground">{dispute.opponentName}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
                      <span>{dispute.map}</span>
                      <span>|</span>
                      <span className="font-medium text-accent">${dispute.amount}</span>
                    </div>
                  </div>
                </div>

                {/* Status Progress Bar */}
                <div className="relative mb-3">
                  <div className="flex justify-between mb-2">
                    {(["created", "review", "waiting", "resolved"] as DisputeStatus[]).map((status, index) => {
                      const config = statusConfig[status]
                      const currentIndex = statusConfig[dispute.status].index
                      const isActive = index <= currentIndex
                      const isCurrent = status === dispute.status

                      return (
                        <div
                          key={status}
                          className={cn(
                            "flex flex-col items-center flex-1",
                            index > 0 && "relative"
                          )}
                        >
                          {/* Connector line */}
                          {index > 0 && (
                            <div
                              className={cn(
                                "absolute top-3 right-1/2 w-full h-0.5 -z-10",
                                index <= currentIndex ? "bg-primary" : "bg-border"
                              )}
                            />
                          )}
                          
                          {/* Status dot */}
                          <div
                            className={cn(
                              "w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-medium transition-all",
                              isCurrent
                                ? cn(config.bgColor, config.color, "ring-2 ring-offset-2 ring-offset-background", 
                                    status === "resolved" ? "ring-green-500" : 
                                    status === "waiting" ? "ring-amber-500" : "ring-primary")
                                : isActive
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-muted text-muted-foreground"
                            )}
                          >
                            {status === "resolved" ? (
                              <CheckCircle2 className="h-3 w-3" />
                            ) : status === "waiting" ? (
                              <MessageSquare className="h-3 w-3" />
                            ) : status === "review" ? (
                              <Clock className="h-3 w-3" />
                            ) : (
                              <FileText className="h-3 w-3" />
                            )}
                          </div>
                          
                          {/* Status label */}
                          <span
                            className={cn(
                              "text-[9px] sm:text-[10px] mt-1 text-center leading-tight max-w-[60px] sm:max-w-[80px]",
                              isCurrent ? config.color : isActive ? "text-foreground" : "text-muted-foreground"
                            )}
                          >
                            {getStatusText(status)}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Result badge for resolved disputes */}
                {dispute.status === "resolved" && dispute.result && (
                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
                    <span className="text-xs text-muted-foreground">{getText("result")}:</span>
                    <Badge
                      variant="outline"
                      className={cn("text-xs", getResultColor(dispute.result))}
                    >
                      {getResultText(dispute.result)}
                    </Badge>
                  </div>
                )}

                {/* Created date */}
                <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span>{getText("createdAt")}: {dispute.createdAt}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
