"use client"

import React from "react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ProductConfig } from "@/lib/types"
import { Briefcase, Info, IndianRupee } from "lucide-react"

interface ConfigPanelProps {
  config: ProductConfig
  onUpdate: (config: ProductConfig) => void
  onGenerate: () => void
}

export function ConfigPanel({ config, onUpdate, onGenerate }: ConfigPanelProps) {
  const handleChange = (field: keyof ProductConfig, value: any) => {
    onUpdate({ ...config, [field]: value })
  }

  return (
    <div className="flex flex-col gap-6 p-6 bg-white rounded-xl border shadow-sm">
      <div className="flex items-center gap-2 pb-2 border-b">
        <Briefcase className="w-5 h-5 text-primary" />
        <h2 className="text-xl font-semibold text-primary">Parameters</h2>
      </div>

      <div className="grid gap-5">
        <div className="space-y-2">
          <Label className="text-sm font-semibold">Product Type</Label>
          <Select 
            value={config.productType} 
            onValueChange={(v) => handleChange("productType", v)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Autocallable Note">Autocallable Note</SelectItem>
              <SelectItem value="Accumulator">Accumulator</SelectItem>
              <SelectItem value="Fixed-Coupon Note (FCN)">Fixed-Coupon Note (FCN)</SelectItem>
              <SelectItem value="Dual Currency Investment">Dual Currency Investment</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-semibold">Underlying Asset</Label>
          <Select 
            value={config.underlyingAsset} 
            onValueChange={(v) => handleChange("underlyingAsset", v)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select asset" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Reliance Industries (RELIANCE)">Reliance Industries (RELIANCE)</SelectItem>
              <SelectItem value="HDFC Bank (HDFCBANK)">HDFC Bank (HDFCBANK)</SelectItem>
              <SelectItem value="Infosys (INFY)">Infosys (INFY)</SelectItem>
              <SelectItem value="Nifty 50 Index">Nifty 50 Index</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-semibold">Tenor</Label>
          <Select 
            value={config.tenor} 
            onValueChange={(v) => handleChange("tenor", v)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select tenor" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="6 months">6 months</SelectItem>
              <SelectItem value="1 year">1 year</SelectItem>
              <SelectItem value="2 years">2 years</SelectItem>
              <SelectItem value="3 years">3 years</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-sm font-semibold">Barrier/KI (%)</Label>
            <div className="relative">
              <Input 
                type="number" 
                value={config.barrierKI} 
                onChange={(e) => handleChange("barrierKI", Number(e.target.value))}
                className="pr-8"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">%</span>
            </div>
          </div>
          <div className="space-y-2">
            <Label className="text-sm font-semibold">Coupon Rate (%)</Label>
            <div className="relative">
              <Input 
                type="number" 
                value={config.couponRate} 
                onChange={(e) => handleChange("couponRate", Number(e.target.value))}
                className="pr-8"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">%</span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-semibold">Notional Amount (INR)</Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">₹</span>
            <Input 
              type="number" 
              value={config.notionalAmount} 
              onChange={(e) => handleChange("notionalAmount", Number(e.target.value))}
              className="pl-7"
            />
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4">
        <Button 
          onClick={onGenerate}
          className="w-full h-12 text-lg font-bold bg-primary hover:bg-primary/90 shadow-md group relative overflow-hidden"
          suppressHydrationWarning
        >
          <span className="relative z-10">Generate Payoff</span>
          <div className="absolute inset-0 bg-accent/20 translate-y-12 group-hover:translate-y-0 transition-transform duration-300" />
        </Button>
      </div>

      <div className="bg-blue-50 p-4 rounded-lg flex gap-3 items-start border border-blue-100">
        <Info className="w-5 h-5 text-blue-600 mt-0.5" />
        <p className="text-xs text-blue-700 leading-relaxed">
          The generated payoff diagram is a simulation based on current Indian market parameters and historical volatility. Final terms may vary at issuance.
        </p>
      </div>
    </div>
  )
}
