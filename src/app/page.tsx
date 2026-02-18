
"use client"

import React, { useState, useEffect, useMemo, useRef } from "react"
import { ConfigPanel } from "@/components/configurator/ConfigPanel"
import { PreviewPanel } from "@/components/configurator/PreviewPanel"
import { RecentConfigs } from "@/components/configurator/RecentConfigs"
import { UCPBuilder } from "@/components/ucp/UCPBuilder"
import { ProductConfig, CalculationResult } from "@/lib/types"
import { Layers, Zap, PenTool, TrendingUp, ShieldCheck, ArrowRight, IndianRupee, BarChart3 } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

const DEFAULT_CONFIG: ProductConfig = {
  id: "initial",
  timestamp: 1714521600000, 
  productType: "Autocallable Note",
  underlyingAsset: "Reliance Industries (RELIANCE)",
  tenor: "1 year",
  barrierKI: 80,
  couponRate: 8.5,
  notionalAmount: 10000000, 
}

export default function Home() {
  const [showApp, setShowApp] = useState(false)
  const [currentConfig, setCurrentConfig] = useState<ProductConfig>(DEFAULT_CONFIG)
  const [history, setHistory] = useState<ProductConfig[]>([])
  const [isCalculating, setIsCalculating] = useState(false)

  // Refs for navigation
  const solutionsRef = useRef<HTMLElement>(null)
  const indiaMarketRef = useRef<HTMLElement>(null)
  const ucpLogicRef = useRef<HTMLElement>(null)

  const heroImage = PlaceHolderImages.find(img => img.id === "hero-fintech")
  const indiaImage = PlaceHolderImages.find(img => img.id === "india-finance")
  const analyticsImage = PlaceHolderImages.find(img => img.id === "analytics-view")

  useEffect(() => {
    const stored = localStorage.getItem("structpro_history")
    if (stored) {
      try {
        setHistory(JSON.parse(stored))
      } catch (e) {
        console.error("Failed to parse history", e)
      }
    }
  }, [])

  const scrollToSection = (ref: React.RefObject<HTMLElement | null>) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const calculationResult = useMemo<CalculationResult>(() => {
    const { productType, couponRate, barrierKI, notionalAmount, tenor } = currentConfig
    const tenorMultiplier = tenor === "6 months" ? 0.5 : tenor === "1 year" ? 1 : tenor === "2 years" ? 2 : 3
    
    let scenarios = []
    let totalReturn = couponRate * tenorMultiplier

    if (productType === "Autocallable Note") {
      scenarios = [
        { name: "Bullish (Auto-call)", payout: notionalAmount * (1 + (couponRate * 3) / 100), return: couponRate * 3, status: 'favorable' as const },
        { name: "Neutral (Par)", payout: notionalAmount, return: 0, status: 'neutral' as const },
        { name: "Bearish (Knock-in)", payout: notionalAmount * (barrierKI / 100), return: -(100 - barrierKI), status: 'unfavorable' as const }
      ]
    } else if (productType === "Accumulator") {
      const discount = 10
      scenarios = [
        { name: "Price > Strike", payout: notionalAmount * 1.1, return: 10, status: 'favorable' as const },
        { name: "Price < Strike", payout: notionalAmount, return: 0, status: 'neutral' as const },
        { name: "Knock-out", payout: notionalAmount * (1 + discount / 100), return: discount, status: 'favorable' as const }
      ]
    } else if (productType === "Fixed-Coupon Note (FCN)") {
      const fixedReturn = (couponRate / 12) * (tenorMultiplier * 12)
      scenarios = [
        { name: "Above Barrier", payout: notionalAmount * (1 + fixedReturn / 100), return: fixedReturn, status: 'favorable' as const },
        { name: "Below Barrier", payout: notionalAmount * (barrierKI / 100), return: -(100 - barrierKI) + fixedReturn, status: 'unfavorable' as const }
      ]
    } else {
      scenarios = [
        { name: "High Case", payout: notionalAmount * 1.15, return: 15, status: 'favorable' as const },
        { name: "Low Case", payout: notionalAmount * 0.85, return: -15, status: 'unfavorable' as const }
      ]
    }

    const estimatedPayout = scenarios[0]?.payout || notionalAmount

    return {
      estimatedPayout,
      totalReturn,
      scenarios,
      riskIndicators: {
        capitalProtection: productType === "Fixed-Coupon Note (FCN)" ? "Partial" : "Conditional",
        participationRate: "100%",
        barrierLevel: `${barrierKI}%`
      }
    }
  }, [currentConfig])

  const handleGenerate = () => {
    setIsCalculating(true)
    setTimeout(() => {
      const newConfig = { 
        ...currentConfig, 
        id: crypto.randomUUID(), 
        timestamp: Date.now() 
      }
      const updatedHistory = [newConfig, ...history.slice(0, 9)]
      setHistory(updatedHistory)
      localStorage.setItem("structpro_history", JSON.stringify(updatedHistory))
      setIsCalculating(false)
    }, 600)
  }

  if (!showApp) {
    return (
      <div className="min-h-screen bg-white" suppressHydrationWarning>
        {/* Navigation */}
        <nav className="container mx-auto px-6 py-6 flex justify-between items-center sticky top-0 bg-white/80 backdrop-blur-md z-50 border-b">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <Layers className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-primary">StructPro</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-bold text-muted-foreground uppercase tracking-wider">
            <button onClick={() => scrollToSection(solutionsRef)} className="cursor-pointer hover:text-primary transition-colors bg-transparent border-none p-0 outline-none">Solutions</button>
            <button onClick={() => scrollToSection(indiaMarketRef)} className="cursor-pointer hover:text-primary transition-colors bg-transparent border-none p-0 outline-none">Indian Market</button>
            <button onClick={() => scrollToSection(ucpLogicRef)} className="cursor-pointer hover:text-primary transition-colors bg-transparent border-none p-0 outline-none">UCP Logic</button>
            <Button onClick={() => setShowApp(true)} className="bg-primary hover:bg-primary/90 rounded-full px-6">
              Launch App
            </Button>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="container mx-auto px-6 py-20 lg:py-32 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest">
              <IndianRupee className="w-3 h-3" /> Localizing for Indian Wealth Managers
            </div>
            <h1 className="text-6xl lg:text-7xl font-black text-primary leading-[1.05] tracking-tight">
              Orchestrate the <span className="text-accent underline decoration-blue-200">Future</span> of Structured Wealth.
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
              StructPro provides high-net-worth investors and wealth managers in India with institutional-grade tools to model, simulate, and generate structured notes with zero-code orchestration.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={() => setShowApp(true)} size="lg" className="h-16 px-10 text-lg font-bold rounded-xl gap-2 bg-primary">
                Enter Configurator <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
          <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-muted/20 bg-muted">
            {heroImage ? (
              <Image 
                src={heroImage.imageUrl} 
                alt={heroImage.description} 
                fill 
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
                priority
              />
            ) : (
              <div className="w-full h-full bg-zinc-200 animate-pulse" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur p-6 rounded-2xl shadow-lg border border-white/50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-1">Live Simulation</p>
                  <p className="font-bold text-zinc-900">Reliance Autocallable - ₹10Cr Notional</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-green-600">+12.5% P.A.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section ref={solutionsRef} className="bg-zinc-50 py-24 border-y scroll-mt-24">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-4xl font-black text-primary mb-4">Precision-Engineered for the Indian Market</h2>
              <p className="text-muted-foreground">Tailored for HNIs and Family Offices looking for yield enhancement on Indian blue-chip equities.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: <TrendingUp className="w-8 h-8" />, title: "Real-time Yield Modeling", desc: "Instantly simulate payoffs for Autocallables, FCNs, and Accumulators based on Nifty 50 volatility." },
                { icon: <ShieldCheck className="w-8 h-8" />, title: "Automated Compliance", desc: "Generate SEBI-compliant Key Fact Sheets (KFS) in seconds, ensuring complete transparency for your clients." },
                { icon: <Zap className="w-8 h-8" />, title: "Low-Code Builder", desc: "Assemble complex financial instruments using a visual toolkit. No development cycles required." }
              ].map((feature, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl border shadow-sm hover:shadow-xl transition-all hover:-translate-y-1">
                  <div className="bg-primary/5 w-16 h-16 rounded-xl flex items-center justify-center text-primary mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Indian Market Section */}
        <section ref={indiaMarketRef} className="container mx-auto px-6 py-24 scroll-mt-24">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-xl bg-muted">
               {indiaImage ? (
                 <Image 
                   src={indiaImage.imageUrl} 
                   alt={indiaImage.description} 
                   fill 
                   className="object-cover"
                   data-ai-hint={indiaImage.imageHint}
                 />
               ) : (
                 <div className="w-full h-full bg-zinc-200 animate-pulse" />
               )}
               <div className="absolute inset-0 bg-blue-900/10" />
            </div>
            <div className="space-y-6">
              <h2 className="text-5xl font-black text-primary leading-tight">Institutional Power, <br/>Personalized Access.</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                StructPro bridges the gap between retail banking and institutional treasury. Our platform allows Indian advisors to design bespoke products for their clients, moving beyond standard mutual funds and FDs.
              </p>
              <ul className="space-y-4">
                {[
                  "Support for INR Denominated Assets",
                  "Conditional Capital Protection Logic",
                  "Automated Observation & Redemption Alerts",
                  "High-Fidelity PDF Exporting"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-bold text-primary">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Analytics Section */}
        <section className="bg-zinc-50 py-24 border-y">
          <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1 space-y-6">
              <h2 className="text-5xl font-black text-primary">Deep Analytics. <br/>Better Decisions.</h2>
              <p className="text-lg text-muted-foreground">
                Our platform integrates real-time Nifty 50 data and historical volatility to provide highly accurate simulations for your structured product portfolio.
              </p>
              <div className="flex items-center gap-4 bg-white p-4 rounded-xl border">
                <BarChart3 className="w-10 h-10 text-primary" />
                <div>
                  <p className="font-bold">Institutional Portfolio Review</p>
                  <p className="text-xs text-muted-foreground">Visualizing ₹100Cr+ managed assets</p>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl bg-muted">
              {analyticsImage ? (
                <Image 
                  src={analyticsImage.imageUrl} 
                  alt={analyticsImage.description} 
                  fill 
                  className="object-cover"
                  data-ai-hint={analyticsImage.imageHint}
                />
              ) : (
                <div className="w-full h-full bg-zinc-200 animate-pulse" />
              )}
            </div>
          </div>
        </section>

        {/* UCP Logic Section */}
        <section ref={ucpLogicRef} className="bg-primary text-white py-24 scroll-mt-24">
           <div className="container mx-auto px-6 text-center">
             <h2 className="text-5xl font-black mb-8">Visual Logic Orchestration</h2>
             <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-12">
               Move from paper terms to digital execution in minutes. Our builder interface allows for precise configuration of knock-in barriers, autocall levels, and coupon triggers.
             </p>
             <Button onClick={() => setShowApp(true)} size="lg" variant="secondary" className="h-16 px-10 text-lg font-bold rounded-xl">
               Try the Builder
             </Button>
           </div>
        </section>

        <footer className="bg-zinc-950 text-white py-20">
          <div className="container mx-auto px-6 text-center">
            <div className="flex items-center justify-center gap-2 mb-8">
              <Layers className="w-8 h-8" />
              <span className="text-3xl font-black tracking-tighter">StructPro</span>
            </div>
            <div className="flex justify-center gap-12 text-sm font-bold uppercase tracking-widest text-zinc-500">
              <span className="hover:text-white cursor-pointer">Security</span>
              <span className="hover:text-white cursor-pointer">Legal</span>
              <span className="hover:text-white cursor-pointer">Contact</span>
            </div>
            <div className="mt-16 text-xs text-zinc-700">
              © 2026 StructPro Solutions India Pvt. Ltd. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-accent/30 selection:text-primary" suppressHydrationWarning>
      <header className="bg-primary text-primary-foreground border-b border-primary/20 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setShowApp(false)}>
            <div className="bg-white p-1 rounded">
              <Layers className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-2xl font-black tracking-tight">StructPro</h1>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => setShowApp(false)} className="text-white hover:bg-white/10 hidden sm:flex">
              Back to Website
            </Button>
            <div className="h-8 w-8 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center font-bold text-xs">
              AD
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="configurator" className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList className="grid w-full max-w-md grid-cols-2 h-12 p-1 bg-muted/50 rounded-xl">
              <TabsTrigger value="configurator" className="rounded-lg gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
                <PenTool className="w-4 h-4" />
                Simple Configurator
              </TabsTrigger>
              <TabsTrigger value="builder" className="rounded-lg gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
                <Zap className="w-4 h-4 text-yellow-500" />
                UCP Builder
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="configurator">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative">
              <section className="lg:col-span-4 lg:sticky lg:top-24 z-10">
                <ConfigPanel 
                  config={currentConfig} 
                  onUpdate={setCurrentConfig} 
                  onGenerate={handleGenerate}
                />
              </section>

              <section className="lg:col-span-8 relative">
                <PreviewPanel 
                  config={currentConfig} 
                  result={calculationResult}
                  isLoading={isCalculating}
                />
              </section>
            </div>

            <section className="mt-12">
              <RecentConfigs 
                configs={history} 
                onSelect={(config) => setCurrentConfig(config)} 
              />
            </section>
          </TabsContent>

          <TabsContent value="builder">
            <UCPBuilder />
          </TabsContent>
        </Tabs>
      </main>

      <footer className="mt-20 border-t bg-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Layers className="w-5 h-5 text-muted-foreground" />
            <span className="font-bold text-muted-foreground">StructPro</span>
          </div>
          <div className="mt-6 flex justify-center gap-6 text-xs font-semibold text-muted-foreground/60 uppercase tracking-widest">
            <span>© 2026 StructPro Solutions</span>
            <span className="cursor-pointer hover:text-primary transition-colors">Compliance</span>
            <span className="cursor-pointer hover:text-primary transition-colors">Privacy</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
