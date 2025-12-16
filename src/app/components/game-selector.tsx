"use client"

import Image from "next/image"
import type { GameType } from "@/app/page"
import { useState } from "react"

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

export function GameSelector({ selectedGame, onSelectGame }: GameSelectorProps) {
  const [categoryFilter, setCategoryFilter] = useState<"all" | "shooter" | "fighting" | "sports" | "moba" | "physical">(
    "all",
  )

  const filteredGames = categoryFilter === "all" ? games : games.filter((game) => game.category === categoryFilter)

  return (
    <div className="bg-card/80 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-border overflow-visible">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h2 className="text-lg sm:text-xl font-bold text-foreground flex items-center gap-2">
          <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
            />
          </svg>
          Select Your Game
        </h2>
        <button
          onClick={() => onSelectGame("all")}
          className={`text-sm px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl font-medium transition-all duration-300 ${
            selectedGame === "all"
              ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          }`}
        >
          Show All Games
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { id: "all", label: "All Games" },
          { id: "shooter", label: "Shooters" },
          { id: "moba", label: "MOBA" },
          { id: "fighting", label: "Fighting" },
          { id: "sports", label: "Sports Games" },
          { id: "physical", label: "Physical Sports" },
        ].map((category) => (
          <button
            key={category.id}
            onClick={() => setCategoryFilter(category.id as typeof categoryFilter)}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all duration-300 ${
              categoryFilter === category.id
                ? "bg-primary/20 text-primary border border-primary/50"
                : "bg-secondary/50 text-secondary-foreground hover:bg-secondary border border-border"
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-2 sm:gap-4">
        {filteredGames.map((game) => (
          <button
            key={game.id}
            onClick={() => onSelectGame(game.id)}
            className={`relative p-2 sm:p-3 rounded-xl border-2 transition-all duration-500 group overflow-hidden ${game.hoverClass} ${
              selectedGame === game.id
                ? `${game.glowClass} border-transparent scale-105`
                : "border-border hover:border-transparent bg-secondary/30"
            }`}
            style={{
              borderColor: selectedGame === game.id ? game.color : undefined,
            }}
          >
            {/* Background Glow */}
            <div
              className={`absolute inset-0 opacity-0 transition-opacity duration-500 ${
                selectedGame === game.id ? "opacity-20" : "group-hover:opacity-10"
              }`}
              style={{ backgroundColor: game.color }}
            />

            <div className="relative text-center">
              {/* Game Image */}
              <div className="relative w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-2 sm:mb-3 rounded-xl overflow-hidden">
                <Image
                  src={game.image || "/placeholder.svg"}
                  alt={game.name}
                  fill
                  className={`object-cover transition-all duration-500 ${
                    selectedGame === game.id ? "scale-110" : "group-hover:scale-110"
                  }`}
                />
                {/* Game Color Overlay */}
                <div
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    selectedGame === game.id ? "opacity-30" : "opacity-0 group-hover:opacity-20"
                  }`}
                  style={{ backgroundColor: game.color }}
                />
              </div>

              <div className="font-bold text-foreground text-xs sm:text-sm line-clamp-2">{game.name}</div>

              {/* Player Count with Live Indicator */}
              <div className="flex items-center justify-center gap-1 sm:gap-1.5 mt-1 sm:mt-2">
                <div className="relative">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full" style={{ backgroundColor: game.color }} />
                  <div
                    className={`absolute inset-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full animate-ping ${
                      selectedGame === game.id ? "opacity-75" : "opacity-0"
                    }`}
                    style={{ backgroundColor: game.color }}
                  />
                </div>
                <span className="text-[10px] sm:text-xs text-muted-foreground font-medium">{game.players}</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
