"use client"

import { useState } from "react"
import type { GameType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion, AnimatePresence } from "framer-motion"
import { Trophy, Calendar, Users, Video, DollarSign, Crosshair } from "lucide-react"

interface EventsTournamentsProps {
  selectedGame: GameType
}

const tournaments = [
  {
    id: 1,
    name: "Winter Major 2024",
    game: "cs2",
    prize: 50000,
    status: "Live",
    stream: "twitch.tv/esl_cs2",
    matchups: [
      { team1: "NaVi", team2: "FaZe", score: "1-0", time: "LIVE" },
      { team1: "Vitality", team2: "G2", score: "0-0", time: "18:00 CET" }
    ]
  },
  {
    id: 2,
    name: "Valorant Champions",
    game: "valorant",
    prize: 100000,
    status: "Upcoming",
    stream: null,
    matchups: [
      { team1: "Sentinels", team2: "LOUD", score: "-", time: "Dec 20" },
      { team1: "Fnatic", team2: "PRX", score: "-", time: "Dec 20" }
    ]
  }
]

export function EventsTournaments({ selectedGame }: EventsTournamentsProps) {
  const [activeTournament, setActiveTournament] = useState(tournaments[0])

  return (
    <div className="space-y-8">
      {/* Featured Live Event */}
      <section className="relative rounded-3xl overflow-hidden border border-border h-[400px] group">
        <div className="absolute inset-0 bg-black">
          {/* Stream Background Simulator */}
          <div className="absolute inset-0 opacity-40 bg-[url('/counter-strike-2-professional-esports-gameplay-cin.jpg')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
          <div className="flex items-center gap-3 mb-4">
            <Badge className="bg-red-500 animate-pulse text-white"><span className="w-2 h-2 bg-white rounded-full mr-2 animate-ping" /> LIVE NOW</Badge>
            <Badge variant="outline" className="text-white border-white/20 bg-black/50 backdrop-blur-md">Grand Finals</Badge>
          </div>

          <h1 className="text-4xl md:text-6xl font-black text-white italic mb-6">
            CS2 WINTER MAJOR
          </h1>

          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white font-bold h-12 px-8">
              <Video className="mr-2" /> Watch Stream
            </Button>
            <Button size="lg" variant="secondary" className="h-12 px-8 font-bold">
              View Bracket
            </Button>
          </div>
        </div>

        {/* Live Score Ticker */}
        <div className="absolute top-8 right-8 bg-black/60 backdrop-blur-xl border border-white/10 rounded-xl p-4 min-w-[300px]">
          <div className="flex justify-between items-center text-white mb-2 text-sm font-bold opacity-70">
            <span>MAP 2 - Inferno</span>
            <span className="text-red-500">LIVE</span>
          </div>
          <div className="flex justify-between items-center text-2xl font-black text-white">
            <span className="flex items-center gap-2"><img src="https://placehold.co/30x30/orange/white?text=N" className="rounded w-8 h-8" /> NAVI</span>
            <span className="text-3xl mx-4">14 - 11</span>
            <span className="flex items-center gap-2">FAZE <img src="https://placehold.co/30x30/red/white?text=F" className="rounded w-8 h-8" /></span>
          </div>

          <div className="mt-4 pt-3 border-t border-white/10">
            <p className="text-xs text-center text-white/50 mb-2">PREDICT WINNER</p>
            <div className="flex gap-2">
              <Button className="flex-1 h-8 text-xs bg-yellow-500/20 hover:bg-yellow-500/40 text-yellow-500 border border-yellow-500/50">2.4x Multiplier</Button>
              <Button className="flex-1 h-8 text-xs bg-red-500/20 hover:bg-red-500/40 text-red-500 border border-red-500/50">1.8x Multiplier</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Grid of Tournaments */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tournaments.map((t) => (
          <div key={t.id} className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all">
            <div className="h-32 bg-secondary/50 relative">
              <div className="absolute top-4 left-4">
                <Badge>{t.status}</Badge>
              </div>
              <div className="absolute bottom-4 left-4 font-bold text-xl">{t.name}</div>
            </div>
            <div className="p-4 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground flex items-center gap-2"><Trophy size={14} /> Prize Pool</span>
                <span className="font-bold font-mono">${t.prize.toLocaleString()}</span>
              </div>

              <div className="space-y-2">
                {t.matchups.map((m, idx) => (
                  <div key={idx} className="flex justify-between text-xs p-2 bg-secondary/30 rounded">
                    <span>{m.team1} vs {m.team2}</span>
                    <span className={m.score === 'LIVE' ? 'text-red-500 font-bold' : 'text-muted-foreground'}>{m.score || m.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
