"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"

interface GameImage {
  id: string
  name: string
  image: string
  color: string
}

const gameImages: GameImage[] = [
  {
    id: "cs2",
    name: "Counter-Strike 2",
    image: "/counter-strike-2-professional-esports-gameplay-cin.jpg",
    color: "#FF6B00",
  },
  {
    id: "valorant",
    name: "Valorant",
    image: "/valorant-agents-battle-cinematic-ultra-high-resolu.jpg",
    color: "#FA4454",
  },
  {
    id: "lol",
    name: "League of Legends",
    image: "/league-of-legends-cinematic-battle.jpg",
    color: "#0AC8B9",
  },
  {
    id: "dota2",
    name: "Dota 2",
    image: "/dota-2-cinematic-heroes.jpg",
    color: "#AF2E24",
  },
  {
    id: "fortnite",
    name: "Fortnite",
    image: "/fortnite-battle-royale-cinematic-ultra-high-resolu.jpg",
    color: "#8A2BE2",
  },
]

export function GameImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % gameImages.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden bg-background">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={gameImages[currentIndex].image || "/placeholder.svg"}
            alt={gameImages[currentIndex].name}
            fill
            className="object-cover"
            priority
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to bottom, 
                 rgba(0,0,0,0.3) 0%, 
                 ${gameImages[currentIndex].color}20 50%, 
                 var(--background) 100%
               )`
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background/50" />
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:50px_50px]" />

      {/* Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
        {gameImages.map((game, idx) => (
          <button
            key={game.id}
            onClick={() => setCurrentIndex(idx)}
            className={`transition-all duration-300 rounded-full ${idx === currentIndex
                ? "w-8 h-2 opacity-100"
                : "w-2 h-2 opacity-50 hover:opacity-100"
              }`}
            style={{ backgroundColor: idx === currentIndex ? game.color : '#fff' }}
          />
        ))}
      </div>
    </div>
  )
}
