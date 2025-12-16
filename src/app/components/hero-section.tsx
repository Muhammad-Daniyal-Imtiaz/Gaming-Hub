"use client"

import { GameImageCarousel } from "./game-image-carousel"
import { motion } from "framer-motion"
import { ArrowRight, Trophy, Users, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"

const tickerItems = [
  "🏆 Fnatic wins CS2 Major",
  "🔥 S1mple joins Team Liquid",
  "💎 Dragon Lore sold for $450,000",
  "🎮 Valorant New Agent Revealed",
  "📈 Skin Market up 12% this week",
  "⚡ Faker hits 3000 kills in LCK",
]

export function HeroSection() {
  return (
    <section className="relative min-h-[600px] h-[70vh] flex flex-col justify-center overflow-hidden">
      <GameImageCarousel />

      <div className="container relative z-10 px-4 mx-auto flex flex-col items-center justify-center text-center h-full pt-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-black/30 backdrop-blur-md mb-6 hover:bg-black/40 transition-colors cursor-default">
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-medium text-white/90">Platform Live • v2.4</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white mb-6 drop-shadow-2xl">
            DOMINATE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-500 to-primary animate-gradient bg-300%">
              THE GAME
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-300 mb-8 leading-relaxed">
            The ultimate ecosystem for competitive gamers.
            Find elite <span className="text-white font-bold">Coaches</span>,
            build dream <span className="text-white font-bold">Teams</span>,
            and trade rare <span className="text-white font-bold">Skins</span>.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" className="h-14 px-8 text-lg rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_30px_rgba(var(--primary),0.4)] transition-all hover:scale-105">
              Start Your Journey <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-2xl bg-white/5 border-white/10 hover:bg-white/10 text-white backdrop-blur-md transition-all hover:scale-105">
              Browse Tournaments
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Hero Stats / Trust Badges */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-20 left-0 right-0 flex justify-center gap-8 md:gap-16 text-white/60 pointer-events-none"
      >
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-primary" /> <span>500K+ Players</span>
        </div>
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-green-500" /> <span>Verified Pros</span>
        </div>
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-yellow-500" /> <span>$10M+ Prize Pool</span>
        </div>
      </motion.div>

      {/* Bottom Ticker */}
      <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-md border-t border-white/5 py-3 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...tickerItems, ...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i} className="mx-8 text-sm font-medium text-gray-300 flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-primary" /> {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
