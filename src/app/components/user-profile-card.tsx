"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

export function UserProfileCard() {
  const [resetTime, setResetTime] = useState({ days: 12, hours: 8, minutes: 34 })

  useEffect(() => {
    const timer = setInterval(() => {
      setResetTime((prev) => {
        if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1 }
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59 }
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59 }
        }
        return prev
      })
    }, 60000)
    return () => clearInterval(timer)
  }, [])

  const user = {
    name: "ProGamer_JD",
    avatar: "JD",
    mainGame: "cs2",
    rank: "Global Elite",
    coachStatus: "Available",
    skinValue: 12450,
    trustScore: 94,
    messagesUsed: 32,
    messagesLimit: 50,
    teams: ["Shadow Wolves", "Team Liquid Academy"],
  }

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/20 to-accent/20 p-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-xl bg-primary flex items-center justify-center text-xl font-bold text-primary-foreground border-2 border-primary shadow-lg shadow-primary/30">
            {user.avatar}
          </div>
          <div>
            <h3 className="font-bold text-foreground text-lg">{user.name}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#FF6B00]/20 text-[#FF6B00] rounded text-xs font-medium">
                🎯 {user.rank}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* Coaching Status */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Coaching Status</span>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse-glow" />
            <span className="text-sm text-green-500 font-medium">{user.coachStatus}</span>
          </div>
        </div>

        {/* Trust Score - Health Bar Style */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Trust Score</span>
            <span className="text-sm font-bold text-foreground">{user.trustScore}/100</span>
          </div>
          <div className="h-3 bg-secondary rounded-full overflow-hidden relative">
            <div
              className="h-full rounded-full transition-all bg-gradient-to-r from-green-500 to-green-400"
              style={{ width: `${user.trustScore}%` }}
            />
            {/* Health bar segments */}
            <div className="absolute inset-0 flex">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="flex-1 border-r border-card/30" />
              ))}
            </div>
          </div>
        </div>

        {/* Message Limits - Ammo Counter Style */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground font-mono">MESSAGES</span>
            <span className="text-sm font-mono text-primary">
              {user.messagesUsed}/{user.messagesLimit}
            </span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all"
              style={{ width: `${(user.messagesUsed / user.messagesLimit) * 100}%` }}
            />
          </div>
          <div className="flex justify-between mt-2 text-xs text-muted-foreground">
            <span>{user.messagesLimit - user.messagesUsed} remaining</span>
            <span>
              Resets in {resetTime.days}d {resetTime.hours}h
            </span>
          </div>
        </div>

        {/* Skin Inventory Value */}
        <div className="bg-secondary/50 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">💎 Skin Inventory</span>
            <span className="font-bold text-foreground">${user.skinValue.toLocaleString()}</span>
          </div>
        </div>

        {/* Teams */}
        <div>
          <h4 className="text-sm text-muted-foreground mb-2">Team History</h4>
          <div className="space-y-2">
            {user.teams.map((team, idx) => (
              <div key={idx} className="flex items-center gap-2 px-3 py-2 bg-secondary rounded-lg">
                <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                  {team
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </div>
                <span className="text-sm text-foreground">{team}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <h4 className="text-sm text-muted-foreground mb-2">Achievements</h4>
          <div className="flex flex-wrap gap-2">
            <div
              className="w-10 h-10 rounded-lg bg-yellow-500/20 flex items-center justify-center"
              title="100 Headshots"
            >
              🎯
            </div>
            <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center" title="Knife Master">
              🔪
            </div>
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center" title="Top Trader">
              💎
            </div>
            <div
              className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center"
              title="Tournament Winner"
            >
              🏆
            </div>
          </div>
        </div>

        <Button className="w-full bg-transparent" variant="outline">
          Edit Profile
        </Button>
      </div>
    </div>
  )
}
