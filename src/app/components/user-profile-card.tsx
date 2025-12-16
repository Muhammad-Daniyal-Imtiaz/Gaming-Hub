"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Shield, Trophy, Star, Zap, Activity, CheckCircle2, Crown } from "lucide-react"

export function UserProfileCard() {
  const [isOnline, setIsOnline] = useState(true)

  // Simulated pulse effect for online status
  useEffect(() => {
    const interval = setInterval(() => {
      // Toggle online status logic or data fetching could go here
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const user = {
    name: "ProGamer_JD",
    avatar: "JD",
    mainGame: "CS2",
    rank: "Global Elite",
    coachStatus: "Available",
    skinValue: 12450,
    trustScore: 94,
    messagesUsed: 32,
    messagesLimit: 50,
    teams: ["Shadow Wolves", "Liquid Acad"],
    badges: [
      { id: 1, icon: Crown, color: "text-yellow-400", bg: "bg-yellow-400/20", label: "Premium" },
      { id: 2, icon: CheckCircle2, color: "text-blue-400", bg: "bg-blue-400/20", label: "Verified" },
    ],
    games: [
      { name: "CS2", level: 98, color: "bg-orange-500" },
      { name: "Valorant", level: 85, color: "bg-red-500" },
      { name: "Apex", level: 70, color: "bg-purple-500" },
    ]
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card/50 backdrop-blur-xl rounded-3xl border border-border/50 overflow-hidden shadow-2xl relative group"
    >
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-primary/30 via-purple-500/20 to-transparent" />
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 blur-3xl rounded-full" />

      <div className="p-6 relative">
        {/* Header Profile */}
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-4">
            <motion.div
              whileHover={{ scale: 1.05, rotate: 5 }}
              className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-primary to-purple-600 p-[2px] shadow-[0_0_30px_rgba(var(--primary),0.4)]"
            >
              <div className="w-full h-full rounded-2xl bg-card flex items-center justify-center text-3xl font-bold text-white relative overflow-hidden">
                {user.avatar}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/10" />
              </div>
            </motion.div>

            {/* Online Pulse */}
            <div className="absolute -bottom-1 -right-1">
              <span className="relative flex h-5 w-5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-5 w-5 bg-green-500 border-4 border-card"></span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-bold text-xl text-foreground">{user.name}</h3>
            {user.badges.map(badge => (
              <div key={badge.id} className={`${badge.bg} p-1 rounded-full`} title={badge.label}>
                <badge.icon size={12} className={badge.color} />
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 mb-6">
            <span className="px-2 py-0.5 rounded-md bg-orange-500/10 text-orange-500 text-xs font-bold border border-orange-500/20">
              {user.mainGame} • {user.rank}
            </span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-secondary/50 rounded-xl p-3 border border-border/50">
            <span className="text-[10px] text-muted-foreground uppercase font-bold">Trust Score</span>
            <div className="flex items-end gap-1 mt-1">
              <span className="text-xl font-bold text-green-500">{user.trustScore}%</span>
            </div>
            {/* Health Bar Style Trust */}
            <div className="w-full h-1.5 bg-background rounded-full mt-2 overflow-hidden flex gap-[1px]">
              {[...Array(10)].map((_, i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-sm ${i < Math.floor(user.trustScore / 10) ? 'bg-green-500' : 'bg-secondary'}`}
                />
              ))}
            </div>
          </div>

          <div className="bg-secondary/50 rounded-xl p-3 border border-border/50">
            <span className="text-[10px] text-muted-foreground uppercase font-bold">Inventory</span>
            <div className="flex items-end gap-1 mt-1">
              <span className="text-xl font-bold text-purple-400">${user.skinValue.toLocaleString()}</span>
            </div>
            <div className="mt-2 text-[10px] text-muted-foreground flex items-center">
              <Activity size={10} className="mr-1 text-green-500" /> +12% this week
            </div>
          </div>
        </div>

        {/* Game Proficiency */}
        <div className="mb-6 space-y-3">
          <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Proficiency</h4>
          {user.games.map((game, idx) => (
            <div key={idx} className="relative">
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium">{game.name}</span>
                <span className="text-muted-foreground">{game.level}/100</span>
              </div>
              <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${game.level}%` }}
                  transition={{ duration: 1, delay: 0.5 + idx * 0.1 }}
                  className={`h-full ${game.color} rounded-full relative`}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20" />
                </motion.div>
              </div>
            </div>
          ))}
        </div>

        {/* Achievements */}
        <div>
          <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Trophy Case</h4>
          <div className="flex gap-2 justify-center">
            {[1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5, scale: 1.1 }}
                className="w-12 h-12 rounded-xl bg-gradient-to-b from-secondary to-background border border-border flex items-center justify-center relative group"
              >
                <Trophy size={18} className={`text-yellow-${i === 1 ? '400' : '500/50'} drop-shadow-lg`} />
                <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex gap-2">
          <Button className="flex-1" variant="default">Profile</Button>
          <Button className="flex-1" variant="outline">Settings</Button>
        </div>
      </div>
    </motion.div>
  )
}
