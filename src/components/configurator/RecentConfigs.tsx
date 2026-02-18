"use client"

import React, { useState, useEffect } from "react"
import { ProductConfig } from "@/lib/types"
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { History, Clock, ArrowRight } from "lucide-react"

interface RecentConfigsProps {
  configs: ProductConfig[]
  onSelect: (config: ProductConfig) => void
}

export function RecentConfigs({ configs, onSelect }: RecentConfigsProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (configs.length === 0) return null

  return (
    <div className="p-6 bg-white rounded-xl border shadow-sm">
      <div className="flex items-center gap-2 mb-6 pb-2 border-b">
        <History className="w-5 h-5 text-primary" />
        <h2 className="text-xl font-semibold text-primary">Recent Configurations</h2>
      </div>

      <div className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="w-[180px]">Timestamp</TableHead>
              <TableHead>Product Type</TableHead>
              <TableHead>Asset</TableHead>
              <TableHead className="text-right">Tenor</TableHead>
              <TableHead className="text-right">Barrier</TableHead>
              <TableHead className="text-right">Coupon</TableHead>
              <TableHead className="w-[100px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {configs.map((item) => (
              <TableRow key={item.id} className="cursor-pointer hover:bg-muted/30 transition-colors" onClick={() => onSelect(item)}>
                <TableCell className="text-muted-foreground text-xs flex items-center gap-2">
                  <Clock className="w-3 h-3" />
                  {mounted ? new Date(item.timestamp).toLocaleString() : "Loading..."}
                </TableCell>
                <TableCell className="font-medium">
                  <Badge variant="outline" className="font-semibold text-primary border-primary/20">
                    {item.productType}
                  </Badge>
                </TableCell>
                <TableCell>{item.underlyingAsset}</TableCell>
                <TableCell className="text-right">{item.tenor}</TableCell>
                <TableCell className="text-right">{item.barrierKI}%</TableCell>
                <TableCell className="text-right font-semibold text-green-700">{item.couponRate}%</TableCell>
                <TableCell className="text-right">
                  <button className="text-primary hover:text-accent flex items-center justify-end w-full">
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
