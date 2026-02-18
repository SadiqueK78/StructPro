"use client"

import React from "react"
import Image from "next/image"
import { ProductConfig } from "@/lib/types"
import { PayoffChart } from "./PayoffChart"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"
import { TrendingUp, FileText, BarChart3 } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"

interface PreviewPanelProps {
  config: ProductConfig
}

export function PreviewPanel({ config }: PreviewPanelProps) {
  const factSheetImage = PlaceHolderImages.find(img => img.id === "fact-sheet-preview")

  return (
    <div className="flex flex-col gap-6">
      <Card className="border-none shadow-sm overflow-hidden">
        <CardHeader className="bg-primary text-primary-foreground py-4">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            <CardTitle className="text-lg">Product Payoff Visualization</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="flex justify-between items-end mb-4">
            <div>
              <p className="text-sm text-muted-foreground">Analysis for</p>
              <h3 className="text-2xl font-bold text-primary">{config.productType}</h3>
              <p className="text-sm font-medium">{config.underlyingAsset} • {config.tenor}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Max Return</p>
              <p className="text-2xl font-bold text-green-600">{config.couponRate}% p.a.</p>
            </div>
          </div>
          
          <PayoffChart config={config} />
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              <CardTitle className="text-sm font-semibold">Key Metrics</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium text-muted-foreground py-2">Initial Price</TableCell>
                  <TableCell className="text-right py-2">100.00%</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium text-muted-foreground py-2">Barrier Level</TableCell>
                  <TableCell className="text-right py-2 font-semibold text-red-600">{config.barrierKI.toFixed(2)}%</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium text-muted-foreground py-2">Coupon Rate</TableCell>
                  <TableCell className="text-right py-2 font-semibold text-green-600">{config.couponRate.toFixed(2)}% p.a.</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium text-muted-foreground py-2">Notional</TableCell>
                  <TableCell className="text-right py-2">USD {new Intl.NumberFormat().format(config.notionalAmount)}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium text-muted-foreground py-2">Max Return</TableCell>
                  <TableCell className="text-right py-2 font-bold">{config.couponRate.toFixed(2)}%</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="border shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary" />
              <CardTitle className="text-sm font-semibold">Key Fact Sheet Preview</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center pt-2">
            <div className="relative w-full aspect-[3/4] rounded border overflow-hidden bg-muted group">
              {factSheetImage && (
                <Image 
                  src={factSheetImage.imageUrl} 
                  alt={factSheetImage.description}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                  data-ai-hint={factSheetImage.imageHint}
                />
              )}
              <div className="absolute inset-0 bg-black/5 flex items-center justify-center">
                 <div className="bg-white/90 p-2 rounded shadow-lg text-[10px] font-bold text-primary uppercase tracking-tighter">
                   Draft Preview
                 </div>
              </div>
            </div>
            <p className="text-[10px] text-muted-foreground mt-3 text-center italic">
              *Full KFS will be generated upon confirmation of terms.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
