"use client"

import { useState } from "react"
import type { GameType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion, AnimatePresence } from "framer-motion"
import { Mic, Video, Calendar, Users, Percent, Shield, Filter, Sword, Crown, Target, Crosshair } from "lucide-react"

interface TeamFinderProps {
  selectedGame: GameType
}

const teamPosts = [
  {
    id: 1,
    type: "LFP",
    game: "cs2",
    team: "Shadow Wolves",
    role: "Entry Fragger",
    rank: "Faceit 10 (2500+)",
    region: "EU West",
    description: "Semi-pro org looking for a dedicated entry fragger. We practise 5 days a week and have league spots secured.",
    compatibility: 96,
    voice: true,
    video: true,
    hasCoach: true,
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=2670&ixlib=rb-4.0.3",
    logo: "🐺"
  },
  {
    id: 2,
    type: "LFT",
    game: "valorant",
    team: null,
    role: "Controller / IGL",
    rank: "Immortal 3",
    region: "NA East",
    description: "Former tier 2 IGL looking for a serious project. Can dedicate 40h/week. VODs available upon request.",
    compatibility: 88,
    voice: true,
    video: false,
    hasCoach: false,
    image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=2665&ixlib=rb-4.0.3",
    logo: "👤"
  },
  {
    id: 3,
    type: "LFP",
    game: "apex",
    team: "Velocity Gaming",
    role: "Anchor / Support",
    rank: "Apex Predator",
    region: "Global",
    description: "Looking for a Gibby main for ALGS qualifiers. Must have previous comp experience.",
    compatibility: 75,
    voice: true,
    video: true,
    hasCoach: true,
    image: "https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&q=80&w=2574&ixlib=rb-4.0.3",
    logo: "⚡"
  },
]

export function TeamFinder({ selectedGame }: TeamFinderProps) {
  const filteredPosts = selectedGame === "all" ? teamPosts : teamPosts.filter((post) => post.game === selectedGame)

  return (
    <div className="space-y-10 animate-in fade-in duration-700">

      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-900/40 to-background border border-border p-10 flex flex-col items-start justify-center gap-6 min-h-[300px]">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10 -z-10" />
        <div className="absolute bottom-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-500/10 to-transparent -z-10" />

        <Badge className="bg-blue-500/20 text-blue-300 hover:bg-blue-500/30 border-blue-500/30 backdrop-blur-md">
          <Users className="w-3 h-3 mr-2" /> RECRUITMENT HUB
        </Badge>

        <h1 className="text-5xl font-black text-white italic tracking-tighter max-w-2xl">
          BUILD YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">DYNASTY</span>
        </h1>

        <p className="text-lg text-muted-foreground max-w-xl">
          From ranked stacks to professional rosters. Find players who match your ambition, schedule, and skill level using our AI compatibility engine.
        </p>

        <div className="flex gap-4 mt-2">
          <Button size="lg" className="h-12 px-6 font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-900/50">
            Create Post
          </Button>
          <Button size="lg" variant="secondary" className="h-12 px-6 font-bold border border-border">
            <Filter className="w-4 h-4 mr-2" /> Advanced Filters
          </Button>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-2xl font-bold flex items-center gap-2">
          <Target className="text-blue-500" />
          Recommended Matches
        </h3>

        {filteredPosts.map((post, idx) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group relative bg-card rounded-2xl border border-border/50 overflow-hidden hover:border-blue-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-900/10"
          >
            {/* Dynamic Background on Hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="flex flex-col lg:flex-row">

              {/* Left: Image / Identity */}
              <div className="lg:w-72 bg-secondary/30 relative min-h-[200px] lg:min-h-0">
                <img src={post.image} className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay" />
                <div className="absolute inset-0 bg-gradient-to-t from-card lg:bg-gradient-to-r lg:from-transparent lg:to-card" />

                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-4xl shadow-lg mb-4">
                    {post.logo}
                  </div>
                  <h3 className="font-bold text-xl text-white leading-tight">{post.team || "Free Agent"}</h3>
                  <Badge variant="outline" className={`mt-2 ${post.type === 'LFP' ? 'border-green-500/50 text-green-400 bg-green-500/10' : 'border-blue-500/50 text-blue-400 bg-blue-500/10'}`}>
                    {post.type === 'LFP' ? 'Recruiting' : 'Looking for Team'}
                  </Badge>
                </div>
              </div>

              {/* Right: Content */}
              <div className="flex-1 p-6 lg:p-8 flex flex-col justify-between relative z-10">
                {/* Header Stats */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div className="space-y-1">
                    <h4 className="text-lg font-bold text-white flex items-center gap-2">
                      {post.role}
                      {post.hasCoach && (
                        <span className="p-1 rounded bg-yellow-500/10 text-yellow-500" title="Coached Team">
                          <Crown size={14} />
                        </span>
                      )}
                    </h4>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="uppercase font-bold tracking-wider">{post.game.toUpperCase()}</span>
                      <span>•</span>
                      <span className="text-white font-medium">{post.rank}</span>
                      <span>•</span>
                      <span>{post.region}</span>
                    </div>
                  </div>

                  {/* Compatibility Meter */}
                  <div className="flex items-center gap-3 bg-secondary/50 p-2 rounded-xl border border-border/50">
                    <div className="text-right">
                      <div className="text-xs text-muted-foreground font-bold uppercase">Match</div>
                      <div className={`text-xl font-black ${post.compatibility > 90 ? 'text-green-500' : 'text-yellow-500'}`}>
                        {post.compatibility}%
                      </div>
                    </div>
                    <div className="w-12 h-12 relative flex items-center justify-center">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                        <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#333" strokeWidth="3" />
                        <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke={post.compatibility > 90 ? "#22c55e" : "#eab308"} strokeWidth="3" strokeDasharray={`${post.compatibility}, 100`} />
                      </svg>
                    </div>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed mb-6">
                  {post.description}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 mt-auto">
                  <div className="flex gap-3">
                    {post.voice && (
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/50 text-xs font-medium border border-white/5">
                        <Mic size={14} className="text-blue-400" /> Voice
                      </div>
                    )}
                    {post.video && (
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/50 text-xs font-medium border border-white/5">
                        <Video size={14} className="text-purple-400" /> Interview
                      </div>
                    )}
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/50 text-xs font-medium border border-white/5">
                      <Calendar size={14} className="text-orange-400" /> Daily
                    </div>
                  </div>

                  <div className="flex gap-3 w-full lg:w-auto">
                    <Button className="flex-1 lg:flex-none font-bold bg-white text-black hover:bg-gray-200">
                      {post.type === 'LFP' ? 'Apply for Tryout' : 'Recruit Player'}
                    </Button>
                    <Button variant="secondary" className="flex-1 lg:flex-none border border-border">
                      Message
                    </Button>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
