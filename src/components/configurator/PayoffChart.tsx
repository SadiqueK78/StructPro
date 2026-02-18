"use client"

import React, { useState, useEffect } from "react"
import { ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, Area, AreaChart } from "recharts"
import { ProductConfig } from "@/lib/types"

interface PayoffChartProps {
  config: ProductConfig
}

export function PayoffChart({ config }: PayoffChartProps) {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const data = React.useMemo(() => {
    const points = []
    const strike = 100
    const barrier = config.barrierKI
    const coupon = config.couponRate

    for (let price = 50; price <= 150; price += 5) {
      let payoff = 0
      
      if (config.productType === "Autocallable Note") {
        if (price >= strike) {
          payoff = coupon 
        } else if (price < barrier) {
          payoff = price - strike 
        } else {
          payoff = 0 
        }
      } else if (config.productType === "Fixed-Coupon Note (FCN)") {
        payoff = coupon 
        if (price < barrier) {
          payoff += (price - strike) 
        }
      } else {
        payoff = price >= strike ? coupon : (price < barrier ? price - strike : 0)
      }

      points.push({
        price,
        payoff: Number(payoff.toFixed(2)),
        barrierLabel: price === barrier ? "Barrier" : null
      })
    }
    return points
  }, [config])

  return (
    <div className="w-full h-[320px] mt-4">
      {isMounted ? (
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart 
            data={data} 
            margin={{ top: 20, right: 30, left: 30, bottom: 40 }}
          >
            <defs>
              <linearGradient id="colorPayoff" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted-foreground))" opacity={0.1} />
            <XAxis 
              dataKey="price" 
              label={{ value: 'Underlying Price (%)', position: 'bottom', offset: 20, fontSize: 10, fontWeight: 700 }} 
              tick={{ fontSize: 10 }}
              padding={{ left: 10, right: 10 }}
            />
            <YAxis 
              label={{ value: 'Return (%)', angle: -90, position: 'insideLeft', offset: 0, fontSize: 10, fontWeight: 700 }} 
              tick={{ fontSize: 10 }}
              width={45}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: 'white', borderRadius: '8px', border: '1px solid #e2e8f0' }}
              formatter={(value: number) => [`${value}%`, 'Return']}
              labelFormatter={(label: number) => `Price: ${label}%`}
            />
            <ReferenceLine x={config.barrierKI} stroke="red" strokeDasharray="3 3" label={{ position: 'top', value: 'Barrier', fill: 'red', fontSize: 10, fontWeight: 700 }} />
            <ReferenceLine y={0} stroke="hsl(var(--foreground))" strokeWidth={1} />
            <Area 
              type="monotone" 
              dataKey="payoff" 
              stroke="hsl(var(--primary))" 
              fillOpacity={1} 
              fill="url(#colorPayoff)" 
              strokeWidth={2}
              animationDuration={500}
            />
          </AreaChart>
        </ResponsiveContainer>
      ) : (
        <div className="w-full h-full bg-muted animate-pulse rounded-lg" />
      )}
    </div>
  )
}