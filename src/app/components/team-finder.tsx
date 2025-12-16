"use client"

import { useState } from "react"
import type { GameType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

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
    language: "English",
    schedule: "Evenings (19:00-23:00 CET)",
    description:
      "Looking for an aggressive entry fragger for our ESEA Main team. Must have good comms and willingness to improve.",
    posted: "2 hours ago",
    applicants: 12,
  },
  {
    id: 2,
    type: "lfp",
    game: "valorant",
    team: "Phoenix Rising",
    role: "IGL",
    rank: "Immortal 3",
    region: "NA",
    language: "English",
    schedule: "Weekends",
    description:
      "Pro team seeking experienced IGL for VCT qualifiers. Previous tournament experience required. Must have deep agent pool.",
    posted: "5 hours ago",
    applicants: 8,
  },
  {
    id: 3,
    type: "lft",
    game: "apex",
    team: null,
    role: "Support",
    rank: "Master",
    region: "EU",
    language: "German/English",
    schedule: "Flexible",
    description:
      "Master Gibraltar main looking for competitive team. 2000+ hours, mic required. Can also play Caustic.",
    posted: "1 hour ago",
    applicants: 0,
  },
  {
    id: 4,
    type: "lfp",
    game: "cs2",
    team: "Titan Esports",
    role: "AWPer",
    rank: "Global Elite",
    region: "NA",
    language: "English",
    schedule: "Daily 20:00-24:00 EST",
    description:
      "Semi-pro team needs consistent AWPer. Must have experience in ESEA Advanced or higher. Team practices 5x/week.",
    posted: "3 hours ago",
    applicants: 15,
  },
  {
    id: 5,
    type: "lft",
    game: "valorant",
    team: null,
    role: "Duelist",
    rank: "Radiant",
    region: "NA",
    language: "English/Spanish",
    schedule: "Evenings & Weekends",
    description: "Radiant Jett/Raze main. Former T2 player looking for serious tournament team. 4K hours, great aim.",
    posted: "30 minutes ago",
    applicants: 0,
  },
  {
    id: 6,
    type: "lft",
    game: "warzone",
    team: "Battle Royale Kings",
    role: "IGL",
    rank: "Top 500",
    region: "EU",
    language: "English",
    schedule: "Weekends (Tournaments)",
    description: "Tournament-focused squad needs strategic IGL. Must have tournament wins. Prize money split evenly.",
    posted: "6 hours ago",
    applicants: 7,
  },
  {
    id: 7,
    type: "lft",
    game: "fortnite",
    team: null,
    role: "Flex",
    rank: "Champion League",
    region: "NA",
    language: "English",
    schedule: "Daily",
    description:
      "Mechanically skilled player looking for trio. Strong in all aspects - building, editing, aim. Cash cup experience.",
    posted: "4 hours ago",
    applicants: 0,
  },
  {
    id: 8,
    type: "lft",
    game: "pubg",
    team: "Squad Alpha",
    role: "Sniper",
    rank: "Top 100",
    region: "ASIA",
    language: "English/Korean",
    schedule: "Evenings APAC",
    description:
      "Competitive squad looking for long-range specialist. Must have good positioning sense and comms. Tournament ready.",
    posted: "8 hours ago",
    applicants: 5,
  },
  {
    id: 9,
    type: "lft",
    game: "apex",
    team: null,
    role: "Fragger",
    rank: "Predator",
    region: "NA",
    language: "English",
    schedule: "Full-time",
    description:
      "Former ALGS player. Wraith/Horizon main. Looking for serious team to compete in upcoming split. Multiple tournament wins.",
    posted: "1 hour ago",
    applicants: 0,
  },
  {
    id: 10,
    type: "lfp",
    game: "valorant",
    team: "Elite Gaming",
    role: "Controller",
    rank: "Immortal 2",
    region: "EU",
    language: "English/French",
    schedule: "Mon-Fri 18:00-22:00",
    description:
      "Looking for Omen/Astra main. Must know all smokes and lineups. Team has coach and analyst. Scrim schedule set.",
    posted: "2 hours ago",
    applicants: 11,
  },
  {
    id: 11,
    type: "lfp",
    game: "cs2",
    team: null,
    role: "Lurker",
    rank: "Faceit 9",
    region: "EU",
    language: "English/Russian",
    schedule: "Evenings",
    description:
      "Experienced lurker with high game sense. Good at clutches and late-round situations. 5K hours, looking for serious team.",
    posted: "5 hours ago",
    applicants: 0,
  },
  {
    id: 12,
    type: "lfp",
    game: "tekken",
    team: "FGC Warriors",
    role: "Player",
    rank: "Tekken King",
    region: "NA",
    language: "English",
    schedule: "Tournament based",
    description:
      "Looking for dedicated Tekken players for team battles and crew battles. Must know frame data. Active in FGC community.",
    posted: "7 hours ago",
    applicants: 4,
  },
]

