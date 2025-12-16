"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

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
    id: "pubg",
    name: "PUBG",
    image: "/pubg-battlegrounds-intense-battle-royale-cinematic.jpg",
    color: "#F7B500",
  },
  {
    id: "warzone",
    name: "Call of Duty Warzone",
    image: "/call-of-duty-warzone-battle-royale-cinematic-ultra.jpg",
    color: "#2A9FD6",
  },
  {
    id: "fortnite",
    name: "Fortnite",
    image: "/fortnite-battle-royale-cinematic-ultra-high-resolu.jpg",
    color: "#8A2BE2",
  },
  {
    id: "apex",
    name: "Apex Legends",
    image: "/apex-legends-heroes-cinematic-ultra-high-resolutio.jpg",
    color: "#DC143C",
  },
  {
    id: "tekken",
    name: "Tekken 8",
    image: "/tekken-8-cinematic-gameplay.jpg",
    color: "#FFD700",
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
    id: "rocketleague",
    name: "Rocket League",
    image: "/rocket-league-cinematic-gameplay.jpg",
    color: "#00A8E8",
  },
  {
    id: "fifa",
    name: "EA FC 24",
    image: "/fifa-ea-sports-fc-cinematic.jpg",
    color: "#00CE7C",
  },
  {
    id: "cricket",
    name: "Cricket Championship",
    image: "/cricket-sport-cinematic.jpg",
    color: "#1E90FF",
  },
  {
    id: "football",
    name: "Football League",
    image: "/football-soccer-cinematic.jpg",
    color: "#32CD32",
  },
  {
    id: "basketball",
    name: "Basketball Championship",
    image: "/basketball-sport-cinematic.jpg",
    color: "#FF8C00",
  },
  {
    id: "badminton",
    name: "Badminton Tournament",
    image: "/badminton-sport-cinematic.jpg",
    color: "#00CED1",
  },
  {
    id: "volleyball",
    name: "Volleyball League",
    image: "/volleyball-sport-cinematic.jpg",
    color: "#FFD700",
  },
  {
    id: "tennis",
    name: "Tennis Grand Slam",
    image: "/tennis-sport-cinematic.jpg",
    color: "#ADFF2F",
  },
  {
    id: "boxing",
    name: "Boxing Championship",
    image: "/boxing-sport-cinematic.jpg",
    color: "#DC143C",
  },
  {
    id: "swimming",
    name: "Swimming Competition",
    image: "/swimming-sport-cinematic.jpg",
    color: "#1E90FF",
  },
  {
    id: "chess",
    name: "Chess Masters",
    image: "/chess-sport-cinematic.jpg",
    color: "#8B4513",
  },
]

export function GameImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % gameImages.length)
        setIsTransitioning(false)
      }, 500)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const currentGame = gameImages[currentIndex]
  const nextGame = gameImages[(currentIndex + 1) % gameImages.length]

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Current Image */}
      <div
        className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
          isTransitioning ? "opacity-0 scale-105" : "opacity-100 scale-100"
        }`}
      >
        <Image
          src={currentGame.image || "/placeholder.svg"}
          alt={currentGame.name}
          fill
          className="object-cover"
          priority
        />
        {/* Game-specific Color Overlay */}
        <div
          className="absolute inset-0 transition-all duration-1000"
          style={{
            background: `linear-gradient(135deg, ${currentGame.color}20 0%, transparent 50%, ${currentGame.color}10 100%)`,
          }}
        />
      </div>

      {/* Next Image (preloaded) */}
      <div
        className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
          isTransitioning ? "opacity-100 scale-100" : "opacity-0 scale-110"
        }`}
      >
        <Image src={nextGame.image || "/placeholder.svg"} alt={nextGame.name} fill className="object-cover" />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${nextGame.color}20 0%, transparent 50%, ${nextGame.color}10 100%)`,
          }}
        />
      </div>

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-transparent to-background/90" />

      {/* Animated Scan Lines Effect */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)",
          }}
        />
      </div>

      {/* Game Indicator Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {gameImages.map((game, index) => (
          <button
            key={game.id}
            onClick={() => {
              setIsTransitioning(true)
              setTimeout(() => {
                setCurrentIndex(index)
                setIsTransitioning(false)
              }, 500)
            }}
            className="group relative"
          >
            <div
              className={`w-3 h-3 rounded-full transition-all duration-500 ${
                index === currentIndex ? "scale-125" : "scale-100 opacity-50 hover:opacity-80"
              }`}
              style={{
                backgroundColor: game.color,
                boxShadow: index === currentIndex ? `0 0 20px ${game.color}, 0 0 40px ${game.color}50` : "none",
              }}
            />
            {/* Game Name Tooltip */}
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-medium text-foreground/80 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-background/80 px-2 py-1 rounded">
              {game.name}
            </span>
          </button>
        ))}
      </div>

      {/* Current Game Name Badge */}
      <div className="absolute top-24 left-8 z-20">
        <div
          className="flex items-center gap-3 px-4 py-2 rounded-full backdrop-blur-md transition-all duration-500"
          style={{
            backgroundColor: `${currentGame.color}20`,
            border: `1px solid ${currentGame.color}40`,
          }}
        >
          <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: currentGame.color }} />
          <span className="text-sm font-medium text-foreground">{currentGame.name}</span>
        </div>
      </div>
    </div>
  )
}
