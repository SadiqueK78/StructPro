"use client"

import React, { useState, useEffect, useMemo } from "react"
import { ConfigPanel } from "@/components/configurator/ConfigPanel"
import { PreviewPanel } from "@/components/configurator/PreviewPanel"
import { RecentConfigs } from "@/components/configurator/RecentConfigs"
import { UCPBuilder } from "@/components/ucp/UCPBuilder"
import { ProductConfig, CalculationResult } from "@/lib/types"
import { Layers, Zap, PenTool } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Use a fixed timestamp for the initial server render to avoid hydration mismatch
const DEFAULT_CONFIG: ProductConfig = {
  id: "initial",
  timestamp: 1714521600000, 
  productType: "Autocallable Note",
  underlyingAsset: "Apple (AAPL)",
  tenor: "1 year",
  barrierKI: 80,
  couponRate: 8.5,
  notionalAmount: 1000000,
}

export default function Home() {
  const [currentConfig, setCurrentConfig] = useState<ProductConfig>(DEFAULT_CONFIG)
  const [history, setHistory] = useState<ProductConfig[]>([])
  const [isCalculating, setIsCalculating] = useState(false)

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

  const calculationResult = useMemo<CalculationResult>(() => {
    const { productType, couponRate, barrierKI, notionalAmount, tenor } = currentConfig
    const tenorMultiplier = tenor === "6 months" ? 0.5 : tenor === "1 year" ? 1 : tenor === "2 years" ? 2 : 3
    
    let scenarios = []
    let estimatedPayout = notionalAmount
    let totalReturn = couponRate * tenorMultiplier

    if (productType === "Autocallable Note") {
      scenarios = [
        { name: "Bullish (Auto-call)", payout: notionalAmount * (1 + (couponRate * 3) / 100), return: couponRate * 3, status: 'favorable' as const },
        { name: "Neutral (Par)", payout: notionalAmount, return: 0, status: 'neutral' as const },
        { name: "Bearish (Knock-in)", payout: notionalAmount * (barrierKI / 100), return: -(100 - barrierKI), status: 'unfavorable' as const }
      ]
      estimatedPayout = scenarios[0].payout
    } else if (productType === "Accumulator") {
      const discount = 10
      scenarios = [
        { name: "Price > Strike", payout: notionalAmount * 1.1, return: 10, status: 'favorable' as const },
        { name: "Price < Strike", payout: notionalAmount, return: 0, status: 'neutral' as const },
        { name: "Knock-out", payout: notionalAmount * (1 + discount / 100), return: discount, status: 'favorable' as const }
      ]
      estimatedPayout = notionalAmount * (1 + discount / 100)
    } else if (productType === "Fixed-Coupon Note (FCN)") {
      const fixedReturn = (couponRate / 12) * (tenorMultiplier * 12)
      scenarios = [
        { name: "Above Barrier", payout: notionalAmount * (1 + fixedReturn / 100), return: fixedReturn, status: 'favorable' as const },
        { name: "Below Barrier", payout: notionalAmount * (barrierKI / 100), return: -(100 - barrierKI) + fixedReturn, status: 'unfavorable' as const }
      ]
      estimatedPayout = scenarios[0].payout
    } else {
      scenarios = [
        { name: "High Case", payout: notionalAmount * 1.15, return: 15, status: 'favorable' as const },
        { name: "Low Case", payout: notionalAmount * 0.85, return: -15, status: 'unfavorable' as const }
      ]
      estimatedPayout = notionalAmount * 1.05
    }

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

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-accent/30 selection:text-primary" suppressHydrationWarning>
      <header className="bg-primary text-primary-foreground border-b border-primary/20 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-white p-1 rounded">
              <Layers className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-2xl font-black tracking-tight">StructPro</h1>
          </div>
          <p className="hidden md:block text-primary-foreground/70 font-medium text-sm">
            FinIQ Orchestrator Simulator
          </p>
          <div className="flex items-center gap-4">
            <div className="h-8 w-8 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center font-bold text-xs">
              JD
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
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Demonstrating FinIQ's professional suite for investment banks to structure and orchestrate complex financial instruments.
          </p>
          <div className="mt-6 flex justify-center gap-6 text-xs font-semibold text-muted-foreground/60 uppercase tracking-widest">
            <span>© 2024 StructPro Solutions</span>
            <span className="cursor-pointer hover:text-primary transition-colors">Compliance</span>
            <span className="cursor-pointer hover:text-primary transition-colors">Privacy</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
