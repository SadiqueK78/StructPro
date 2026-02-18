"use client"

import React, { useState, useEffect } from "react"
import { ProductConfig } from "@/lib/types"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableRow, TableHeader, TableHead } from "@/components/ui/table"
import { Layers, Download, Printer, ShieldAlert, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface KFSPreviewProps {
  config: ProductConfig
  isOpen: boolean
  onClose: () => void
}

export function KFSPreview({ config, isOpen, onClose }: KFSPreviewProps) {
  const [today, setToday] = useState<Date | null>(null)

  useEffect(() => {
    if (isOpen) {
      setToday(new Date())
    }
  }, [isOpen])
  
  const getMaturityDate = (tenor: string) => {
    if (!today) return "..."
    const date = new Date(today)
    if (tenor === "6 months") date.setMonth(date.getMonth() + 6)
    else if (tenor === "1 year") date.setFullYear(date.getFullYear() + 1)
    else if (tenor === "2 years") date.setFullYear(date.getFullYear() + 2)
    else if (tenor === "3 years") date.setFullYear(date.getFullYear() + 3)
    return date.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })
  }

  const getObservationFrequency = () => {
    if (config.productType === "Autocallable Note") return "Quarterly"
    if (config.productType === "Fixed-Coupon Note (FCN)") return "Monthly"
    if (config.productType === "Accumulator") return "Daily"
    return "Monthly"
  }

  const handlePrint = () => {
    window.print()
  }

  const inrFormatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  })

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0 border-none bg-zinc-100">
        <DialogHeader className="sr-only">
          <DialogTitle>Key Fact Sheet Preview - {config.underlyingAsset}</DialogTitle>
        </DialogHeader>
        
        <div className="bg-white m-8 p-12 shadow-2xl min-h-[1000px] flex flex-col font-serif print:m-0 print:shadow-none print:p-8" id="kfs-document">
          {/* Header */}
          <div className="flex justify-between items-start border-b-4 border-primary pb-6 mb-8">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-2 rounded">
                <Layers className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-black tracking-tighter text-primary leading-none">StructPro</h1>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1">Indian Investment Solutions</p>
              </div>
            </div>
            <div className="text-right">
              <h2 className="text-2xl font-black text-zinc-800 uppercase tracking-tight">Key Facts Sheet</h2>
              <p className="text-sm text-zinc-500 font-medium italic">Confidential Draft for HNI Investors (India)</p>
            </div>
          </div>

          {/* Product Overview Section */}
          <div className="mb-8">
            <div className="bg-zinc-800 text-white px-4 py-2 mb-4 font-bold uppercase tracking-wide text-sm">
              1. Product Overview
            </div>
            <div className="grid grid-cols-2 gap-8 px-2">
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] uppercase font-bold text-zinc-400 block mb-1">Product Name</label>
                  <p className="text-lg font-bold text-zinc-900 border-b pb-1">
                    {config.tenor} {config.underlyingAsset} {config.productType}
                  </p>
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-zinc-400 block mb-1">Issuer</label>
                  <p className="text-base font-semibold text-zinc-800 border-b pb-1">Indian Investment Bank Ltd. (CRISIL: AAA)</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] uppercase font-bold text-zinc-400 block mb-1">Underlying Asset</label>
                  <p className="text-base font-bold text-zinc-900 border-b pb-1">{config.underlyingAsset}</p>
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-zinc-400 block mb-1">Notional Amount</label>
                  <p className="text-base font-bold text-zinc-900 border-b pb-1">{inrFormatter.format(config.notionalAmount)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Key Dates Section */}
          <div className="mb-8">
            <div className="bg-zinc-800 text-white px-4 py-2 mb-4 font-bold uppercase tracking-wide text-sm">
              2. Key Dates & Frequency
            </div>
            <Table>
              <TableHeader>
                <TableRow className="border-b-2 border-zinc-200">
                  <TableHead className="font-bold text-zinc-800">Milestone</TableHead>
                  <TableHead className="font-bold text-zinc-800">Date/Frequency</TableHead>
                  <TableHead className="font-bold text-zinc-800">Description</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-bold">Pricing Date</TableCell>
                  <TableCell>{today ? today.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }) : "..."}</TableCell>
                  <TableCell className="text-xs italic text-zinc-500">Initial strike price observation</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-bold">Maturity Date</TableCell>
                  <TableCell>{getMaturityDate(config.tenor)}</TableCell>
                  <TableCell className="text-xs italic text-zinc-500">Final valuation and redemption</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-bold">Observation Frequency</TableCell>
                  <TableCell>{getObservationFrequency()}</TableCell>
                  <TableCell className="text-xs italic text-zinc-500">Interval for knock-in/autocall checks</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>

          {/* Key Features Section */}
          <div className="mb-8">
            <div className="bg-zinc-800 text-white px-4 py-2 mb-4 font-bold uppercase tracking-wide text-sm">
              3. Key Features & Payoff Mechanism
            </div>
            <div className="space-y-4 px-2">
              <div className="flex gap-4 items-start">
                <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-sm">Automatic Early Redemption (Autocall)</p>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    If on any Observation Date, the Closing Price of the Underlying Asset is at or above {config.barrierKI}%, the product will be automatically redeemed early. The investor will receive the Notional Amount plus the accrued Coupon.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-sm">Yield Enhancement</p>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    The product offers a potential coupon of {config.couponRate}% p.a., payable {getObservationFrequency().toLowerCase()} provided no breach of conditions has occurred.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <ShieldAlert className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-sm">Knock-In Event & Principal Risk</p>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    If a Knock-In Event occurs (Underlying falls below {config.barrierKI}% of Initial Level) and the Final Price is below the Strike Price, the investor will lose principal proportional to the decline.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Risk Level Indicator */}
          <div className="mb-8">
            <div className="bg-zinc-800 text-white px-4 py-2 mb-4 font-bold uppercase tracking-wide text-sm">
              4. Risk Classification
            </div>
            <div className="flex items-center gap-1 w-full px-2">
              {[1, 2, 3, 4, 5, 6, 7].map((level) => (
                <div 
                  key={level}
                  className={cn(
                    "flex-1 h-12 flex items-center justify-center font-bold text-xs border border-white",
                    level <= 2 ? "bg-green-500 text-white" : 
                    level <= 4 ? "bg-yellow-400 text-zinc-800" : 
                    level <= 6 ? "bg-orange-500 text-white" : 
                    "bg-red-600 text-white",
                    level === 6 ? "ring-4 ring-primary ring-offset-2 z-10" : "opacity-60"
                  )}
                >
                  {level}
                  {level === 6 && <span className="absolute -bottom-6 text-[8px] uppercase tracking-tighter text-primary font-black">Target Level</span>}
                </div>
              ))}
            </div>
            <p className="text-[10px] text-center mt-8 text-zinc-500 italic">
              Risk Rating 6: HIGH RISK. This product is sensitive to Indian equity market volatility and may result in partial or total loss of capital.
            </p>
          </div>

          {/* Footer Disclaimer */}
          <div className="mt-auto pt-8 border-t border-zinc-200">
            <p className="text-[9px] text-zinc-400 leading-normal text-justify">
              <strong>DISCLAIMER:</strong> This Key Facts Sheet is for information purposes only and does not constitute an offer, recommendation or solicitation to buy or sell any security. Structured products are complex and involve a high degree of risk. Investors should consult their tax and financial advisors before investing. Past performance of {config.underlyingAsset} is not indicative of future results. Please refer to SEBI risk disclosures for equity derivatives.
            </p>
            <div className="flex justify-between items-center mt-4">
              <span className="text-[8px] font-bold text-zinc-300 uppercase tracking-widest">Document Ref: SP-IN-{config.id.substring(0,8).toUpperCase()}</span>
              <span className="text-[8px] font-bold text-zinc-300">Generated by StructPro Solutions India v1.2</span>
            </div>
          </div>
        </div>

        <DialogFooter className="p-6 bg-white border-t flex gap-3 justify-end sticky bottom-0">
          <Button variant="outline" onClick={handlePrint} className="flex gap-2" suppressHydrationWarning>
            <Printer className="w-4 h-4" />
            Print to PDF
          </Button>
          <Button onClick={onClose} className="bg-primary hover:bg-primary/90" suppressHydrationWarning>
            <Download className="w-4 h-4 mr-2" />
            Download (Mock)
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
