"use client"

import Image from "next/image"
import type { GameType } from "@/app/page"
import { useState, useRef } from "react"
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion"
import { Gamepad2, Users, Trophy } from "lucide-react"

interface Game {
  id: GameType
  name: string
  color: string
  glowClass: string
  hoverClass: string
  players: string
  image: string
  category: "shooter" | "fighting" | "sports" | "moba" | "physical"
}

const games: Game[] = [
  {
    id: "cs2",
    name: "CS2",
    color: "#FF6B00",
    glowClass: "glow-cs2",
    hoverClass: "hover-glow-cs2",
    players: "45.2K",
    image: "/counter-strike-2-game-logo-icon-high-resolution-da.jpg",
    category: "shooter",
  },
  {
    id: "valorant",
    name: "Valorant",
    color: "#FA4454",
    glowClass: "glow-valorant",
    hoverClass: "hover-glow-valorant",
    players: "38.1K",
    image: "/valorant-game-logo-icon-high-resolution-dark-backg.jpg",
    category: "shooter",
  },
  {
    id: "pubg",
    name: "PUBG",
    color: "#F7B500",
    glowClass: "glow-pubg",
    hoverClass: "hover-glow-pubg",
    players: "22.8K",
    image: "/pubg-battlegrounds-game-logo-icon-high-resolution-.jpg",
    category: "shooter",
  },
  {
    id: "warzone",
    name: "Warzone",
    color: "#2A9FD6",
    glowClass: "glow-warzone",
    hoverClass: "hover-glow-warzone",
    players: "19.4K",
    image: "/call-of-duty-warzone-game-logo-icon-high-resolutio.jpg",
    category: "shooter",
  },
  {
    id: "fortnite",
    name: "Fortnite",
    color: "#8A2BE2",
    glowClass: "glow-fortnite",
    hoverClass: "hover-glow-fortnite",
    players: "28.6K",
    image: "/fortnite-game-logo-icon-high-resolution-dark-backg.jpg",
    category: "shooter",
  },
  {
    id: "apex",
    name: "Apex",
    color: "#DC143C",
    glowClass: "glow-apex",
    hoverClass: "hover-glow-apex",
    players: "15.3K",
    image: "/apex-legends-game-logo-icon-high-resolution-dark-b.jpg",
    category: "shooter",
  },
  {
    id: "tekken",
    name: "Tekken 8",
    color: "#FFD700",
    glowClass: "glow-tekken",
    hoverClass: "hover-glow-tekken",
    players: "12.7K",
    image: "/tekken-8-game-logo.jpg",
    category: "fighting",
  },
  {
    id: "lol",
    name: "League of Legends",
    color: "#0AC8B9",
    glowClass: "glow-lol",
    hoverClass: "hover-glow-lol",
    players: "52.3K",
    image: "/league-of-legends-logo.jpg",
    category: "moba",
  },
  {
    id: "dota2",
    name: "Dota 2",
    color: "#AF2E24",
    glowClass: "glow-dota2",
    hoverClass: "hover-glow-dota2",
    players: "31.5K",
    image: "/dota-2-logo.jpg",
    category: "moba",
  },
  {
    id: "rocketleague",
    name: "Rocket League",
    color: "#00A8E8",
    glowClass: "glow-rocketleague",
    hoverClass: "hover-glow-rocketleague",
    players: "18.2K",
    image: "/rocket-league-logo.jpg",
    category: "sports",
  },
  {
    id: "fifa",
    name: "EA FC 24",
    color: "#00CE7C",
    glowClass: "glow-fifa",
    hoverClass: "hover-glow-fifa",
    players: "24.9K",
    image: "/fifa-ea-sports-fc-logo.jpg",
    category: "sports",
  },
  {
    id: "cricket",
    name: "Cricket",
    color: "#1E90FF",
    glowClass: "glow-cricket",
    hoverClass: "hover-glow-cricket",
    players: "8.3K",
    image: "/cricket-sport-logo.jpg",
    category: "physical",
  },
  {
    id: "football",
    name: "Football",
    color: "#32CD32",
    glowClass: "glow-football",
    hoverClass: "hover-glow-football",
    players: "14.7K",
    image: "/football-soccer-sport-logo.jpg",
    category: "physical",
  },
  {
    id: "tabletennis",
    name: "Table Tennis",
    color: "#FF6347",
    glowClass: "glow-tabletennis",
    hoverClass: "hover-glow-tabletennis",
    players: "3.2K",
    image: "/table-tennis-sport-logo.jpg",
    category: "physical",
  },
  {
    id: "basketball",
    name: "Basketball",
    color: "#FF8C00",
    glowClass: "glow-basketball",
    hoverClass: "hover-glow-basketball",
    players: "11.5K",
    image: "/basketball-sport-logo.jpg",
    category: "physical",
  },
  {
    id: "badminton",
    name: "Badminton",
    color: "#00CED1",
    glowClass: "glow-badminton",
    hoverClass: "hover-glow-badminton",
    players: "6.8K",
    image: "/badminton-sport-logo.jpg",
    category: "physical",
  },
  {
    id: "volleyball",
    name: "Volleyball",
    color: "#FFD700",
    glowClass: "glow-volleyball",
    hoverClass: "hover-glow-volleyball",
    players: "5.4K",
    image: "/volleyball-sport-logo.jpg",
    category: "physical",
  },
  {
    id: "tennis",
    name: "Tennis",
    color: "#ADFF2F",
    glowClass: "glow-tennis",
    hoverClass: "hover-glow-tennis",
    players: "7.9K",
    image: "/tennis-sport-logo.jpg",
    category: "physical",
  },
  {
    id: "boxing",
    name: "Boxing",
    color: "#DC143C",
    glowClass: "glow-boxing",
    hoverClass: "hover-glow-boxing",
    players: "4.6K",
    image: "/boxing-sport-logo.jpg",
    category: "physical",
  },
  {
    id: "swimming",
    name: "Swimming",
    color: "#1E90FF",
    glowClass: "glow-swimming",
    hoverClass: "hover-glow-swimming",
    players: "3.8K",
    image: "/swimming-sport-logo.jpg",
    category: "physical",
  },
  {
    id: "chess",
    name: "Chess",
    color: "#8B4513",
    glowClass: "glow-chess",
    hoverClass: "hover-glow-chess",
    players: "9.2K",
    image: "/chess-sport-logo.jpg",
    category: "physical",
  },
]

