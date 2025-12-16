"use client"

import { useState } from "react"
import type { GameType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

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
    float: "0.0012",
    pattern: "412",
    price: 2450,
    steamPrice: 2680,
    seller: "TraderPro",
    verified: true,
    escrow: true,
    image: "🔫",
  },
  {
    id: 2,
    name: "M4A4 | Howl",
    game: "cs2",
    rarity: "Contraband",
    condition: "Minimal Wear",
    float: "0.0834",
    pattern: "N/A",
    price: 4200,
    steamPrice: 4550,
    seller: "SkinKing",
    verified: true,
    escrow: true,
    image: "🔫",
  },
  {
    id: 3,
    name: "Karambit | Doppler",
    game: "cs2",
    rarity: "Covert",
    condition: "Factory New",
    float: "0.0089",
    pattern: "Phase 2",
    price: 1850,
    steamPrice: 2100,
    seller: "KnifeDealer",
    verified: false,
    escrow: true,
    image: "🗡️",
  },
  {
    id: 4,
    name: "AWP | Dragon Lore",
    game: "cs2",
    rarity: "Covert",
    condition: "Field-Tested",
    float: "0.2345",
    pattern: "619",
    price: 5200,
    steamPrice: 5800,
    seller: "LegendarySkins",
    verified: true,
    escrow: true,
    image: "🔫",
  },
  {
    id: 5,
    name: "Glock-18 | Fade",
    game: "cs2",
    rarity: "Restricted",
    condition: "Factory New",
    float: "0.0067",
    pattern: "95% Fade",
    price: 420,
    steamPrice: 485,
    seller: "FadeCollector",
    verified: true,
    escrow: true,
    image: "🔫",
  },
  {
    id: 6,
    name: "Butterfly Knife | Slaughter",
    game: "cs2",
    rarity: "Covert",
    condition: "Minimal Wear",
    float: "0.0912",
    pattern: "Diamond",
    price: 2100,
    steamPrice: 2350,
    seller: "ButterflyKing",
    verified: true,
    escrow: true,
    image: "🗡️",
  },
  {
    id: 7,
    name: "M4A1-S | Icarus Fell",
    game: "cs2",
    rarity: "Restricted",
    condition: "Factory New",
    float: "0.0124",
    pattern: "Phase 2",
    price: 380,
    steamPrice: 425,
    seller: "IcarusTrader",
    verified: false,
    escrow: true,
    image: "🔫",
  },
  {
    id: 8,
    name: "Desert Eagle | Blaze",
    game: "cs2",
    rarity: "Restricted",
    condition: "Factory New",
    float: "0.0034",
    pattern: "N/A",
    price: 890,
    steamPrice: 975,
    seller: "DeagleDealer",
    verified: true,
    escrow: true,
    image: "🔫",
  },
  {
    id: 9,
    name: "Talon Knife | Fade",
    game: "cs2",
    rarity: "Covert",
    condition: "Factory New",
    float: "0.0098",
    pattern: "100% Fade",
    price: 3200,
    steamPrice: 3550,
    seller: "TalonMaster",
    verified: true,
    escrow: true,
    image: "🗡️",
  },
]

const rarityColors: Record<string, string> = {
  Consumer: "#B0C3D9",
  Industrial: "#5E98D9",
  MilSpec: "#4B69FF",
  Restricted: "#8847FF",
  Classified: "#D32CE6",
  Covert: "#EB4B4B",
  Contraband: "#E4AE39",
}