const roles = ["Entry Fragger", "Support", "Sniper", "IGL", "Lurker", "Flex", "Duelist", "Controller"]
const regions = ["EU", "NA", "ASIA", "OCE", "SA"]

const gameColors: Record<string, string> = {
  cs2: "#FF6B00",
  valorant: "#FA4454",
  pubg: "#F7B500",
  warzone: "#2A9FD6",
  fortnite: "#8A2BE2",
  apex: "#DC143C",
  tekken: "#000000",
}

const gameNames: Record<string, string> = {
  cs2: "CS2",
  valorant: "Valorant",
  pubg: "PUBG",
  warzone: "Warzone",
  fortnite: "Fortnite",
  apex: "Apex",
  tekken: "Tekken",
}

export function TeamFinder({ selectedGame }: TeamFinderProps) {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [filterRole, setFilterRole] = useState<string>("all")
  const [filterType, setFilterType] = useState<string>("all")

  const filteredPosts = teamPosts.filter((post) => {
    if (selectedGame !== "all" && post.game !== selectedGame) return false
    if (filterRole !== "all" && post.role !== filterRole) return false
    if (filterType !== "all" && post.type !== filterType) return false
    return true
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Team Finder</h2>
          <p className="text-muted-foreground">
            {filteredPosts.length} post{filteredPosts.length !== 1 ? "s" : ""} found
          </p>
        </div>
        <Button onClick={() => setShowCreateForm(true)} className="shadow-lg shadow-primary/30">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Create Team Post
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="px-4 py-2 bg-card border border-border rounded-lg text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="all">All Types</option>
          <option value="lfp">Looking for Players</option>
          <option value="lft">Looking for Team</option>
        </select>
        <select
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
          className="px-4 py-2 bg-card border border-border rounded-lg text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="all">All Roles</option>
          {roles.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
        {regions.map((region) => (
          <Badge
            key={region}
            variant="secondary"
            className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            {region}
          </Badge>
        ))}
      </div>

      {/* Posts Feed */}
      <div className="space-y-4">
        {filteredPosts.map((post) => (
          <div
            key={post.id}
            className="bg-card rounded-xl border border-border p-5 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10"
          >
            <div className="flex flex-wrap items-start gap-4">
              {/* Game Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg flex-shrink-0"
                style={{
                  backgroundColor: gameColors[post.game],
                  boxShadow: `0 0 20px ${gameColors[post.game]}50`,
                }}
              >
                {gameNames[post.game]?.slice(0, 2)}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <Badge
                    variant={post.type === "lfp" ? "default" : "secondary"}
                    className={post.type === "lfp" ? "shadow-sm shadow-primary/50" : ""}
                  >
                    {post.type === "lfp" ? "🔍 Looking for Players" : "👤 Looking for Team"}
                  </Badge>
                  <span
                    className="px-2 py-0.5 rounded text-xs font-medium"
                    style={{
                      backgroundColor: `${gameColors[post.game]}20`,
                      color: gameColors[post.game],
                    }}
                  >
                    {post.rank}
                  </span>
                </div>

                <h3 className="font-semibold text-foreground text-lg">
                  {post.team || "Player"} · {post.role}
                </h3>
                <p className="text-muted-foreground text-sm mt-1 leading-relaxed">{post.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-secondary rounded text-xs text-secondary-foreground">
                    🌍 {post.region}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-secondary rounded text-xs text-secondary-foreground">
                    💬 {post.language}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-secondary rounded text-xs text-secondary-foreground">
                    🕐 {post.schedule}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col items-end gap-2 flex-shrink-0">
                <span className="text-xs text-muted-foreground">{post.posted}</span>
                {post.type === "lfp" && (
                  <span className="text-xs text-primary font-medium">{post.applicants} applicants</span>
                )}
                <Button size="sm" className="mt-2">
                  {post.type === "lfp" ? "Apply Now" : "Invite"}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Form Overlay */}
      {showCreateForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-card rounded-2xl border border-border p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-foreground">Create Team Post</h3>
              <button onClick={() => setShowCreateForm(false)} className="text-muted-foreground hover:text-foreground">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Post Type</label>
                <div className="flex gap-2">
                  <button type="button" className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg">
                    Looking for Players
                  </button>
                  <button type="button" className="flex-1 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg">
                    Looking for Team
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Game</label>
                <select className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground">
                  {Object.entries(gameNames).map(([id, name]) => (
                    <option key={id} value={id}>
                      {name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Role Needed</label>
                <select className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground">
                  {roles.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Description</label>
                <textarea
                  className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground resize-none"
                  rows={3}
                  placeholder="Describe what you're looking for..."
                />
              </div>

              <Button className="w-full">Post</Button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
