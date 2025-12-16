"use client"

import { useState } from "react"
import type { GameType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface EventsTournamentsProps {
  selectedGame: GameType
}

const tournaments = [
  {
    id: 1,
    name: "Winter Championship 2024",
    game: "cs2",
    prizePool: 50000,
    currency: "USD",
    cryptoOption: true,
    participants: 128,
    registered: 96,
    date: "Dec 15-17, 2024",
    format: "5v5 Single Elimination",
    status: "Registration Open",
    featured: true,
  },
  {
    id: 2,
    name: "Valorant Masters Cup",
    game: "valorant",
    prizePool: 25000,
    currency: "USD",
    cryptoOption: true,
    participants: 64,
    registered: 48,
    date: "Dec 20-22, 2024",
    format: "5v5 Double Elimination",
    status: "Registration Open",
    featured: true,
  },
  {
    id: 3,
    name: "Battle Royale Showdown",
    game: "apex",
    prizePool: 15000,
    currency: "USD",
    cryptoOption: false,
    participants: 60,
    registered: 60,
    date: "Dec 10, 2024",
    format: "20 Teams - 3 Matches",
    status: "Full",
    featured: false,
  },
  {
    id: 4,
    name: "Fortnite Friday Finals",
    game: "fortnite",
    prizePool: 30000,
    currency: "USD",
    cryptoOption: true,
    participants: 100,
    registered: 87,
    date: "Dec 13, 2024",
    format: "Solo - Cash Cup",
    status: "Registration Open",
    featured: true,
  },
  {
    id: 5,
    name: "PUBG Continental Series",
    game: "pubg",
    prizePool: 40000,
    currency: "USD",
    cryptoOption: true,
    participants: 64,
    registered: 52,
    date: "Dec 18-19, 2024",
    format: "Squad - 16 Teams",
    status: "Registration Open",
    featured: false,
  },
  {
    id: 6,
    name: "Warzone Weekend Wars",
    game: "warzone",
    prizePool: 20000,
    currency: "USD",
    cryptoOption: false,
    participants: 150,
    registered: 120,
    date: "Dec 14, 2024",
    format: "Trios - Kill Race",
    status: "Registration Open",
    featured: false,
  },
  {
    id: 7,
    name: "Tekken World Tour Qualifier",
    game: "tekken",
    prizePool: 10000,
    currency: "USD",
    cryptoOption: true,
    participants: 32,
    registered: 28,
    date: "Dec 21-22, 2024",
    format: "1v1 Double Elimination",
    status: "Registration Open",
    featured: false,
  },
  {
    id: 8,
    name: "CS2 Major Qualifiers",
    game: "cs2",
    prizePool: 100000,
    currency: "USD",
    cryptoOption: true,
    participants: 256,
    registered: 200,
    date: "Dec 25-31, 2024",
    format: "5v5 Swiss System",
    status: "Registration Open",
    featured: true,
  },
]

const gameColors: Record<string, string> = {
  cs2: "#FF6B00",
  valorant: "#FA4454",
  pubg: "#F7B500",
  warzone: "#2A9FD6",
  fortnite: "#8A2BE2",
  apex: "#DC143C",
  tekken: "#FFC107",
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

export function EventsTournaments({ selectedGame }: EventsTournamentsProps) {
  const [showCreateEvent, setShowCreateEvent] = useState(false)
  const [viewMode, setViewMode] = useState<"grid" | "calendar">("grid")

  const filteredTournaments = selectedGame === "all" ? tournaments : tournaments.filter((t) => t.game === selectedGame)

  const featuredTournaments = filteredTournaments.filter((t) => t.featured)
  const regularTournaments = filteredTournaments.filter((t) => !t.featured)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Events & Tournaments</h2>
          <p className="text-muted-foreground">
            {filteredTournaments.length} tournament{filteredTournaments.length !== 1 ? "s" : ""} available • $
            {filteredTournaments.reduce((sum, t) => sum + t.prizePool, 0).toLocaleString()} in prizes
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex bg-secondary rounded-lg p-1">
            <button
              onClick={() => setViewMode("grid")}
              className={`px-3 py-1.5 rounded text-sm transition-all ${viewMode === "grid" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode("calendar")}
              className={`px-3 py-1.5 rounded text-sm transition-all ${viewMode === "calendar" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
            >
              Calendar
            </button>
          </div>
          <Button onClick={() => setShowCreateEvent(true)} className="shadow-lg shadow-primary/30">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Create Event
          </Button>
        </div>
      </div>

      {/* Tournament Grid */}
      {viewMode === "grid" && (
        <div className="space-y-8">
          {featuredTournaments.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <span className="text-yellow-500">⭐</span>
                Featured Tournaments
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {featuredTournaments.map((tournament) => (
                  <div
                    key={tournament.id}
                    className="bg-card rounded-xl border-2 border-primary/50 overflow-hidden hover:border-primary transition-all shadow-lg shadow-primary/20"
                  >
                    {/* Header Banner */}
                    <div
                      className="h-28 relative flex items-center justify-center"
                      style={{
                        background: `linear-gradient(135deg, ${gameColors[tournament.game]}60 0%, ${gameColors[tournament.game]}20 100%)`,
                        borderBottom: `3px solid ${gameColors[tournament.game]}`,
                      }}
                    >
                      <div className="absolute top-3 left-3">
                        <Badge
                          style={{
                            backgroundColor: tournament.status === "Full" ? "#EF4444" : "#22C55E",
                            color: "white",
                          }}
                          className="shadow-lg"
                        >
                          {tournament.status}
                        </Badge>
                      </div>
                      <div className="text-center">
                        <div className="text-4xl mb-1">🏆</div>
                        <Badge variant="outline" className="bg-background/50 backdrop-blur">
                          Featured
                        </Badge>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="font-bold text-foreground text-lg leading-tight mb-2">{tournament.name}</h3>
                          <div className="flex items-center gap-2">
                            <span
                              className="px-2 py-0.5 rounded text-xs font-medium"
                              style={{
                                backgroundColor: `${gameColors[tournament.game]}20`,
                                color: gameColors[tournament.game],
                              }}
                            >
                              {gameNames[tournament.game]}
                            </span>
                            <span className="text-xs text-muted-foreground">{tournament.format}</span>
                          </div>
                        </div>
                      </div>

                      {/* Prize Pool */}
                      <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg p-4 mb-4 border border-primary/20">
                        <div className="text-xs text-muted-foreground mb-1">Prize Pool</div>
                        <div className="flex items-center gap-2">
                          <span className="text-3xl font-bold text-foreground">
                            ${tournament.prizePool.toLocaleString()}
                          </span>
                          {tournament.cryptoOption && (
                            <Badge variant="outline" className="text-xs">
                              ₿ Crypto
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* Registration Progress */}
                      <div className="mb-4">
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-muted-foreground">Participants</span>
                          <span className="text-foreground font-medium">
                            {tournament.registered}/{tournament.participants}
                          </span>
                        </div>
                        <div className="h-2.5 bg-secondary rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${(tournament.registered / tournament.participants) * 100}%`,
                              background: `linear-gradient(90deg, ${gameColors[tournament.game]} 0%, ${gameColors[tournament.game]}80 100%)`,
                            }}
                          />
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                          {tournament.date}
                        </div>
                        <Button
                          size="sm"
                          disabled={tournament.status === "Full"}
                          style={
                            tournament.status !== "Full" ? { backgroundColor: gameColors[tournament.game] } : undefined
                          }
                          className="shadow-lg"
                        >
                          {tournament.status === "Full" ? "Full" : "Register Now"}
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {regularTournaments.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">All Tournaments</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {regularTournaments.map((tournament) => (
                  <div
                    key={tournament.id}
                    className="bg-card rounded-xl border border-border overflow-hidden hover:border-primary/50 transition-all hover:shadow-lg"
                  >
                    {/* Header Banner */}
                    <div
                      className="h-24 relative flex items-center justify-center"
                      style={{
                        background: `linear-gradient(135deg, ${gameColors[tournament.game]}40 0%, transparent 100%)`,
                        borderBottom: `2px solid ${gameColors[tournament.game]}`,
                      }}
                    >
                      <div className="absolute top-3 left-3">
                        <Badge
                          style={{
                            backgroundColor: tournament.status === "Full" ? "#EF4444" : "#22C55E",
                            color: "white",
                          }}
                        >
                          {tournament.status}
                        </Badge>
                      </div>
                      <div className="text-3xl">🏆</div>
                    </div>

                    {/* Content */}
                    <div className="p-4">
                      <h3 className="font-bold text-foreground mb-2 leading-tight">{tournament.name}</h3>
                      <div className="flex items-center gap-2 mb-3">
                        <span
                          className="px-2 py-0.5 rounded text-xs font-medium"
                          style={{
                            backgroundColor: `${gameColors[tournament.game]}20`,
                            color: gameColors[tournament.game],
                          }}
                        >
                          {gameNames[tournament.game]}
                        </span>
                        <span className="text-xs text-muted-foreground">{tournament.format}</span>
                      </div>

                      {/* Prize Pool */}
                      <div className="bg-secondary/50 rounded-lg p-3 mb-3">
                        <div className="text-xs text-muted-foreground mb-1">Prize Pool</div>
                        <div className="text-xl font-bold text-foreground">
                          ${tournament.prizePool.toLocaleString()}
                        </div>
                      </div>

                      {/* Registration Progress */}
                      <div className="mb-3">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-muted-foreground">Registered</span>
                          <span className="text-foreground">
                            {tournament.registered}/{tournament.participants}
                          </span>
                        </div>
                        <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${(tournament.registered / tournament.participants) * 100}%`,
                              backgroundColor: gameColors[tournament.game],
                            }}
                          />
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-3 border-t border-border">
                        <div className="text-xs text-muted-foreground">{tournament.date}</div>
                        <Button
                          size="sm"
                          disabled={tournament.status === "Full"}
                          style={
                            tournament.status !== "Full" ? { backgroundColor: gameColors[tournament.game] } : undefined
                          }
                        >
                          {tournament.status === "Full" ? "Full" : "Join"}
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Calendar View */}
      {viewMode === "calendar" && (
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="text-center text-muted-foreground mb-6">
            <h3 className="text-lg font-semibold text-foreground mb-2">December 2024</h3>
          </div>
          <div className="grid grid-cols-7 gap-1">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="text-center text-xs text-muted-foreground py-2">
                {day}
              </div>
            ))}
            {Array.from({ length: 35 }, (_, i) => {
              const dayNum = i - 0
              const isEvent = [10, 15, 16, 17, 20, 21, 22].includes(dayNum)
              return (
                <div
                  key={i}
                  className={`aspect-square flex items-center justify-center rounded-lg text-sm ${
                    dayNum > 0 && dayNum <= 31
                      ? isEvent
                        ? "bg-primary/20 text-primary font-medium cursor-pointer hover:bg-primary/30"
                        : "text-foreground hover:bg-secondary cursor-pointer"
                      : "text-muted-foreground/30"
                  }`}
                >
                  {dayNum > 0 && dayNum <= 31 ? dayNum : ""}
                </div>
              )
            })}
          </div>
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-3 h-3 bg-primary/20 rounded" />
              <span>Event scheduled</span>
            </div>
          </div>
        </div>
      )}

      {/* Create Event Modal */}
      {showCreateEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-card rounded-2xl border border-border p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-foreground">Create Event</h3>
              <button onClick={() => setShowCreateEvent(false)} className="text-muted-foreground hover:text-foreground">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Event Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground"
                  placeholder="Enter event name"
                />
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

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Prize Pool</label>
                  <input
                    type="number"
                    className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground"
                    placeholder="$0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Currency</label>
                  <select className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground">
                    <option value="usd">USD ($)</option>
                    <option value="eur">EUR (€)</option>
                    <option value="btc">BTC (₿)</option>
                    <option value="eth">ETH (Ξ)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Date & Time</label>
                <input
                  type="datetime-local"
                  className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground"
                />
              </div>

              <Button className="w-full">Create Event</Button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