export function SkinTrading({ selectedGame }: SkinTradingProps) {
  const [priceCheckValue, setPriceCheckValue] = useState("")
  const [selectedSkin, setSelectedSkin] = useState<(typeof skins)[0] | null>(null)
  const [sortBy, setSortBy] = useState<"price" | "rarity">("price")

  let filteredSkins = selectedGame === "all" ? skins : skins.filter((s) => s.game === selectedGame)

  if (sortBy === "price") {
    filteredSkins = [...filteredSkins].sort((a, b) => b.price - a.price)
  }

  return (
    <div className="space-y-6">
      {/* Price Check Widget */}
      <div className="bg-gradient-to-br from-card to-card/50 rounded-xl border border-border p-5 shadow-lg">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl">💎</span>
          <h3 className="font-semibold text-foreground">Live Price Check</h3>
          <Badge variant="outline" className="ml-auto">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse-glow mr-1" />
            Live
          </Badge>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={priceCheckValue}
            onChange={(e) => setPriceCheckValue(e.target.value)}
            placeholder="Enter skin name or paste Steam URL..."
            className="flex-1 px-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <Button className="shadow-lg shadow-primary/30">Check Price</Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2 flex items-center gap-2">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
              clipRule="evenodd"
            />
          </svg>
          Powered by CSFloat API • Real-time market data
        </p>
      </div>

      {/* Safety Badges */}
      <div className="flex flex-wrap gap-4">
        <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-lg">
          <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
          <span className="text-sm text-green-500 font-medium">Escrow Protected</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-lg">
          <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
          <span className="text-sm text-blue-500 font-medium">Verified Traders</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-lg">
          <svg className="w-5 h-5 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
            <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z" />
          </svg>
          <span className="text-sm text-purple-500 font-medium">Fast Delivery</span>
        </div>
      </div>

      {/* Skin Listings */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-foreground">Featured Listings</h2>
            <p className="text-sm text-muted-foreground">{filteredSkins.length} skins available</p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "price" | "rarity")}
              className="px-3 py-1.5 bg-card border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="price">Price: High to Low</option>
              <option value="rarity">Rarity</option>
            </select>
            <Button variant="outline" size="sm">
              List a Skin
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSkins.map((skin) => (
            <div
              key={skin.id}
              className="bg-card rounded-xl border border-border overflow-hidden hover:border-primary/50 transition-all group cursor-pointer hover:scale-105"
              onClick={() => setSelectedSkin(skin)}
              style={{
                boxShadow: `0 0 20px ${rarityColors[skin.rarity]}30`,
              }}
            >
              {/* Skin Image */}
              <div
                className="aspect-video bg-secondary/50 flex items-center justify-center relative overflow-hidden"
                style={{ borderBottom: `2px solid ${rarityColors[skin.rarity]}` }}
              >
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    background: `radial-gradient(circle at center, ${rarityColors[skin.rarity]} 0%, transparent 70%)`,
                  }}
                />
                <div
                  className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity"
                  style={{
                    background: `linear-gradient(45deg, ${rarityColors[skin.rarity]} 25%, transparent 25%, transparent 75%, ${rarityColors[skin.rarity]} 75%, ${rarityColors[skin.rarity]}), linear-gradient(45deg, ${rarityColors[skin.rarity]} 25%, transparent 25%, transparent 75%, ${rarityColors[skin.rarity]} 75%, ${rarityColors[skin.rarity]})`,
                    backgroundSize: "20px 20px",
                    backgroundPosition: "0 0, 10px 10px",
                  }}
                />
                <span className="text-5xl relative z-10 group-hover:scale-110 transition-transform">{skin.image}</span>
                {/* Rarity Badge */}
                <Badge
                  className="absolute top-2 right-2 text-white shadow-lg"
                  style={{ backgroundColor: rarityColors[skin.rarity] }}
                >
                  {skin.rarity}
                </Badge>
              </div>

              {/* Details */}
              <div className="p-4">
                <h3 className="font-semibold text-foreground text-sm mb-1 truncate">{skin.name}</h3>
                <p className="text-xs text-muted-foreground mb-3">{skin.condition}</p>
                <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                  <div className="bg-secondary/50 rounded px-2 py-1">
                    <span className="text-muted-foreground">Float: </span>
                    <span className="text-foreground font-mono">{skin.float}</span>
                  </div>
                  <div className="bg-secondary/50 rounded px-2 py-1">
                    <span className="text-muted-foreground">Pattern: </span>
                    <span className="text-foreground font-mono text-xs truncate">{skin.pattern}</span>
                  </div>
                </div>
                {/* Pricing */}
                <div className="flex items-center justify-between mb-3 bg-primary/5 rounded-lg p-2">
                  <div>
                    <div className="text-xl font-bold text-foreground">${skin.price}</div>
                    <div className="text-xs text-muted-foreground line-through">Steam: ${skin.steamPrice}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-green-500 font-medium">-${skin.steamPrice - skin.price}</div>
                    <div className="text-[10px] text-muted-foreground">
                      {Math.round(((skin.steamPrice - skin.price) / skin.steamPrice) * 100)}% off
                    </div>
                  </div>
                </div>
                {/* Seller Info */}
                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground truncate">{skin.seller}</span>
                    {skin.verified && (
                      <svg className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </div>
                  <Button size="sm" className="text-xs px-3">
                    Offer
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skin Detail Modal */}
      {selectedSkin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-card rounded-2xl border border-border p-6 w-full max-w-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-foreground">{selectedSkin.name}</h3>
              <button onClick={() => setSelectedSkin(null)} className="text-muted-foreground hover:text-foreground">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div
              className="aspect-video bg-secondary/50 rounded-xl flex items-center justify-center mb-4"
              style={{ boxShadow: `0 0 40px ${rarityColors[selectedSkin.rarity]}40` }}
            >
              <span className="text-6xl relative z-10">{selectedSkin.image}</span>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-secondary/50 rounded px-2 py-1">
                  <div className="text-xs text-muted-foreground mb-1">Float Value</div>
                  <div className="font-mono text-foreground">{selectedSkin.float}</div>
                </div>
                <div className="bg-secondary/50 rounded px-2 py-1">
                  <div className="text-xs text-muted-foreground mb-1">Pattern</div>
                  <div className="font-mono text-foreground text-xs truncate">{selectedSkin.pattern}</div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-foreground">${selectedSkin.price}</div>
                  <div className="text-sm text-green-500">
                    Save ${selectedSkin.steamPrice - selectedSkin.price} vs Steam
                  </div>
                </div>
                <Button size="lg">Make Offer</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
