"use client"

import { useState } from "react"
import type { GameType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion, AnimatePresence } from "framer-motion"
import { TrendingUp, RefreshCw, ShieldCheck, Zap, Search, Box, BarChart3, ArrowUpRight, Flame } from "lucide-react"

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
    float: "0.0014238",
    price: 2450,
    steamPrice: 2680,
    image: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&q=80&w=2670&ixlib=rb-4.0.3", // Abstract fiery texture
    previewInfo: { type: "Rifle", finish: "Custom Paint" },
    chart: [2300, 2350, 2400, 2380, 2450, 2420, 2500]
  },
  {
    id: 4,
    name: "AWP | Dragon Lore",
    game: "cs2",
    rarity: "Exotic",
    condition: "Field-Tested",
    float: "0.182394",
    price: 5200,
    steamPrice: 5800,
    image: "https://images.unsplash.com/photo-1620336655052-b5797f25aaee?auto=format&fit=crop&q=80&w=2574&ixlib=rb-4.0.3", // Gold/dragon texture
    previewInfo: { type: "Sniper Rifle", finish: "Patina" },
    chart: [5000, 5100, 5150, 5100, 5200, 5300, 5250]
  },
  {
    id: 5,
    name: "Karambit | Doppler",
    game: "cs2",
    rarity: "Covert",
    condition: "Factory New",
    float: "0.0004",
    price: 1800,
    steamPrice: 2100,
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=2564&ixlib=rb-4.0.3", // Abstract blue/purple liquid
    previewInfo: { type: "Knife", finish: "Anodized Multicolored" },
    chart: [1750, 1800, 1780, 1820, 1800, 1850, 1800]
  }
]

