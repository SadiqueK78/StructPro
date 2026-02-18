
"use client"

import React, { useState, useEffect } from "react"
import Image from "next/image"
import { ProductConfig, CalculationResult } from "@/lib/types"
import { PayoffChart } from "./PayoffChart"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { TrendingUp, FileText, BarChart3, AlertCircle, ShieldCheck, Activity, Target, FileDown, Eye } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell } from "recharts"
import { cn } from "@/lib/utils"
import { KFSPreview } from "./KFSPreview"

interface PreviewPanelProps {
  config: ProductConfig
  result: CalculationResult
  isLoading?: boolean
}

export function PreviewPanel({ config, result, isLoading }: PreviewPanelProps) {
  const [isKFSOpen, setIsKFSOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const factSheetImage = PlaceHolderImages.find(img => img.id === "fact-sheet-preview")

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const inrFormatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  })

  const formatAxisCurrency = (value: number) => {
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`
    if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`
    return `₹${value}`
  }

  return (
    <div className={cn("flex flex-col gap-6 transition-opacity duration-300", isLoading && "opacity-50 pointer-events-none")}>
      <Card className="border-none shadow-sm overflow-hidden">
        <CardHeader className="bg-primary text-primary-foreground py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              <CardTitle className="text-lg">Product Analysis & Payoff</CardTitle>
            </div>
            <div className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              Simulation
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
            <div>
              <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Current Instrument</p>
              <h3 className="text-2xl font-black text-primary">{config.productType}</h3>
              <p className="text-sm font-medium text-muted-foreground">{config.underlyingAsset} • {config.tenor}</p>
            </div>
            <div className="text-left md:text-right bg-muted/50 p-3 rounded-lg border border-border">
              <p className="text-xs text-muted-foreground font-bold uppercase">Estimated Payout</p>
              <p className="text-2xl font-black text-primary">
                {inrFormatter.format(result.estimatedPayout)}
              </p>
              <p className={cn(
                "text-xs font-bold",
                result.totalReturn >= 0 ? "text-green-600" : "text-red-600"
              )}>
                Yield: {result.totalReturn.toFixed(2)}% (Simulation)
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <p className="text-sm font-bold text-muted-foreground flex items-center gap-2">
                <Activity className="w-4 h-4" />
                Performance Scenarios
              </p>
              <div className="h-[280px] w-full">
                {isMounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart 
                      data={result.scenarios} 
                      margin={{ top: 10, right: 10, left: 40, bottom: 20 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                      <XAxis 
                        dataKey="name" 
                        tick={{ fontSize: 10, fontWeight: 'bold' }}
                        padding={{ left: 10, right: 10 }}
                      />
                      <YAxis 
                        tick={{ fontSize: 10 }} 
                        tickFormatter={formatAxisCurrency}
                        width={45}
                      />
                      <RechartsTooltip 
                        cursor={{ fill: 'transparent' }}
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        formatter={(value: number) => [inrFormatter.format(value), 'Payout']}
                      />
                      <Bar dataKey="payout" radius={[4, 4, 0, 0]}>
                        {result.scenarios.map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={entry.status === 'favorable' ? '#16a34a' : entry.status === 'unfavorable' ? '#dc2626' : '#64748b'} 
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="w-full h-full bg-muted animate-pulse rounded-lg" />
                )}
              </div>
            </div>
            <div className="space-y-4">
              <p className="text-sm font-bold text-muted-foreground flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Underlying Curve
              </p>
              <PayoffChart config={config} />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="border shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-primary" />
              <CardTitle className="text-sm font-semibold">Risk Indicators</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-1 border-b border-dashed">
                <span className="text-xs text-muted-foreground font-medium">Cap. Protection</span>
                <span className="text-xs font-bold text-primary">{result.riskIndicators.capitalProtection}</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-dashed">
                <span className="text-xs text-muted-foreground font-medium">Participation</span>
                <span className="text-xs font-bold text-primary">{result.riskIndicators.participationRate}</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-dashed">
                <span className="text-xs text-muted-foreground font-medium">Barrier Level</span>
                <span className="text-xs font-bold text-red-600">{result.riskIndicators.barrierLevel}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-primary" />
              <CardTitle className="text-sm font-semibold">Key Metrics</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell className="text-[10px] font-medium text-muted-foreground py-2 px-1">Barrier KI</TableCell>
                  <TableCell className="text-right text-[10px] py-2 px-1 font-bold text-red-600">{config.barrierKI}%</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="text-[10px] font-medium text-muted-foreground py-2 px-1">Coupon Rate</TableCell>
                  <TableCell className="text-right text-[10px] py-2 px-1 font-bold text-green-600">{config.couponRate}% p.a.</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="text-[10px] font-medium text-muted-foreground py-2 px-1">Notional</TableCell>
                  <TableCell className="text-right text-[10px] py-2 px-1 font-bold">{inrFormatter.format(config.notionalAmount)}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="border shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary" />
              <CardTitle className="text-sm font-semibold">Draft Fact Sheet</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center pt-2">
            <div className="relative w-full aspect-[4/3] rounded border overflow-hidden bg-muted group cursor-pointer" onClick={() => setIsKFSOpen(true)}>
              {factSheetImage && (
                <Image 
                  src={factSheetImage.imageUrl} 
                  alt={factSheetImage.description}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                  data-ai-hint={factSheetImage.imageHint}
                />
              )}
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                 <div className="bg-white/90 px-3 py-2 rounded shadow-lg text-[10px] font-black text-primary flex items-center gap-2 uppercase tracking-tighter">
                   <Eye className="w-3 h-3" /> Preview Document
                 </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Button 
          variant="outline" 
          className="flex-1 h-12 text-sm font-bold border-primary text-primary hover:bg-primary/5 gap-2"
          onClick={() => setIsKFSOpen(true)}
        >
          <FileText className="w-4 h-4" />
          Generate Key Fact Sheet PDF
        </Button>
        <Button 
          className="flex-1 h-12 text-sm font-bold gap-2"
        >
          <FileDown className="w-4 h-4" />
          Export Model Data (CSV)
        </Button>
      </div>

      <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg flex gap-3 items-start">
        <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
        <div>
          <p className="text-xs font-bold text-amber-800 uppercase tracking-wide">Risk Disclosure</p>
          <p className="text-[10px] text-amber-700 leading-relaxed mt-1">
            Structured products involve significant risks. Investors may lose some or all of their principal investment if the underlying asset price breaches the barrier level. These products are intended for Indian professional investors with appropriate risk tolerance as per SEBI guidelines.
          </p>
        </div>
      </div>

      <KFSPreview 
        config={config} 
        isOpen={isKFSOpen} 
        onClose={() => setIsKFSOpen(false)} 
      />
    </div>
  )
}
