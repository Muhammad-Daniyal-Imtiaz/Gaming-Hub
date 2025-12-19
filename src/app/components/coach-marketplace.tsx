"use client"

import { useState } from "react"
import type { GameType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Play, Calendar, Video, Clock, Globe, Shield, Zap, Medal, ChevronRight } from "lucide-react"

interface CoachMarketplaceProps {
  selectedGame: GameType
}

const coaches = [
  {
    id: 1,
    name: "Alex 'Vortex' K.",
    game: "cs2",
    rank: "Global Elite",
    rating: 5.0,
    reviews: 128,
    hourlyRate: 65,
    speciality: "AWP Specialist",
    languages: ["EN", "RU"],
    experience: "7 Years",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=2670&ixlib=rb-4.0.3",
    verified: true,
    team: "Ex-Navi Junior"
  },
  {
    id: 2,
    name: "Sarah 'Valkyrie'",
    game: "valorant",
    rank: "Radiant #42",
    rating: 4.9,
    reviews: 312,
    hourlyRate: 80,
    speciality: "IGL / Macro",
    languages: ["EN", "ES"],
    experience: "4 Years",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=2574&ixlib=rb-4.0.3",
    verified: true,
    team: "Cloud9 White"
  },
  {
    id: 3,
    name: "David 'ApexPred'",
    game: "apex",
    rank: "Predator",
    rating: 4.8,
    reviews: 89,
    hourlyRate: 45,
    speciality: "Movement King",
    languages: ["EN", "DE"],
    experience: "5 Years",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=2574&ixlib=rb-4.0.3",
    verified: false,
    team: "Freelance"
  },
  {
    id: 4,
    name: "Lee 'Faker' J.",
    game: "lol",
    rank: "Challenger",
    rating: 5.0,
    reviews: 999,
    hourlyRate: 500,
    speciality: "Mid Lane God",
    languages: ["KR", "EN"],
    experience: "10 Years",
    image: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&q=80&w=2574&ixlib=rb-4.0.3",
    verified: true,
    team: "T1"
  }
]

export function CoachMarketplace({ selectedGame }: CoachMarketplaceProps) {
  const [selectedCoachId, setSelectedCoachId] = useState<number | null>(null)

  // Filtering logic
  const filtered = selectedGame === 'all'
    ? coaches
    : coaches.filter(c => c.game === selectedGame)

  return (
    <div className="space-y-10 animate-in fade-in duration-700">

      {/* Premium Header */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-violet-900/50 via-purple-900/50 to-background border border-border p-10 flex flex-col md:flex-row items-center justify-between gap-8 isolate">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-20 -z-10" />
        <div className="absolute top-0 right-0 p-20 bg-purple-500/20 rounded-full blur-[100px] -z-10" />

        <div className="space-y-4 max-w-2xl">
          <Badge variant="outline" className="bg-purple-500/10 text-purple-400 border-purple-500/20 backdrop-blur-md px-3 py-1">
            <Zap className="w-3 h-3 mr-2 fill-current" /> ELITE COACHING
          </Badge>
          <h1 className="text-4xl md:text-6xl font-black italic tracking-tighter text-white">
            MASTER YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">CRAFT</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Don't just play. Dominate. Book 1-on-1 sessions with verified pros from top tier organizations.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Button size="lg" className="h-14 px-8 text-lg font-bold bg-white text-black hover:bg-gray-200">
              Find a Coach <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-white/20 text-white hover:bg-white/10">
              Become a Coach
            </Button>
          </div>
        </div>

        {/* Hero Stat */}
        <div className="hidden md:block">
          <div className="flex gap-8">
            <div className="text-center">
              <div className="text-4xl font-black text-white mb-1">500+</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Verified Pros</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-green-400 mb-1">98%</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Coaches Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold flex items-center gap-2">
            <Medal className="text-yellow-500" />
            Featured Mentors
          </h3>
          <Button variant="ghost" className="text-muted-foreground hover:text-foreground">View All</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((coach) => (
            <div
              key={coach.id}
              className="group relative bg-card rounded-[2rem] border border-border overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-900/20"
              onMouseEnter={() => setSelectedCoachId(coach.id)}
              onMouseLeave={() => setSelectedCoachId(null)}
            >
              {/* Image Header */}
              <div className="h-64 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent z-10" />
                <img
                  src={coach.image}
                  alt={coach.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute top-4 right-4 z-20">
                  <div className="bg-background/60 backdrop-blur-md border border-white/10 rounded-full px-4 py-1.5 flex items-center gap-1 shadow-lg">
                    <span className="font-bold text-foreground">${coach.hourlyRate}</span>
                    <span className="text-[10px] uppercase text-muted-foreground">/hr</span>
                  </div>
                </div>

                <div className="absolute top-4 left-4 z-20">
                  {coach.verified && (
                    <div className="bg-blue-500/20 backdrop-blur-md border border-blue-500/30 text-blue-400 rounded-full p-2" title="Verified Pro">
                      <Shield className="w-4 h-4 fill-current" />
                    </div>
                  )}
                </div>

                {/* Video Preview Overlay */}
                <div className={`absolute inset-0 bg-black/40 z-10 flex items-center justify-center backdrop-blur-sm transition-opacity duration-300 ${selectedCoachId === coach.id ? 'opacity-100' : 'opacity-0'}`}>
                  <Button size="icon" className="w-16 h-16 rounded-full bg-white text-black hover:scale-110 hover:bg-white transition-all shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                    <Play className="w-6 h-6 ml-1 fill-current" />
                  </Button>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 relative z-20 -mt-12">
                <div className="flex items-end justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-purple-400 transition-colors">{coach.name}</h3>
                    <p className="text-sm text-gray-400 font-medium">{coach.team}</p>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="flex items-center gap-1 text-yellow-500 font-bold bg-yellow-500/10 px-2 py-0.5 rounded-lg border border-yellow-500/20">
                      <Star className="w-3 h-3 fill-current" /> {coach.rating}
                    </div>
                    <span className="text-[10px] text-muted-foreground mt-1">{coach.reviews} reviews</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="bg-secondary/50 hover:bg-secondary">
                      {coach.game.toUpperCase()}
                    </Badge>
                    <Badge variant="secondary" className="bg-secondary/50 hover:bg-secondary">
                      {coach.languages.join(", ")}
                    </Badge>
                    <Badge variant="outline" className="border-border text-muted-foreground">
                      {coach.experience} Exp
                    </Badge>
                  </div>

                  <div className="pt-2">
                    <Button className="w-full font-bold h-12 shadow-lg shadow-purple-900/20 group-hover:bg-purple-600 group-hover:text-white transition-all">
                      Book Session
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
