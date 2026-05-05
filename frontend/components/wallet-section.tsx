"use client"

import { useEffect, useState, useRef } from "react"
import { 
  ArrowDownToLine, 
  ArrowUpFromLine, 
  CreditCard, 
  TrendingUp, 
  TrendingDown,
  History,
  Coins,
  RefreshCw,
  Plus,
  Minus,
  Phone,
  Wallet,
  X,
  Unlink,
  Bitcoin,
  ChevronDown,
  Check
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useI18n } from "@/lib/i18n"
import { useSettings } from "@/lib/settings"
import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type Currency = "RUB" | "USD" | "CNY"

const currencySymbols: Record<Currency, string> = {
  RUB: "₽",
  USD: "$",
  CNY: "¥"
}

const exchangeRates: Record<Currency, number> = {
  RUB: 1,
  USD: 0.011,
  CNY: 0.078
}

type PaymentMethodType = "card" | "phone" | "crypto"

interface PaymentMethod {
  id: string
  type: PaymentMethodType
  value: string
  details?: string
  network?: string
}

const countries = [
  { code: "RU", name: "Россия", prefix: "+7", format: "XXX XXX-XX-XX", length: 10 },
  { code: "US", name: "USA", prefix: "+1", format: "XXX XXX-XXXX", length: 10 },
  { code: "CN", name: "中国", prefix: "+86", format: "XXX XXXX XXXX", length: 11 },
  { code: "KZ", name: "Казахстан", prefix: "+7", format: "XXX XXX-XX-XX", length: 10 },
  { code: "UA", name: "Україна", prefix: "+380", format: "XX XXX-XX-XX", length: 9 },
]

const cryptoNetworks = [
  { id: "ton", name: "TON", icon: "💎" },
  { id: "usdt_ton", name: "USDT (TON)", icon: "💵" },
  { id: "btc", name: "BTC", icon: "₿" },
  { id: "tether", name: "Tether (TRC20)", icon: "💲" },
]

