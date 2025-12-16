"use client"

import { useState } from "react"
import type { GameType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"
import { Star, Play, Calendar, Video, Clock, Globe } from "lucide-react"

interface CoachMarketplaceProps {
  selectedGame: GameType
}

const coaches = [
  {
    id: 1,
    name: "ProSniper",
    game: "cs2",
    rank: "Global Elite",
    rating: 4.9,
    reviews: 342,
    hourlyRate: 25,
    available: true,
    speciality: "AWP Training",
    avatar: "PS",
    languages: ["English", "Spanish"],
    experience: "5+ years",
    video: "/previews/sniper.mp4"
  },
  {
    id: 2,
    name: "TacticalMind",
    game: "valorant",
    rank: "Radiant",
    rating: 4.8,
    reviews: 289,
    hourlyRate: 30,
    available: true,
    speciality: "IGL Coaching",
    avatar: "TM",
    languages: ["English"],
    experience: "4+ years",
    video: "/previews/tactical.mp4"
  },
  {
    id: 4,
    name: "HeadshotMaster",
    game: "cs2",
    rank: "Faceit 10",
    rating: 4.9,
    reviews: 418,
    hourlyRate: 28,
    available: true,
    speciality: "Aim Training",
    avatar: "HM",
    languages: ["English", "Russian"],
    experience: "6+ years",
    video: "/previews/aim.mp4"
  },
  {
    id: 5,
    name: "AgentPro",
    game: "valorant",
    rank: "Immortal 3",
    rating: 4.6,
    reviews: 201,
    hourlyRate: 22,
    available: true,
    speciality: "Agent Mastery",
    avatar: "AP",
    languages: ["English", "German"],
    experience: "3+ years",
    video: "/previews/agent.mp4"
  },
]

const testimonials = [
  { id: 1, text: "Went from Silver to Global in 3 months! Best coaching ever.", user: "NoobMaster69", coach: "ProSniper" },
  { id: 2, text: "TacticalMind taught me how to actually lead my team.", user: "IGL_wannabe", coach: "TacticalMind" },
  { id: 3, text: "Insane aim routine. Worth every penny.", user: "AimerGod", coach: "HeadshotMaster" },
]

export function CoachMarketplace({ selectedGame }: CoachMarketplaceProps) {
  const [selectedCoachId, setSelectedCoachId] = useState<number | null>(null)

  const filteredCoaches = selectedGame === "all" ? coaches : coaches.filter((c) => c.game === selectedGame)

  return (
    <div className="space-y-12">
      {/* Introduction */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500">
          Elite Coaching
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Book sessions with verified professional players. Review gameplay, learn tactics, and master your mechanics.
        </p>
      </div>

      {/* Featured Testimonials */}
      <div className="relative overflow-hidden py-4">
        <div className="flex gap-4 animate-marquee hover:pause">
          {[...testimonials, ...testimonials].map((t, i) => (
            <div key={i} className="flex-shrink-0 w-80 bg-secondary/30 backdrop-blur-md p-4 rounded-xl border border-border/50">
              <div className="flex gap-1 text-yellow-500 mb-2">
                {[1, 2, 3, 4, 5].map(star => <Star key={star} size={12} fill="currentColor" />)}
              </div>
              <p className="text-sm italic text-foreground mb-3">"{t.text}"</p>
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold">{t.user}</span>
                <span className="text-muted-foreground">trained by {t.coach}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Coach Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredCoaches.map((coach) => (
          <div
            key={coach.id}
            className="group relative bg-card rounded-3xl border border-border hover:border-primary/50 transition-all duration-300 overflow-hidden hover:shadow-[0_0_30px_rgba(var(--primary),0.15)]"
            onMouseEnter={() => setSelectedCoachId(coach.id)}
            onMouseLeave={() => setSelectedCoachId(null)}
          >
            {/* Video Preview Placeholder */}
            <div className="h-48 bg-black/50 relative overflow-hidden">
              {/* In a real app, we would play video on hover here */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
              <div className={`absolute inset-0 transition-opacity duration-500 bg-[url('https://placehold.co/400x300/1a1a1a/FFF.png?text=Gameplay+Preview')] bg-cover bg-center ${selectedCoachId === coach.id ? 'scale-110 opacity-50' : 'opacity-100'}`} />

              <div className="absolute bottom-4 left-4 z-20">
                <h3 className="font-bold text-white text-lg">{coach.name}</h3>
                <p className="text-white/80 text-xs flex items-center gap-1">
                  <Video size={12} /> {coach.speciality}
                </p>
              </div>

              <div className="absolute top-4 right-4 z-20">
                <span className="px-2 py-1 bg-white/10 backdrop-blur-md text-white text-xs font-bold rounded-lg border border-white/20">
                  ${coach.hourlyRate}/h
                </span>
              </div>

              {/* Play Button Overlay */}
              <div className={`absolute inset-0 flex items-center justify-center z-20 transition-opacity duration-300 ${selectedCoachId === coach.id ? 'opacity-100' : 'opacity-0'}`}>
                <div className="w-12 h-12 rounded-full bg-primary/90 flex items-center justify-center text-white shadow-lg scale-0 group-hover:scale-100 transition-transform duration-300 delay-100">
                  <Play size={20} fill="currentColor" className="ml-1" />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-5 space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="flex items-center gap-1 text-yellow-500 font-bold">
                  <Star size={14} fill="currentColor" /> {coach.rating} <span className="text-muted-foreground font-normal">({coach.reviews})</span>
                </span>
                <span className="text-xs text-muted-foreground bg-secondary/50 px-2 py-1 rounded">
                  {coach.game.toUpperCase()}
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock size={12} /> {coach.experience} exp</span>
                  <span className="flex items-center gap-1"><Globe size={12} /> {coach.languages[0]}</span>
                </div>
              </div>

              <div className="space-y-2">
                <Button className="w-full font-bold group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Calendar className="w-4 h-4 mr-2" /> Book Now
                </Button>
                <Button variant="outline" className="w-full text-xs h-8">
                  View Profile
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
