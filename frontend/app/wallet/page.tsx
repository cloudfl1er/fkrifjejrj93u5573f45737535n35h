import { Header } from "@/components/header"
import { FooterNav } from "@/components/footer-nav"
import { WalletSection } from "@/components/wallet-section"

export default function WalletPage() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      
      <main className="container mx-auto px-4 pb-24 pt-6">
        <WalletSection />
      </main>

      <FooterNav />
    </div>
  )
}