const walletTranslations: Record<string, Record<string, string>> = {
  ru: {
    walletTitle: "КОШЕЛЕК",
    balance: "Баланс",
    deposit: "Пополнить",
    withdraw: "Вывести",
    paymentMethods: "Способы оплаты",
    recentTransactions: "Последние транзакции",
    totalDeposits: "Всего пополнений",
    depositSum: "Сумма пополнений",
    withdrawSum: "Сумма выводов",
    profit: "Профит",
    addMethod: "Добавить способ",
    unlink: "Отвязать",
    addCard: "Добавить карту",
    addPhone: "Добавить телефон",
    addCrypto: "Добавить криптокошелек",
    cardNumber: "Номер карты",
    phoneNumber: "Номер телефона",
    bankName: "Название банка",
    cryptoAddress: "Адрес кошелька",
    selectNetwork: "Выберите сеть",
    selectCountry: "Выберите страну",
    save: "Сохранить",
    cancel: "Отмена",
    systemStatus: "СИСТЕМА ПЛАТЕЖЕЙ АКТИВНА",
    maxMethods: "Максимум 3 способа оплаты",
    card: "Карта",
    phone: "Телефон",
    duel: "Дуэль",
  },
  en: {
    walletTitle: "WALLET",
    balance: "Balance",
    deposit: "Deposit",
    withdraw: "Withdraw",
    paymentMethods: "Payment Methods",
    recentTransactions: "Recent Transactions",
    totalDeposits: "Total Deposits",
    depositSum: "Deposit Sum",
    withdrawSum: "Withdraw Sum",
    profit: "Profit",
    addMethod: "Add Method",
    unlink: "Unlink",
    addCard: "Add Card",
    addPhone: "Add Phone",
    addCrypto: "Add Crypto Wallet",
    cardNumber: "Card Number",
    phoneNumber: "Phone Number",
    bankName: "Bank Name",
    cryptoAddress: "Wallet Address",
    selectNetwork: "Select Network",
    selectCountry: "Select Country",
    save: "Save",
    cancel: "Cancel",
    systemStatus: "PAYMENT SYSTEM ACTIVE",
    maxMethods: "Maximum 3 payment methods",
    card: "Card",
    phone: "Phone",
    duel: "Duel",
  },
  de: {
    walletTitle: "GELDBÖRSE",
    balance: "Guthaben",
    deposit: "Einzahlen",
    withdraw: "Auszahlen",
    paymentMethods: "Zahlungsmethoden",
    recentTransactions: "Letzte Transaktionen",
    totalDeposits: "Gesamte Einzahlungen",
    depositSum: "Einzahlungssumme",
    withdrawSum: "Auszahlungssumme",
    profit: "Gewinn",
    addMethod: "Methode hinzufügen",
    unlink: "Trennen",
    addCard: "Karte hinzufügen",
    addPhone: "Telefon hinzufügen",
    addCrypto: "Krypto-Wallet hinzufügen",
    cardNumber: "Kartennummer",
    phoneNumber: "Telefonnummer",
    bankName: "Bankname",
    cryptoAddress: "Wallet-Adresse",
    selectNetwork: "Netzwerk wählen",
    selectCountry: "Land wählen",
    save: "Speichern",
    cancel: "Abbrechen",
    systemStatus: "ZAHLUNGSSYSTEM AKTIV",
    maxMethods: "Maximal 3 Zahlungsmethoden",
    card: "Karte",
    phone: "Telefon",
    duel: "Duell",
  },
  zh: {
    walletTitle: "钱包",
    balance: "余额",
    deposit: "充值",
    withdraw: "提现",
    paymentMethods: "支付方式",
    recentTransactions: "最近交易",
    totalDeposits: "总充值次数",
    depositSum: "充值总额",
    withdrawSum: "提现总额",
    profit: "利润",
    addMethod: "添加方式",
    unlink: "解绑",
    addCard: "添加银行卡",
    addPhone: "添加手机号",
    addCrypto: "添加加密钱包",
    cardNumber: "卡号",
    phoneNumber: "手机号",
    bankName: "银行名称",
    cryptoAddress: "钱包地址",
    selectNetwork: "选择网络",
    selectCountry: "选择国家",
    save: "保存",
    cancel: "取消",
    systemStatus: "支付系统正常",
    maxMethods: "最多3种支付方式",
    card: "银行卡",
    phone: "手机",
    duel: "对决",
  },
  fr: {
    walletTitle: "PORTEFEUILLE",
    balance: "Solde",
    deposit: "Déposer",
    withdraw: "Retirer",
    paymentMethods: "Méthodes de paiement",
    recentTransactions: "Transactions récentes",
    totalDeposits: "Total des dépôts",
    depositSum: "Somme des dépôts",
    withdrawSum: "Somme des retraits",
    profit: "Profit",
    addMethod: "Ajouter",
    unlink: "Dissocier",
    addCard: "Ajouter une carte",
    addPhone: "Ajouter un téléphone",
    addCrypto: "Ajouter un portefeuille crypto",
    cardNumber: "Numéro de carte",
    phoneNumber: "Numéro de téléphone",
    bankName: "Nom de la banque",
    cryptoAddress: "Adresse du portefeuille",
    selectNetwork: "Sélectionner le réseau",
    selectCountry: "Sélectionner le pays",
    save: "Enregistrer",
    cancel: "Annuler",
    systemStatus: "SYSTÈME DE PAIEMENT ACTIF",
    maxMethods: "Maximum 3 méthodes de paiement",
    card: "Carte",
    phone: "Téléphone",
    duel: "Duel",
  },
  es: {
    walletTitle: "CARTERA",
    balance: "Saldo",
    deposit: "Depositar",
    withdraw: "Retirar",
    paymentMethods: "Métodos de pago",
    recentTransactions: "Transacciones recientes",
    totalDeposits: "Total de depósitos",
    depositSum: "Suma de depósitos",
    withdrawSum: "Suma de retiros",
    profit: "Beneficio",
    addMethod: "Agregar",
    unlink: "Desvincular",
    addCard: "Agregar tarjeta",
    addPhone: "Agregar teléfono",
    addCrypto: "Agregar billetera crypto",
    cardNumber: "Número de tarjeta",
    phoneNumber: "Número de teléfono",
    bankName: "Nombre del banco",
    cryptoAddress: "Dirección de billetera",
    selectNetwork: "Seleccionar red",
    selectCountry: "Seleccionar país",
    save: "Guardar",
    cancel: "Cancelar",
    systemStatus: "SISTEMA DE PAGO ACTIVO",
    maxMethods: "Máximo 3 métodos de pago",
    card: "Tarjeta",
    phone: "Teléfono",
    duel: "Duelo",
  },
}