interface GameSelectorProps {
  selectedGame: GameType
  onSelectGame: (game: GameType) => void
}

function TiltCard({ game, isSelected, onClick }: { game: Game, isSelected: boolean, onClick: () => void }) {
  const ref = useRef<HTMLDivElement>(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()

    const width = rect.width
    const height = rect.height

    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5

    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      initial={{ scale: 1 }}
      animate={{ scale: isSelected ? 1.1 : 1 }}
      transition={{ type: "spring", stiffness: 300 }}
      className={`relative w-full aspect-[3/4] rounded-2xl cursor-pointer group mb-4`}
    >
      <div
        style={{
          transform: "translateZ(75px)",
          transformStyle: "preserve-3d",
        }}
        className={`absolute inset-0 rounded-2xl bg-gradient-to-br from-card to-background border border-border shadow-xl overflow-hidden transition-all duration-300 ${isSelected ? game.glowClass : 'hover:border-primary/50'}`}
      >
        {/* Background Gradient */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundColor: game.color }} />

        {/* Main Content */}
        <div className="h-full flex flex-col items-center justify-center p-4 relative z-10">
          <motion.div
            style={{ transform: "translateZ(50px)" }}
            className="relative w-16 h-16 sm:w-20 sm:h-20 mb-4 rounded-2xl overflow-hidden shadow-2xl"
          >
            <Image src={game.image || "/placeholder.svg"} alt={game.name} fill className="object-cover" />
          </motion.div>

          <motion.h3
            style={{ transform: "translateZ(30px)" }}
            className="text-sm font-bold text-center leading-tight mb-2"
          >
            {game.name}
          </motion.h3>

          <motion.div
            style={{ transform: "translateZ(20px)" }}
            className="flex items-center gap-1.5 bg-background/50 backdrop-blur-sm px-2 py-1 rounded-full border border-white/5"
          >
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: game.color }} />
            <span className="text-[10px] font-mono text-muted-foreground">{game.players}</span>
          </motion.div>

          {/* Overlay Stats (Hover) */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center gap-2 p-2 text-center backdrop-blur-sm transition-opacity"
          >
            <Trophy size={16} className="text-yellow-500 mb-1" />
            <span className="text-[10px] font-bold text-white">2 Tournaments</span>
            <span className="text-[10px] text-muted-foreground">Live Now</span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

export function GameSelector({ selectedGame, onSelectGame }: GameSelectorProps) {
  const [categoryFilter, setCategoryFilter] = useState<"all" | "shooter" | "fighting" | "sports" | "moba" | "physical">("all")

  const filteredGames = categoryFilter === "all" ? games : games.filter((game) => game.category === categoryFilter)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Gamepad2 className="text-primary" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50">Browse Games</span>
        </h2>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 justify-center">
          {[
            { id: "all", label: "All" },
            { id: "shooter", label: "FPS" },
            { id: "moba", label: "MOBA" },
            { id: "fighting", label: "Fight" },
            { id: "sports", label: "Sports" },
            { id: "physical", label: "IRL" },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoryFilter(cat.id as any)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${categoryFilter === cat.id
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-4">
        {filteredGames.slice(0, 14).map((game) => (
          <TiltCard
            key={game.id}
            game={game}
            isSelected={selectedGame === game.id}
            onClick={() => onSelectGame(game.id)}
          />
        ))}
      </div>
    </div>
  )
}
