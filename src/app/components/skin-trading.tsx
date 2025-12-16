"use client"

import { useState } from "react"
import type { GameType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion, AnimatePresence } from "framer-motion"
import { TrendingUp, RefreshCw, ShieldCheck, Zap } from "lucide-react"

interface SkinTradingProps {
  selectedGame: GameType
}

const skins = [
  {
    id: 1,
    name: "AK-47 | Fire Serpent",
    game: "cs2",
    rarity: "Covert",
    condition: "Factory New",
    price: 2450,
    steamPrice: 2680,
    image: "🔫",
    chart: [2300, 2350, 2400, 2380, 2450, 2420, 2500]
  },
  {
    id: 4,
    name: "AWP | Dragon Lore",
    game: "cs2",
    rarity: "Covert",
    condition: "Field-Tested",
    price: 5200,
    steamPrice: 5800,
    image: "🐉",
    chart: [5000, 5100, 5150, 5100, 5200, 5300, 5250]
  },
]

export function SkinTrading({ selectedGame }: SkinTradingProps) {
  const [selectedSkin, setSelectedSkin] = useState<any>(null)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skins.map((skin) => (
          <motion.div
            key={skin.id}
            layoutId={`skin-${skin.id}`}
            onClick={() => setSelectedSkin(skin)}
            className="group bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-4 cursor-pointer hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 transition-all"
          >
            <div className="relative aspect-[4/3] mb-4 bg-gradient-to-br from-secondary/50 to-transparent rounded-xl flex items-center justify-center overflow-hidden">
              <motion.span
                className="text-6xl filter drop-shadow-2xl group-hover:scale-110 transition-transform duration-500"
                drag
                dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
              >
                {skin.image}
              </motion.span>

              <div className="absolute top-2 right-2">
                <Badge className="bg-red-500/10 text-red-500 border-red-500/20 hover:bg-red-500/20">
                  {skin.rarity}
                </Badge>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-bold text-lg leading-tight">{skin.name}</h3>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-2xl font-bold">${skin.price}</p>
                  <p className="text-xs text-green-500 flex items-center gap-1">
                    <TrendingUp size={12} /> {((1 - skin.price / skin.steamPrice) * 100).toFixed(0)}% below Steam
                  </p>
                </div>
                <Button size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                  View
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedSkin && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <motion.div
              layoutId={`skin-${selectedSkin.id}`}
              className="bg-card w-full max-w-4xl rounded-3xl overflow-hidden border border-border shadow-2xl flex flex-col md:flex-row dark"
            >
              {/* Left: 3D Viewer Sim */}
              <div className="md:w-1/2 bg-gradient-to-br from-secondary/50 to-background p-8 flex flex-col items-center justify-center relative">
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge variant="outline" className="bg-background/50"><RefreshCw size={12} className="mr-1" /> 360° View</Badge>
                </div>

                <div className="flex-1 flex items-center justify-center perspective-1000">
                  <motion.div
                    animate={{ rotateY: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="text-9xl cursor-grab active:cursor-grabbing"
                  >
                    {selectedSkin.image}
                  </motion.div>
                </div>

                <div className="w-full mt-8">
                  <p className="text-center text-xs text-muted-foreground mb-2">Price History (7d)</p>
                  <div className="h-16 flex items-end justify-between gap-1 px-4">
                    {selectedSkin.chart.map((val: number, i: number) => (
                      <div
                        key={i}
                        className="bg-primary/20 w-full rounded-t-sm hover:bg-primary/50 transition-colors"
                        style={{ height: `${(val / Math.max(...selectedSkin.chart)) * 100}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Details */}
              <div className="md:w-1/2 p-8 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-3xl font-bold mb-1">{selectedSkin.name}</h2>
                    <p className="text-muted-foreground">{selectedSkin.condition}</p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => setSelectedSkin(null)}>X</Button>
                </div>

                <div className="space-y-6 flex-1">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-secondary/30 rounded-xl border border-border/50">
                      <p className="text-xs text-muted-foreground mb-1">Pattern Template</p>
                      <p className="font-mono font-bold">412</p>
                    </div>
                    <div className="p-3 bg-secondary/30 rounded-xl border border-border/50">
                      <p className="text-xs text-muted-foreground mb-1">Float Value</p>
                      <p className="font-mono font-bold text-green-400">0.00142</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <ShieldCheck className="text-green-500" />
                      <span>Verified Seller (Level 50)</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Zap className="text-yellow-500" />
                      <span>Instant Delivery Available</span>
                    </div>
                  </div>
                </div>

                <div className="mt-auto pt-6 border-t border-border">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-bold">${selectedSkin.price}</span>
                    <span className="text-green-500 text-sm font-medium">Best Market Price</span>
                  </div>
                  <div className="flex gap-3">
                    <Button className="flex-1 h-12 text-lg font-bold shadow-lg shadow-primary/25">
                      Buy Now
                    </Button>
                    <Button variant="outline" className="h-12 px-6">
                      Offer
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