const mockTransactions = [
  { id: 1, type: "deposit", amount: 5000, date: "2024-01-15 14:32", methodKey: "card", methodSuffix: " *4521" },
  { id: 2, type: "withdraw", amount: 2500, date: "2024-01-14 18:45", methodKey: "phone", methodSuffix: "" },
  { id: 3, type: "deposit", amount: 10000, date: "2024-01-13 09:12", methodKey: null, methodSuffix: "BTC" },
  { id: 4, type: "win", amount: 3200, date: "2024-01-12 22:05", methodKey: "duel", methodSuffix: " #1847" },
  { id: 5, type: "deposit", amount: 1500, date: "2024-01-11 16:28", methodKey: "card", methodSuffix: " *4521" },
  { id: 6, type: "withdraw", amount: 8000, date: "2024-01-10 11:55", methodKey: null, methodSuffix: "TON" },
]

// Animated money bag icon component
function AnimatedMoneyBag({ isAnimating }: { isAnimating: boolean }) {
  return (
    <div className="relative w-28 h-28 mx-auto mb-6">
      <div 
        className={cn(
          "relative w-full h-full flex items-center justify-center transition-all duration-1000",
          isAnimating ? "animate-card-fly-in" : ""
        )}
      >
        {/* Minimalistic money bag SVG */}
        <svg 
          viewBox="0 0 64 64" 
          className="w-full h-full"
          style={{ 
            filter: isAnimating 
              ? "drop-shadow(0 0 16px hsl(var(--primary) / 0.5))" 
              : "drop-shadow(0 2px 4px rgba(0,0,0,0.15))",
            transition: "filter 0.5s ease"
          }}
        >
          {/* Money bag body - rounded bottom */}
          <path 
            d="M12 28 C12 28 8 38 8 46 C8 54 16 58 32 58 C48 58 56 54 56 46 C56 38 52 28 52 28"
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          
          {/* Bag neck/tie area */}
          <path 
            d="M20 28 L20 24 C20 20 24 16 32 16 C40 16 44 20 44 24 L44 28"
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="2"
            strokeLinecap="round"
          />
          
          {/* Tie/ribbon */}
          <ellipse 
            cx="32" cy="28" 
            rx="12" ry="4"
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="2"
          />
          
          {/* Bag top knot */}
          <path 
            d="M26 16 C26 10 28 6 32 6 C36 6 38 10 38 16"
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="2"
            strokeLinecap="round"
          />
          
          {/* Dollar sign */}
          <text 
            x="32" 
            y="46" 
            textAnchor="middle"
            fill="hsl(var(--primary))"
            style={{ fontSize: "16px", fontWeight: 300 }}
          >
            $
          </text>
          
          {/* Shine effect */}
          <defs>
            <linearGradient id="moneyBagShine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="45%" stopColor="transparent" />
              <stop offset="50%" stopColor="white" stopOpacity="0.6" />
              <stop offset="55%" stopColor="transparent" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
            <clipPath id="bagClip">
              <path d="M12 28 C12 28 8 38 8 46 C8 54 16 58 32 58 C48 58 56 54 56 46 C56 38 52 28 52 28 L44 28 L44 24 C44 20 40 16 32 16 C24 16 20 20 20 24 L20 28 Z" />
            </clipPath>
          </defs>
          
          <rect 
            x="-60" 
            y="10" 
            width="120" 
            height="60" 
            fill="url(#moneyBagShine)"
            clipPath="url(#bagClip)"
            className={cn(isAnimating && "animate-card-shine")}
          />
        </svg>
        
        {/* Subtle sparkle effects */}
        <div className="absolute top-4 right-4 w-1.5 h-1.5 bg-primary rounded-full animate-sparkle-1 opacity-60" />
        <div className="absolute bottom-4 left-6 w-1 h-1 bg-primary rounded-full animate-sparkle-2 opacity-50" />
        <div className="absolute top-1/2 right-3 w-1 h-1 bg-white rounded-full animate-sparkle-3 opacity-40" />
      </div>
      
      {/* Extra sparkles during animation */}
      {isAnimating && (
        <>
          <div className="absolute top-2 right-2 w-2 h-2 bg-primary/70 rounded-full animate-sparkle-1" />
          <div className="absolute top-1/3 -right-2 w-1.5 h-1.5 bg-primary/50 rounded-full animate-sparkle-2" />
          <div className="absolute bottom-2 left-1/3 w-2 h-2 bg-primary/60 rounded-full animate-sparkle-3" />
        </>
      )}
    </div>
  )
}

