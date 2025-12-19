"use client"

import { useState } from "react"
import type { GameType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion, AnimatePresence } from "framer-motion"
import { Trophy, Calendar, Users, Video, DollarSign, Crosshair, ArrowRight, Play, Twitch } from "lucide-react"

interface EventsTournamentsProps {
  selectedGame: GameType
}

const tournaments = [
  {
    id: 1,
    name: "BLAST Premier World Final",
    game: "cs2",
    prize: 1000000,
    status: "LIVE",
    stream: "twitch.tv/blastpremier",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=2670&ixlib=rb-4.0.3", // Esports crowd
    teams: ["Vitality", "FaZe", "G2", "NaVi"],
    bracketStage: "Grand Finals",
    viewers: "450K"
  },
  {
    id: 2,
    name: "Valorant Champions 2024",
    game: "valorant",
    prize: 2250000,
    status: "UPCOMING",
    stream: null,
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=2671&ixlib=rb-4.0.3", // Stage lights
    teams: ["Fnatic", "Paper Rex", "LOUD", "EG"],
    bracketStage: "Group Stage",
    viewers: null
  },
  {
    id: 3,
    name: "ALGS Championship",
    game: "apex",
    prize: 2000000,
    status: "REGISTRATION",
    stream: null,
    image: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&q=80&w=2670&ixlib=rb-4.0.3", // Sci-fi lights
    teams: ["TSM", "DarkZero", "Alliance"],
    bracketStage: "Open Qualifiers",
    viewers: null
  }
]

export function EventsTournaments({ selectedGame }: EventsTournamentsProps) {
  const filteredTournaments = selectedGame === 'all' ? tournaments : tournaments.filter(t => t.game === selectedGame)

  return (
    <div className="space-y-12 animate-in fade-in duration-700">

      {/* Cinematic Header Block */}
      <div className="relative rounded-[2rem] overflow-hidden min-h-[500px] flex items-end group">
        <div className="absolute inset-0 bg-black">
          <motion.img
            src={filteredTournaments[0]?.image}
            className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-[2s]"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
        </div>

        <div className="relative z-20 p-8 md:p-12 w-full max-w-4xl space-y-6">
          <div className="flex items-center gap-4">
            <Badge className="bg-red-600 text-white border-0 px-3 py-1 animate-pulse">
              <span className="w-2 h-2 bg-white rounded-full mr-2 animate-ping" /> LIVE NOW
            </Badge>
            <Badge variant="outline" className="text-white border-white/20 backdrop-blur-md uppercase tracking-wider">
              {filteredTournaments[0]?.bracketStage}
            </Badge>
            <div className="flex items-center gap-2 text-red-500 font-bold text-sm bg-black/50 px-3 py-1 rounded-full backdrop-blur-md border border-white/10">
              <Users size={14} /> {filteredTournaments[0]?.viewers} Watching
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter leading-none shadow-black drop-shadow-2xl">
            {filteredTournaments[0]?.name}
          </h1>

          <div className="flex items-center gap-6 text-lg text-gray-300">
            <div className="flex items-center gap-2">
              <Trophy className="text-yellow-500" />
              <span className="font-bold text-white">${filteredTournaments[0]?.prize.toLocaleString()}</span> Prize Pool
            </div>
            <div className="w-1 h-1 rounded-full bg-gray-500" />
            <div className="font-mono text-purple-400">{filteredTournaments[0]?.game.toUpperCase()}</div>
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            <Button size="lg" className="h-16 px-8 text-xl font-bold bg-[#6441a5] hover:bg-[#7d5bbe] text-white shadow-lg shadow-[#6441a5]/40 border-0 transition-all hover:scale-105">
              <Twitch className="mr-3 w-6 h-6" /> Watch Stream
            </Button>
            <Button size="lg" variant="outline" className="h-16 px-8 text-xl font-bold bg-white/5 hover:bg-white/10 text-white border-white/10 backdrop-blur-md">
              View Bracket
            </Button>
          </div>
        </div>

        {/* Live Score/Matchup Widget Overlay */}
        <div className="absolute bottom-12 right-12 hidden lg:block">
          <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 w-80 shadow-2xl">
            <div className="flex justify-between text-xs text-gray-400 font-bold uppercase tracking-wider mb-4">
              <span>Grand Finals</span>
              <span>BO5</span>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-bold text-2xl text-white">VIT</span>
                <span className="font-black text-4xl text-yellow-500">2</span>
              </div>
              <div className="h-px bg-white/10" />
              <div className="flex justify-between items-center">
                <span className="font-bold text-2xl text-white">FAZE</span>
                <span className="font-black text-4xl text-white/50">1</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-white/10 text-center">
              <Button size="sm" variant="secondary" className="w-full text-xs font-bold">BET NOW • 1.85x</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <Calendar className="w-6 h-6 text-blue-500" /> Upcoming Majors
          </h3>
          <div className="space-y-4">
            {filteredTournaments.slice(1).map((t) => (
              <div key={t.id} className="group flex gap-4 bg-card hover:bg-secondary/50 p-4 rounded-2xl border border-border hover:border-primary/50 transition-all cursor-pointer">
                <div className="w-32 h-24 rounded-xl overflow-hidden shrink-0 relative">
                  <img src={t.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute bottom-1 right-1">
                    <Badge className="text-[10px] h-5 px-1 bg-black/60 backdrop-blur font-mono">{t.game}</Badge>
                  </div>
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">{t.name}</h4>
                    <Badge variant="secondary" className="text-[10px] uppercase">{t.status}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">${t.prize.toLocaleString()} • {t.bracketStage}</p>
                  <div className="flex gap-2 mt-3">
                    {t.teams.slice(0, 3).map((team, i) => (
                      <Badge key={i} variant="outline" className="text-[10px] border-border bg-secondary/30">{team}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions / Promo */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-[2rem] p-8 border border-yellow-500/20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-16 bg-yellow-500/30 blur-[80px] rounded-full transition-transform group-hover:translate-x-10" />
            <h3 className="text-3xl font-black italic text-white mb-2 relative z-10">COMMUNITY CUP</h3>
            <p className="text-yellow-200/80 mb-6 max-w-xs relative z-10">
              Register your team for the weekly amateur cup. $5,000 prize pool guaranteed.
            </p>
            <Button className="font-bold bg-yellow-500 text-black hover:bg-yellow-400 relative z-10">Register Team</Button>
          </div>

          <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-[2rem] p-8 border border-blue-500/20 relative overflow-hidden group">
            <h3 className="text-3xl font-black italic text-white mb-2 relative z-10">FANTASY LEAGUE</h3>
            <p className="text-blue-200/80 mb-6 max-w-xs relative z-10">
              Draft your dream team for the Major. Win skins and RP.
            </p>
            <Button className="font-bold bg-blue-500 text-white hover:bg-blue-600 relative z-10">Draft Now</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
