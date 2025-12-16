"use client"

import { useState } from "react"
import type { GameType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion, AnimatePresence } from "framer-motion"
import { Mic, Video, Calendar, Users, Percent, Shield } from "lucide-react"

interface TeamFinderProps {
  selectedGame: GameType
}

const teamPosts = [
  {
    id: 1,
    type: "lfp",
    game: "cs2",
    team: "Shadow Wolves",
    role: "Entry Fragger",
    rank: "Faceit 10",
    region: "EU",
    description: "Looking for an aggressive entry fragger. Must handle pressure well.",
    compatibility: 94,
    voice: true,
    video: true,
    hasCoach: true
  },
  {
    id: 2,
    type: "lft",
    game: "valorant",
    team: null,
    role: "Controller",
    rank: "Immortal 3",
    region: "NA",
    description: "Controller main with IGL experience looking for serious team.",
    compatibility: 87,
    voice: true,
    video: false,
    hasCoach: false
  },
  {
    id: 3,
    type: "lfp",
    game: "apex",
    team: "Apex Predators",
    role: "Support",
    rank: "Master",
    region: "EU",
    description: "Need a solid Gibby/Lifeline for ranked grind and tournaments.",
    compatibility: 72,
    voice: true,
    video: true,
    hasCoach: true
  },
]

export function TeamFinder({ selectedGame }: TeamFinderProps) {
  const [filterType, setFilterType] = useState<string>("all")

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Find Your Squad</h2>
          <p className="text-muted-foreground text-sm">AI-powered matchmaking based on your playstyle.</p>
        </div>
        <Button>
          <Users className="w-4 h-4 mr-2" /> Create Post
        </Button>
      </div>

      <div className="space-y-4">
        {teamPosts.map((post, idx) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-card/50 backdrop-blur-md border border-border rounded-xl p-6 hover:border-primary/50 transition-all group relative overflow-hidden"
          >
            {/* Compatibility Score */}
            <div className="absolute top-4 right-4 flex flex-col items-end">
              <div className="flex items-center gap-1 text-sm font-bold">
                <Percent size={14} className="text-muted-foreground" />
                <span className={`text-lg ${post.compatibility > 90 ? 'text-green-500' : post.compatibility > 75 ? 'text-yellow-500' : 'text-muted-foreground'}`}>
                  {post.compatibility}% Match
                </span>
              </div>
              <div className="w-24 h-1 bg-secondary rounded-full mt-1">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${post.compatibility}%` }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className={`h-full rounded-full ${post.compatibility > 90 ? 'bg-green-500' : 'bg-yellow-500'}`}
                />
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg text-white shadow-lg ${post.game === 'cs2' ? 'bg-orange-500' : post.game === 'valorant' ? 'bg-red-500' : 'bg-purple-500'
                }`}>
                {post.game.substring(0, 2).toUpperCase()}
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-lg">{post.team || "Player"}</h3>
                  <Badge variant={post.type === 'lfp' ? "default" : "secondary"}>
                    {post.type.toUpperCase()}
                  </Badge>
                  {post.hasCoach && (
                    <Badge variant="outline" className="border-blue-500/50 text-blue-500">
                      <Shield size={10} className="mr-1" /> Coach Support
                    </Badge>
                  )}
                </div>

                <p className="text-foreground font-medium mb-1">{post.role} • {post.rank}</p>
                <p className="text-sm text-muted-foreground mb-4 max-w-xl">{post.description}</p>

                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  {post.voice && (
                    <span className="flex items-center gap-1 text-foreground"><Mic size={14} className="text-primary" /> Voice Required</span>
                  )}
                  {post.video && (
                    <span className="flex items-center gap-1 text-foreground"><Video size={14} className="text-primary" /> Video Interview</span>
                  )}
                  <span className="flex items-center gap-1"><Calendar size={14} /> Daily 20:00 CET</span>
                </div>
              </div>

              <div className="flex flex-col gap-2 min-w-[140px]">
                <Button className="w-full">
                  {post.type === 'lfp' ? 'Apply Now' : 'Invite to Team'}
                </Button>
                <Button variant="secondary" className="w-full">
                  Message
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
