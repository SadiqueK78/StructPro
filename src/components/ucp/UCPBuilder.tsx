"use client"

import React, { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Box, ArrowRight, Layers, Database, Zap, Info, PlusCircle, Settings2, ShieldCheck, TrendingUp } from "lucide-react"
import { cn } from "@/lib/utils"

type UCPComponent = {
  id: string
  name: string
  icon: React.ReactNode
  description: string
  color: string
}

const COMPONENTS: UCPComponent[] = [
  { id: "bond", name: "Bond Component", icon: <Database className="w-4 h-4" />, description: "Fixed income base for principal protection", color: "bg-blue-500" },
  { id: "derivative", name: "Derivative Component", icon: <TrendingUp className="w-4 h-4" />, description: "Option/Swap for yield generation", color: "bg-purple-500" },
  { id: "barrier", name: "Barrier Option", icon: <ShieldCheck className="w-4 h-4" />, description: "Knock-in/out conditional logic", color: "bg-orange-500" },
  { id: "coupon", name: "Coupon Schedule", icon: <Zap className="w-4 h-4" />, description: "Defines payment frequency & conditions", color: "bg-yellow-500" },
  { id: "redemption", name: "Redemption Logic", icon: <Settings2 className="w-4 h-4" />, description: "Final payoff and delivery rules", color: "bg-green-500" },
]

const TEMPLATES = {
  Autocallable: ["bond", "barrier", "coupon", "redemption"],
  Accumulator: ["derivative", "derivative", "coupon", "redemption"],
  FCN: ["bond", "coupon", "barrier", "redemption"],
}

export function UCPBuilder() {
  const [activeTemplate, setActiveTemplate] = useState<keyof typeof TEMPLATES | "none">("none")

  const currentComponents = activeTemplate === "none" ? [] : TEMPLATES[activeTemplate]

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-xl border shadow-sm">
        <div>
          <h2 className="text-2xl font-black text-primary flex items-center gap-2">
            <Layers className="w-6 h-6" />
            UCP Builder (Low-Code Orchestrator)
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Simulating a professional User Configured Products (UCP) toolkit for structured product design.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Template</span>
          <Select value={activeTemplate} onValueChange={(v: any) => setActiveTemplate(v)}>
            <SelectTrigger className="w-[200px] font-semibold border-primary/20">
              <SelectValue placeholder="Load Toolkit Template" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Autocallable">Autocallable Template</SelectItem>
              <SelectItem value="Accumulator">Accumulator Template</SelectItem>
              <SelectItem value="FCN">FCN Template</SelectItem>
            </SelectContent>
          </Select>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full text-blue-600 bg-blue-50">
                  <Info className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent className="max-w-[300px] p-4">
                <p className="text-xs leading-relaxed">
                  This simulates a professional UCP (User Configured Products) low-code toolkit—configure products without coding, just like investment banks do on modern orchestration platforms.
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Component Library */}
        <div className="lg:col-span-3 space-y-4">
          <div className="p-3 bg-muted/30 border rounded-lg flex items-center gap-2 mb-2">
            <Box className="w-4 h-4 text-primary" />
            <span className="text-xs font-black uppercase tracking-widest text-primary">Component Library</span>
          </div>
          {COMPONENTS.map((comp) => (
            <Card key={comp.id} className="cursor-grab active:scale-95 transition-transform hover:border-primary/50 group">
              <CardContent className="p-4 flex gap-3 items-start">
                <div className={cn("p-2 rounded text-white shrink-0", comp.color)}>
                  {comp.icon}
                </div>
                <div>
                  <h4 className="text-sm font-bold group-hover:text-primary transition-colors">{comp.name}</h4>
                  <p className="text-[10px] text-muted-foreground leading-tight mt-1">{comp.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
          <Button variant="outline" className="w-full border-dashed gap-2 text-xs font-bold">
            <PlusCircle className="w-4 h-4" />
            Custom Logic
          </Button>
        </div>

        {/* Assembly Canvas */}
        <div className="lg:col-span-9">
          <div className="relative min-h-[500px] bg-white rounded-xl border-2 border-dashed border-muted flex items-center justify-center p-8 overflow-hidden">
            <div className="absolute top-4 left-6 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-tighter text-muted-foreground">Product Assembly Canvas</span>
            </div>

            {activeTemplate === "none" ? (
              <div className="text-center space-y-4 max-w-sm">
                <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mx-auto">
                  <PlusCircle className="w-8 h-8 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Assembly Area Empty</h3>
                  <p className="text-sm text-muted-foreground">Select a template above to see the low-code component connectivity in action.</p>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-4 w-full">
                {currentComponents.map((compId, index) => {
                  const comp = COMPONENTS.find(c => c.id === compId)!
                  const isLast = index === currentComponents.length - 1
                  
                  return (
                    <React.Fragment key={`${activeTemplate}-${index}`}>
                      <div className="relative group">
                        <div className={cn(
                          "w-40 p-4 rounded-xl border-2 shadow-sm transition-all animate-in zoom-in-95",
                          comp.color.replace('bg-', 'border-'),
                          "bg-white hover:shadow-lg"
                        )}>
                          <div className={cn("w-8 h-8 rounded flex items-center justify-center text-white mb-2", comp.color)}>
                            {comp.icon}
                          </div>
                          <h5 className="text-xs font-black uppercase tracking-tighter">{comp.name}</h5>
                          <div className="mt-2 h-1 w-full bg-muted rounded-full overflow-hidden">
                            <div className={cn("h-full animate-progress", comp.color)} style={{ width: '60%' }} />
                          </div>
                        </div>
                        <div className="absolute -top-2 -right-2 bg-primary text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                          ID: {index + 1}
                        </div>
                      </div>
                      
                      {!isLast && (
                        <div className="flex flex-col items-center gap-1 animate-in slide-in-from-left-4">
                          <ArrowRight className="w-6 h-6 text-muted-foreground" />
                          <span className="text-[8px] font-black text-muted-foreground uppercase">Map</span>
                        </div>
                      )}
                    </React.Fragment>
                  )
                })}
              </div>
            )}

            {/* Canvas Background Grid */}
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-50" />
          </div>
          
          <div className="mt-4 flex justify-between items-center text-[10px] text-muted-foreground font-bold uppercase tracking-widest px-2">
            <span>Validation: Ready to Price</span>
            <span>Version: 4.2.0-STABLE</span>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes progress {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        .animate-progress {
          animation: progress 1s ease-out forwards;
        }
      `}</style>
    </div>
  )
}
