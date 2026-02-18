"use client"

import React, { useState, useEffect } from "react"
import { ConfigPanel } from "@/components/configurator/ConfigPanel"
import { PreviewPanel } from "@/components/configurator/PreviewPanel"
import { RecentConfigs } from "@/components/configurator/RecentConfigs"
import { ProductConfig } from "@/lib/types"
import { Layers } from "lucide-react"

const DEFAULT_CONFIG: ProductConfig = {
  id: "initial",
  timestamp: Date.now(),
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

  useEffect(() => {
    // Simulated hydration logic to prevent mismatches
    const stored = localStorage.getItem("structpro_history")
    if (stored) {
      try {
        setHistory(JSON.parse(stored))
      } catch (e) {
        console.error("Failed to parse history", e)
      }
    }
  }, [])

  const handleGenerate = () => {
    const newConfig = { 
      ...currentConfig, 
      id: crypto.randomUUID(), 
      timestamp: Date.now() 
    }
    const updatedHistory = [newConfig, ...history.slice(0, 9)]
    setHistory(updatedHistory)
    localStorage.setItem("structpro_history", JSON.stringify(updatedHistory))
    // Could also show a success toast here
  }

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-accent/30 selection:text-primary">
      {/* Header */}
      <header className="bg-primary text-primary-foreground border-b border-primary/20 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-white p-1 rounded">
              <Layers className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-2xl font-black tracking-tight">StructPro</h1>
          </div>
          <p className="hidden md:block text-primary-foreground/70 font-medium">
            Configure structured products without code
          </p>
          <div className="flex items-center gap-4">
            <div className="h-8 w-8 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center font-bold text-xs">
              JD
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Configurator */}
          <section className="lg:col-span-4 sticky top-24">
            <ConfigPanel 
              config={currentConfig} 
              onUpdate={setCurrentConfig} 
              onGenerate={handleGenerate}
            />
          </section>

          {/* Right Column: Preview */}
          <section className="lg:col-span-8">
            <PreviewPanel config={currentConfig} />
          </section>
        </div>

        {/* Bottom Section: Recent Configurations */}
        <section className="mt-12">
          <RecentConfigs 
            configs={history} 
            onSelect={(config) => setCurrentConfig(config)} 
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t bg-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Layers className="w-5 h-5 text-muted-foreground" />
            <span className="font-bold text-muted-foreground">StructPro</span>
          </div>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            A professional suite for investment professionals to structure, price, and visualize complex financial instruments with ease.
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