function TypewriterText({ text, delay = 0, speed = 30 }: { text: string; delay?: number; speed?: number }) {
  const [displayText, setDisplayText] = useState("")
  const [showCursor, setShowCursor] = useState(true)
  const hasStarted = useRef(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    setDisplayText("")
    setShowCursor(true)
    hasStarted.current = false

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted.current) {
          hasStarted.current = true
          setTimeout(() => {
            let index = 0
            const timer = setInterval(() => {
              if (index < text.length) {
                setDisplayText(text.slice(0, index + 1))
                index++
              } else {
                clearInterval(timer)
                setTimeout(() => setShowCursor(false), 1000)
              }
            }, speed)
            return () => clearInterval(timer)
          }, delay)
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [text, delay, speed])

  return (
    <span ref={ref} className="font-mono">
      {displayText}
      <span 
        className={cn(
          "inline-block w-2 h-4 ml-0.5 bg-primary align-middle transition-opacity",
          showCursor ? "animate-pulse" : "opacity-0"
        )} 
      />
    </span>
  )
}

// Add payment method modal
function AddPaymentModal({ 
  open, 
  onClose, 
  existingTypes,
  onAdd,
  getText
}: { 
  open: boolean
  onClose: () => void
  existingTypes: PaymentMethodType[]
  onAdd: (method: PaymentMethod) => void
  getText: (key: string) => string
}) {
  const [step, setStep] = useState<"select" | PaymentMethodType>("select")
  const [cardNumber, setCardNumber] = useState("")
  const [selectedCountry, setSelectedCountry] = useState(countries[0])
  const [phoneNumber, setPhoneNumber] = useState("")
  const [bankName, setBankName] = useState("")
  const [cryptoAddress, setCryptoAddress] = useState("")
  const [selectedNetwork, setSelectedNetwork] = useState(cryptoNetworks[0])

  const hasCard = existingTypes.includes("card")
  const hasPhone = existingTypes.includes("phone")
  const hasCrypto = existingTypes.includes("crypto")

  const formatCardNumber = (value: string) => {
    const numbers = value.replace(/\D/g, "").slice(0, 16)
    return numbers.replace(/(\d{4})/g, "$1 ").trim()
  }

  const formatPhoneNumber = (value: string, country: typeof countries[0]) => {
    const numbers = value.replace(/\D/g, "").slice(0, country.length)
    return numbers
  }

  const handleSaveCard = () => {
    const numbers = cardNumber.replace(/\D/g, "")
    if (numbers.length === 16) {
      onAdd({
        id: Date.now().toString(),
        type: "card",
        value: `**** ${numbers.slice(-4)}`,
        details: numbers
      })
      onClose()
      resetForm()
    }
  }

  const handleSavePhone = () => {
    const numbers = phoneNumber.replace(/\D/g, "")
    if (numbers.length === selectedCountry.length && bankName.trim()) {
      onAdd({
        id: Date.now().toString(),
        type: "phone",
        value: `${selectedCountry.prefix} ${numbers}`,
        details: bankName
      })
      onClose()
      resetForm()
    }
  }

  const handleSaveCrypto = () => {
    if (cryptoAddress.trim().length > 10) {
      onAdd({
        id: Date.now().toString(),
        type: "crypto",
        value: `${cryptoAddress.slice(0, 8)}...${cryptoAddress.slice(-6)}`,
        details: cryptoAddress,
        network: selectedNetwork.name
      })
      onClose()
      resetForm()
    }
  }

  const resetForm = () => {
    setStep("select")
    setCardNumber("")
    setPhoneNumber("")
    setBankName("")
    setCryptoAddress("")
  }

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="sm:max-w-md bg-card border-border">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {step === "select" && (
              <>
                <Plus className="h-5 w-5 text-primary" />
                {getText("addMethod")}
              </>
            )}
            {step === "card" && (
              <>
                <CreditCard className="h-5 w-5 text-primary" />
                {getText("addCard")}
              </>
            )}
            {step === "phone" && (
              <>
                <Phone className="h-5 w-5 text-primary" />
                {getText("addPhone")}
              </>
            )}
            {step === "crypto" && (
              <>
                <Bitcoin className="h-5 w-5 text-primary" />
                {getText("addCrypto")}
              </>
            )}
          </DialogTitle>
        </DialogHeader>

        {step === "select" && (
          <div className="space-y-3 py-4">
            {!hasCard && (
              <button
                onClick={() => setStep("card")}
                className="w-full flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary/50 hover:bg-primary/5 transition-all group"
              >
                <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <CreditCard className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-medium">{getText("addCard")}</p>
                  <p className="text-sm text-muted-foreground">Visa, Mastercard, Мир</p>
                </div>
              </button>
            )}
            
            {!hasPhone && (
              <button
                onClick={() => setStep("phone")}
                className="w-full flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary/50 hover:bg-primary/5 transition-all group"
              >
                <div className="p-3 rounded-xl bg-green-500/10 group-hover:bg-green-500/20 transition-colors">
                  <Phone className="h-6 w-6 text-green-500" />
                </div>
                <div className="text-left">
                  <p className="font-medium">{getText("addPhone")}</p>
                  <p className="text-sm text-muted-foreground">СБП, Перевод по номеру</p>
                </div>
              </button>
            )}
            
            {!hasCrypto && (
              <button
                onClick={() => setStep("crypto")}
                className="w-full flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary/50 hover:bg-primary/5 transition-all group"
              >
                <div className="p-3 rounded-xl bg-accent/10 group-hover:bg-accent/20 transition-colors">
                  <Bitcoin className="h-6 w-6 text-accent" />
                </div>
                <div className="text-left">
                  <p className="font-medium">{getText("addCrypto")}</p>
                  <p className="text-sm text-muted-foreground">TON, USDT, BTC, Tether</p>
                </div>
              </button>
            )}
          </div>
        )}

        {step === "card" && (
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">{getText("cardNumber")}</label>
              <Input
                placeholder="0000 0000 0000 0000"
                value={cardNumber}
                onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                className="text-lg tracking-wider font-mono"
                maxLength={19}
              />
            </div>
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setStep("select")}
              >
                {getText("cancel")}
              </Button>
              <Button 
                className="flex-1 bg-primary hover:bg-primary/90"
                onClick={handleSaveCard}
                disabled={cardNumber.replace(/\D/g, "").length !== 16}
              >
                {getText("save")}
              </Button>
            </div>
          </div>
        )}

        {step === "phone" && (
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">{getText("selectCountry")}</label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="w-full justify-between">
                    <span>{selectedCountry.name} ({selectedCountry.prefix})</span>
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-full">
                  {countries.map((country) => (
                    <DropdownMenuItem 
                      key={country.code}
                      onClick={() => {
                        setSelectedCountry(country)
                        setPhoneNumber("")
                      }}
                    >
                      {country.name} ({country.prefix})
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">{getText("phoneNumber")}</label>
              <div className="flex gap-2">
                <div className="px-3 py-2 rounded-lg bg-muted text-sm font-medium min-w-[60px] text-center">
                  {selectedCountry.prefix}
                </div>
                <Input
                  placeholder={selectedCountry.format}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(formatPhoneNumber(e.target.value, selectedCountry))}
                  className="flex-1 font-mono"
                />
              </div>
            </div>
            
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">{getText("bankName")}</label>
              <Input
                placeholder="Сбербанк, Тинькофф, ВТБ..."
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
              />
            </div>
            
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setStep("select")}
              >
                {getText("cancel")}
              </Button>
              <Button 
                className="flex-1 bg-primary hover:bg-primary/90"
                onClick={handleSavePhone}
                disabled={phoneNumber.replace(/\D/g, "").length !== selectedCountry.length || !bankName.trim()}
              >
                {getText("save")}
              </Button>
            </div>
          </div>
        )}

        {step === "crypto" && (
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">{getText("selectNetwork")}</label>
              <div className="grid grid-cols-2 gap-2">
                {cryptoNetworks.map((network) => (
                  <button
                    key={network.id}
                    onClick={() => setSelectedNetwork(network)}
                    className={cn(
                      "flex items-center gap-2 p-3 rounded-xl border transition-all",
                      selectedNetwork.id === network.id 
                        ? "border-primary bg-primary/10" 
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <span className="text-xl">{network.icon}</span>
                    <span className="font-medium text-sm">{network.name}</span>
                    {selectedNetwork.id === network.id && (
                      <Check className="h-4 w-4 text-primary ml-auto" />
                    )}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">{getText("cryptoAddress")}</label>
              <Input
                placeholder="0x... / UQ... / bc1..."
                value={cryptoAddress}
                onChange={(e) => setCryptoAddress(e.target.value)}
                className="font-mono text-sm"
              />
            </div>
            
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setStep("select")}
              >
                {getText("cancel")}
              </Button>
              <Button 
                className="flex-1 bg-primary hover:bg-primary/90"
                onClick={handleSaveCrypto}
                disabled={cryptoAddress.trim().length < 10}
              >
                {getText("save")}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

export function WalletSection() {
  const { language } = useI18n()
  const { effectsEnabled } = useSettings()
  const [isVisible, setIsVisible] = useState(false)
  const [isAnimating, setIsAnimating] = useState(true)
  const [currency, setCurrency] = useState<Currency>("RUB")
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    { id: "1", type: "card", value: "**** 4521", details: "4276380012344521" }
  ])
  const [hoveredMethod, setHoveredMethod] = useState<string | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  // Mock data
  const balance = 15420
  const totalDeposits = 12
  const depositSum = 45000
  const withdrawSum = 29580

  const getText = (key: string) => {
    return walletTranslations[language]?.[key] || walletTranslations.en[key] || key
  }

  const formatAmount = (amount: number) => {
    const converted = amount * exchangeRates[currency]
    return `${currencySymbols[currency]}${converted.toLocaleString(undefined, { maximumFractionDigits: 2 })}`
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => setIsAnimating(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  const handleRemoveMethod = (id: string) => {
    setPaymentMethods(prev => prev.filter(m => m.id !== id))
  }

  const handleAddMethod = (method: PaymentMethod) => {
    setPaymentMethods(prev => [...prev, method])
  }

  const getMethodIcon = (type: PaymentMethodType) => {
    switch (type) {
      case "card": return CreditCard
      case "phone": return Phone
      case "crypto": return Bitcoin
    }
  }

  const profit = depositSum - withdrawSum
  const existingTypes = paymentMethods.map(m => m.type)
  const canAddMore = paymentMethods.length < 3

  return (
    <section ref={sectionRef} className="py-4 space-y-6">
      {/* Animated Card Header */}
      <div 
        className={cn(
          "relative overflow-hidden rounded-2xl border border-primary/20 bg-card/50 backdrop-blur-sm p-6 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}
      >
        {/* Corner brackets */}
        <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-primary/40" />
        <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-primary/40" />
        <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-primary/40" />
        <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-primary/40" />

        {/* Title */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <h2 className="text-sm font-mono uppercase tracking-widest text-primary">
            <TypewriterText text={`// ${getText("walletTitle")}`} delay={0} speed={40} />
          </h2>
        </div>

        {/* Animated Money Bag */}
        <AnimatedMoneyBag isAnimating={isAnimating} />

        {/* Balance Display */}
        <div className="text-center mb-6">
          <p className="text-sm text-muted-foreground mb-1">{getText("balance")}</p>
          <p className="text-4xl font-bold text-foreground">
            {formatAmount(balance)}
          </p>
        </div>

        {/* Currency Switcher */}
        <div className="flex justify-center gap-2 mb-6">
          {(["RUB", "USD", "CNY"] as Currency[]).map((curr) => (
            <Button
              key={curr}
              variant={currency === curr ? "default" : "outline"}
              size="sm"
              onClick={() => setCurrency(curr)}
              className={cn(
                "min-w-16 font-semibold transition-all duration-300",
                currency === curr 
                  ? "bg-primary text-primary-foreground shadow-lg" 
                  : "hover:border-primary/50",
                currency === curr && effectsEnabled && "glow-primary"
              )}
            >
              {currencySymbols[curr]} {curr}
            </Button>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <Button 
            size="lg"
            variant="outline"
            className={cn(
              "flex items-center justify-center gap-2 h-14 border-2 border-green-500/50 font-semibold rounded-xl transition-all duration-300 text-green-500 hover:bg-green-500/10 hover:text-green-400 hover:border-green-500",
              effectsEnabled && "hover:shadow-lg hover:shadow-green-500/20"
            )}
          >
            <ArrowDownToLine className="h-5 w-5" />
            <span>{getText("deposit")}</span>
          </Button>
          <Button 
            size="lg"
            variant="outline"
            className={cn(
              "flex items-center justify-center gap-2 h-14 border-2 border-red-500/50 font-semibold rounded-xl transition-all duration-300 text-red-500 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500",
              effectsEnabled && "hover:shadow-lg hover:shadow-red-500/20"
            )}
          >
            <ArrowUpFromLine className="h-5 w-5" />
            <span>{getText("withdraw")}</span>
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div 
        className={cn(
          "grid grid-cols-2 gap-3 transition-all duration-700 delay-100",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}
      >
        <div className="rounded-xl border border-border/50 bg-card/50 p-4 backdrop-blur-sm hover:border-primary/30 transition-all duration-300 hover:-translate-y-0.5">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-primary/10">
              <RefreshCw className="h-4 w-4 text-primary" />
            </div>
            <span className="text-xs text-muted-foreground">{getText("totalDeposits")}</span>
          </div>
          <p className="text-2xl font-bold">{totalDeposits}</p>
        </div>

        <div className="rounded-xl border border-border/50 bg-card/50 p-4 backdrop-blur-sm hover:border-green-500/30 transition-all duration-300 hover:-translate-y-0.5">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-green-500/10">
              <TrendingUp className="h-4 w-4 text-green-500" />
            </div>
            <span className="text-xs text-muted-foreground">{getText("depositSum")}</span>
          </div>
          <p className="text-2xl font-bold text-green-500">{formatAmount(depositSum)}</p>
        </div>

        <div className="rounded-xl border border-border/50 bg-card/50 p-4 backdrop-blur-sm hover:border-red-500/30 transition-all duration-300 hover:-translate-y-0.5">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-red-500/10">
              <TrendingDown className="h-4 w-4 text-red-500" />
            </div>
            <span className="text-xs text-muted-foreground">{getText("withdrawSum")}</span>
          </div>
          <p className="text-2xl font-bold text-red-500">{formatAmount(withdrawSum)}</p>
        </div>

        <div className="rounded-xl border border-border/50 bg-card/50 p-4 backdrop-blur-sm hover:border-primary/30 transition-all duration-300 hover:-translate-y-0.5">
          <div className="flex items-center gap-2 mb-2">
            <div className={cn("p-2 rounded-lg", profit >= 0 ? "bg-green-500/10" : "bg-red-500/10")}>
              {profit >= 0 ? (
                <Plus className="h-4 w-4 text-green-500" />
              ) : (
                <Minus className="h-4 w-4 text-red-500" />
              )}
            </div>
            <span className="text-xs text-muted-foreground">{getText("profit")}</span>
          </div>
          <p className={cn("text-2xl font-bold", profit >= 0 ? "text-green-500" : "text-red-500")}>
            {profit >= 0 ? "+" : ""}{formatAmount(profit)}
          </p>
        </div>
      </div>

      {/* Payment Methods */}
      <div 
        className={cn(
          "rounded-xl border border-border/50 bg-card/50 p-4 backdrop-blur-sm transition-all duration-700 delay-200",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold flex items-center gap-2">
            <Wallet className="h-5 w-5 text-primary" />
            {getText("paymentMethods")}
          </h3>
          {canAddMore ? (
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-primary hover:bg-primary/10"
              onClick={() => setModalOpen(true)}
            >
              <Plus className="h-4 w-4 mr-1" />
              {getText("addMethod")}
            </Button>
          ) : (
            <span className="text-xs text-muted-foreground">{getText("maxMethods")}</span>
          )}
        </div>

        <div className="space-y-2">
          {paymentMethods.map((method, index) => {
            const Icon = getMethodIcon(method.type)
            const isHovered = hoveredMethod === method.id
            
            return (
              <div 
                key={method.id}
                className={cn(
                  "relative flex items-center justify-between p-3 rounded-xl border border-border/30 bg-background/50 transition-all duration-300 cursor-pointer overflow-hidden",
                  isHovered ? "border-red-500/50 bg-red-500/5" : "hover:border-primary/30",
                  isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                )}
                style={{ transitionDelay: `${300 + index * 100}ms` }}
                onMouseEnter={() => setHoveredMethod(method.id)}
                onMouseLeave={() => setHoveredMethod(null)}
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "p-2 rounded-lg transition-colors",
                    method.type === "card" && "bg-primary/10",
                    method.type === "phone" && "bg-green-500/10",
                    method.type === "crypto" && "bg-accent/10"
                  )}>
                    <Icon className={cn(
                      "h-5 w-5",
                      method.type === "card" && "text-primary",
                      method.type === "phone" && "text-green-500",
                      method.type === "crypto" && "text-accent"
                    )} />
                  </div>
                  <div>
                    <span className="font-medium">{method.value}</span>
                    {method.details && method.type === "phone" && (
                      <p className="text-xs text-muted-foreground">{method.details}</p>
                    )}
                    {method.network && (
                      <p className="text-xs text-muted-foreground">{method.network}</p>
                    )}
                  </div>
                </div>
                
                {/* Unlink button on hover */}
                <div 
                  className={cn(
                    "flex items-center gap-2 transition-all duration-300",
                    isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
                  )}
                >
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-500 hover:text-red-600 hover:bg-red-500/10"
                    onClick={() => handleRemoveMethod(method.id)}
                  >
                    <Unlink className="h-4 w-4 mr-1" />
                    {getText("unlink")}
                  </Button>
                </div>
              </div>
            )
          })}
          
          {paymentMethods.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Wallet className="h-12 w-12 mx-auto mb-3 opacity-30" />
              <p className="text-sm">{getText("addMethod")}</p>
            </div>
          )}
        </div>
      </div>

      {/* Recent Transactions */}
      <div 
        className={cn(
          "rounded-xl border border-border/50 bg-card/50 p-4 backdrop-blur-sm transition-all duration-700 delay-300",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}
      >
        <h3 className="font-semibold flex items-center gap-2 mb-4">
          <History className="h-5 w-5 text-primary" />
          {getText("recentTransactions")}
        </h3>

        <div className="space-y-2">
          {mockTransactions.map((tx, index) => (
            <div 
              key={tx.id}
              className={cn(
                "flex items-center justify-between p-3 rounded-lg border border-border/30 bg-background/50 transition-all duration-300 hover:-translate-x-1",
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
              )}
              style={{ transitionDelay: `${400 + index * 80}ms` }}
            >
              <div className="flex items-center gap-3">
                <div className={cn(
                  "p-2 rounded-lg",
                  tx.type === "deposit" && "bg-green-500/10",
                  tx.type === "withdraw" && "bg-red-500/10",
                  tx.type === "win" && "bg-primary/10"
                )}>
                  {tx.type === "deposit" && <ArrowDownToLine className="h-4 w-4 text-green-500" />}
                  {tx.type === "withdraw" && <ArrowUpFromLine className="h-4 w-4 text-red-500" />}
                  {tx.type === "win" && <Coins className="h-4 w-4 text-primary" />}
                </div>
                <div>
                  <p className="font-medium text-sm">{tx.methodKey ? getText(tx.methodKey) + tx.methodSuffix : tx.methodSuffix}</p>
                  <p className="text-xs text-muted-foreground">{tx.date}</p>
                </div>
              </div>
              <span className={cn(
                "font-bold",
                tx.type === "deposit" && "text-green-500",
                tx.type === "withdraw" && "text-red-500",
                tx.type === "win" && "text-primary"
              )}>
                {tx.type === "withdraw" ? "-" : "+"}{formatAmount(tx.amount)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Status Footer */}
      <div 
        className={cn(
          "flex items-center justify-center gap-2 text-xs font-mono text-muted-foreground transition-all duration-700 delay-500",
          isVisible ? "opacity-100" : "opacity-0"
        )}
      >
        <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
        <TypewriterText text={getText("systemStatus")} delay={1500} speed={30} />
      </div>

      {/* Add Payment Method Modal */}
      <AddPaymentModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        existingTypes={existingTypes}
        onAdd={handleAddMethod}
        getText={getText}
      />
    </section>
  )
}