export function SkinTrading({ selectedGame }: SkinTradingProps) {
  const [selectedSkin, setSelectedSkin] = useState<any>(null)
  const filteredSkins = (selectedGame === 'all' || selectedGame === 'cs2') ? skins : []

  return (
    <div className="space-y-10 animate-in fade-in duration-700">

      {/* Marketplace Header */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-end gap-6 border-b border-border/50 pb-8">
        <div className="space-y-2">
          <Badge variant="outline" className="border-orange-500/30 text-orange-400 bg-orange-500/10 px-3 py-1 mb-2">
            <Flame className="w-3 h-3 mr-2 fill-orange-500" /> HOT MARKET
          </Badge>
          <h1 className="text-4xl font-black text-white tracking-tight">
            SECURE <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">EXCHANGE</span>
          </h1>
          <div className="flex gap-8 pt-2">
            <div>
              <div className="text-2xl font-bold text-white">$4.2M</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Daily Volume</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">12s</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Avg. Delivery</div>
            </div>
          </div>
        </div>

        <div className="w-full xl:w-auto flex gap-3">
          <div className="relative flex-1 xl:w-80 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <input
              type="text"
              placeholder="Search skins, stickers, cases..."
              className="w-full bg-secondary/30 border border-border rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium placeholder:text-muted-foreground/50"
            />
          </div>
          <Button size="lg" className="px-8 font-bold bg-white text-black hover:bg-gray-200">
            Sell Skins
          </Button>
        </div>
      </div>

      {filteredSkins.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 bg-secondary/5 rounded-3xl border border-dashed border-border/50">
          <div className="w-20 h-20 bg-secondary/30 rounded-full flex items-center justify-center mb-6">
            <Box className="w-10 h-10 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No Items Found</h3>
          <p className="text-muted-foreground max-w-sm text-center">
            The marketplace for {selectedGame} is currently empty. Check back later for new listings.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkins.map((skin) => (
            <motion.div
              key={skin.id}
              layoutId={`skin-${skin.id}`}
              onClick={() => setSelectedSkin(skin)}
              className="group bg-card rounded-[20px] border border-border p-3 cursor-pointer hover:border-orange-500/50 hover:shadow-2xl hover:shadow-orange-900/10 transition-all duration-300 relative overflow-hidden"
            >
              {/* Card Content */}
              <div className="bg-secondary/20 rounded-2xl p-4 h-full flex flex-col relative z-20">
                {/* Image Area */}
                <div className="aspect-[16/10] mb-4 relative rounded-xl overflow-hidden bg-black/50">
                  <img src={skin.image} className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

                  <div className="absolute top-3 left-3">
                    <Badge className={`backdrop-blur-md border-0 uppercase tracking-widest text-[10px] font-bold ${skin.rarity === 'Covert' ? 'bg-red-500 text-white' : 'bg-pink-500 text-white'
                      }`}>
                      {skin.rarity}
                    </Badge>
                  </div>

                  <div className="absolute bottom-3 left-3 text-white">
                    <p className="text-xs font-medium opacity-70 mb-0.5">{skin.previewInfo.type}</p>
                    <h3 className="font-bold text-lg leading-none">{skin.name.split("|")[0]}</h3>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm font-medium text-white/80">
                    <span>{skin.name.split("|")[1]}</span>
                    <span className="text-xs text-muted-foreground">{skin.condition}</span>
                  </div>

                  <div className="h-px bg-white/5 w-full" />

                  <div className="flex justify-between items-end mt-auto">
                    <div>
                      <div className="text-2xl font-black text-white tracking-tight">${skin.price}</div>
                      <div className="text-[10px] font-bold text-green-400 flex items-center gap-1">
                        <TrendingUp size={10} /> {((1 - skin.price / skin.steamPrice) * 100).toFixed(0)}% DISCOUNT
                      </div>
                    </div>
                    <Button size="sm" variant="ghost" className="hover:bg-white/10 text-white">
                      <ArrowUpRight size={18} />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
            </motion.div>
          ))}
        </div>
      )}

      {/* Expanded Modal */}
      <AnimatePresence>
        {selectedSkin && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
            <motion.div
              layoutId={`skin-${selectedSkin.id}`}
              className="bg-[#0f0f12] w-full max-w-5xl h-[600px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl flex flex-col md:flex-row relative"
            >
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 z-50 rounded-full bg-black/50 hover:bg-black/80 text-white"
                onClick={(e) => { e.stopPropagation(); setSelectedSkin(null); }}
              >
                X
              </Button>

              {/* Left: Interactive Visual */}
              <div className="md:w-3/5 relative bg-black">
                <img src={selectedSkin.image} className="absolute inset-0 w-full h-full object-cover opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f12] to-transparent" />

                <div className="absolute bottom-10 left-10 right-10 z-20">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                      <Box className="text-white" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-black text-white italic tracking-tighter">{selectedSkin.name}</h2>
                      <div className="flex gap-2 text-sm text-gray-400">
                        <span>{selectedSkin.previewInfo.type}</span>
                        <span className="w-1 h-1 rounded-full bg-gray-500 self-center" />
                        <span>{selectedSkin.previewInfo.finish}</span>
                      </div>
                    </div>
                  </div>

                  {/* Stat Chart */}
                  <div className="h-32 w-full bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/5">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-bold text-white uppercase flex items-center gap-1">
                        <BarChart3 size={12} className="text-green-400" /> Price History
                      </span>
                      <Badge variant="outline" className="text-[10px] text-green-400 border-green-400/20 bg-green-400/5">
                        +14.2% LAST 7D
                      </Badge>
                    </div>
                    <div className="flex items-end justify-between gap-1 h-16 mt-2">
                      {selectedSkin.chart.map((val: number, i: number) => (
                        <div
                          key={i}
                          className="bg-gradient-to-t from-green-500/50 to-green-400 w-full rounded-t-sm opacity-60 hover:opacity-100 transition-opacity"
                          style={{ height: `${(val / 6000) * 100}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Transaction Panel */}
              <div className="md:w-2/5 p-8 flex flex-col bg-[#0f0f12] border-l border-white/5">
                <div className="space-y-6">
                  <div>
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">Wear Rating</label>
                    <div className="flex justify-between items-center bg-secondary/30 p-3 rounded-xl border border-white/5">
                      <span className="font-mono text-white text-lg">{selectedSkin.float}</span>
                      <Badge variant="secondary">{selectedSkin.condition}</Badge>
                    </div>
                    {/* Float Bar */}
                    <div className="h-1.5 w-full bg-gray-800 rounded-full mt-2 overflow-hidden flex">
                      <div className="flex-1 bg-green-500 opacity-20" />
                      <div className="flex-1 bg-green-500 opacity-40" />
                      <div className="flex-1 bg-yellow-500 opacity-60" />
                      <div className="flex-1 bg-orange-500 opacity-80" />
                      <div className="flex-1 bg-red-500" />
                    </div>
                    <div className="w-[1px] h-3 bg-white relative -top-2.5" style={{ left: '5%' }} /> {/* Fake pointer */}
                  </div>

                  <div className="space-y-3">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block">Seller</label>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500" />
                      <div>
                        <div className="font-bold text-white flex items-center gap-1">ProTrader_99 <ShieldCheck size={14} className="text-blue-400" /></div>
                        <div className="text-xs text-gray-400">Level 150 • 99.8% Positive</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-auto space-y-4">
                  <div className="flex items-center justify-between p-4 bg-green-500/10 rounded-xl border border-green-500/20">
                    <div className="flex items-center gap-2 text-green-400 font-bold text-sm">
                      <Zap size={16} fill="currentColor" /> Instant Delivery
                    </div>
                    <div className="text-xs text-green-400/70">Trade hold: None</div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-baseline">
                      <span className="text-3xl font-black text-white">${selectedSkin.price}</span>
                      <span className="text-sm text-gray-500 line-through">${selectedSkin.steamPrice}</span>
                    </div>
                    <Button className="w-full h-14 text-lg font-bold bg-green-500 hover:bg-green-600 text-black shadow-lg shadow-green-900/20">
                      Buy Now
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
