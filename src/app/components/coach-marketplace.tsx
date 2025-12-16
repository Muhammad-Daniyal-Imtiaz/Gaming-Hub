"use client"

import { useState } from "react"
import type { GameType } from "@/app/page"
import { Button } from "@/components/ui/button"

interface CoachMarketplaceProps {
  selectedGame: GameType
}

const pricingTiers = [
  {
    name: "Basic",
    price: 5,
    messages: 16,
    listings: 3,
    popular: false,
    features: ["16 messages/month", "3 active listings", "Basic support", "Public profile"],
  },
  {
    name: "Standard",
    price: 10,
    messages: 30,
    listings: 5,
    popular: false,
    features: ["30 messages/month", "5 active listings", "Priority support", "Featured profile"],
  },
  {
    name: "Pro",
    price: 15,
    messages: 50,
    listings: 10,
    popular: true,
    features: ["50 messages/month", "10 active listings", "24/7 support", "Top search ranking", "Custom branding"],
  },
  {
    name: "Elite",
    price: 20,
    messages: 100,
    listings: 20,
    popular: false,
    features: ["100 messages/month", "20 active listings", "Dedicated manager", "VIP badge", "Revenue sharing"],
  },
]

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
  },
  {
    id: 3,
    name: "BattleKing",
    game: "pubg",
    rank: "Top 100",
    rating: 4.7,
    reviews: 156,
    hourlyRate: 20,
    available: false,
    speciality: "Survival Tactics",
    avatar: "BK",
    languages: ["English", "Korean"],
    experience: "3+ years",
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
  },
  {
    id: 6,
    name: "WarzoneLegend",
    game: "warzone",
    rank: "Top 500",
    rating: 4.8,
    reviews: 267,
    hourlyRate: 26,
    available: true,
    speciality: "Movement & Rotation",
    avatar: "WL",
    languages: ["English"],
    experience: "4+ years",
  },
  {
    id: 7,
    name: "BuildMaster",
    game: "fortnite",
    rank: "Champion League",
    rating: 4.7,
    reviews: 334,
    hourlyRate: 24,
    available: false,
    speciality: "Building & Editing",
    avatar: "BM",
    languages: ["English", "French"],
    experience: "5+ years",
  },
  {
    id: 8,
    name: "ApexPredator",
    game: "apex",
    rank: "Predator",
    rating: 4.9,
    reviews: 298,
    hourlyRate: 32,
    available: true,
    speciality: "Movement Tech",
    avatar: "AP",
    languages: ["English"],
    experience: "4+ years",
  },
  {
    id: 9,
    name: "TekkenSensei",
    game: "tekken",
    rank: "Tekken God Prime",
    rating: 4.8,
    reviews: 187,
    hourlyRate: 27,
    available: true,
    speciality: "Frame Data & Combos",
    avatar: "TS",
    languages: ["English", "Japanese"],
    experience: "7+ years",
  },
]

const gameColors: Record<string, string> = {
  cs2: "#FF6B00",
  valorant: "#FA4454",
  pubg: "#F7B500",
  warzone: "#2A9FD6",
  fortnite: "#8A2BE2",
  apex: "#DC143C",
  tekken: "#B8860B",
  lol: "#C89B3C",
  dota: "#AF1F28",
  rocket: "#0074E4",
  fifa: "#00A652",
  cricket: "#1E88E5",
  football: "#4CAF50",
  tabletennis: "#FF6B35",
  basketball: "#FF6F00",
  badminton: "#00BCD4",
  volleyball: "#FFA726",
  tennis: "#76FF03",
  boxing: "#DC143C",
  swimming: "#2196F3",
  chess: "#795548",
}

export function CoachMarketplace({ selectedGame }: CoachMarketplaceProps) {
  const [hoveredTier, setHoveredTier] = useState<string | null>(null)
  const [showCalendar, setShowCalendar] = useState<number | null>(null)

  const filteredCoaches = selectedGame === "all" ? coaches : coaches.filter((c) => c.game === selectedGame)

  return (
    <div className="space-y-8">
      {/* Pricing Tiers */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-6">Coaching Plans</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pricingTiers.map((tier) => (
            <div
              key={tier.name}
              onMouseEnter={() => setHoveredTier(tier.name)}
              onMouseLeave={() => setHoveredTier(null)}
              className={`relative rounded-2xl border-2 p-6 transition-all duration-300 ${
                tier.popular
                  ? "border-primary bg-primary/5 shadow-lg shadow-primary/20"
                  : "border-border bg-card hover:border-primary/50"
              } ${hoveredTier === tier.name ? "scale-105" : ""}`}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full animate-pulse-glow">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-lg font-semibold text-foreground">{tier.name}</h3>
                <div className="mt-2">
                  <span className="text-4xl font-bold text-foreground">${tier.price}</span>
                  <span className="text-muted-foreground">/mo</span>
                </div>
              </div>

              {/* Ammo Counter Style Message Limit */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-muted-foreground font-mono">MESSAGES</span>
                  <span className="text-xs text-primary font-mono">{tier.messages}/mo</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden relative">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full transition-all duration-500"
                    style={{ width: `${(tier.messages / 100) * 100}%` }}
                  />
                  <div className="absolute inset-0 flex items-center">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <div key={i} className="flex-1 h-full border-r border-background/20" />
                    ))}
                  </div>
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <svg className="w-4 h-4 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${tier.popular ? "shadow-lg shadow-primary/30" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}
                variant={tier.popular ? "default" : "secondary"}
              >
                Get Started
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Coach Listings */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Available Coaches</h2>
            <p className="text-muted-foreground text-sm">
              {filteredCoaches.length} coach{filteredCoaches.length !== 1 ? "es" : ""} available
            </p>
          </div>
          <Button variant="outline">View All</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCoaches.map((coach) => (
            <div
              key={coach.id}
              className="bg-card rounded-xl border border-border p-5 hover:border-primary/50 transition-all group relative overflow-hidden"
              onMouseEnter={() => setShowCalendar(coach.id)}
              onMouseLeave={() => setShowCalendar(null)}
            >
              <div
                className="absolute top-0 right-0 w-32 h-32 opacity-10 blur-3xl"
                style={{ backgroundColor: gameColors[coach.game] }}
              />

              <div className="flex items-start gap-4 relative z-10">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center font-bold text-white shadow-lg"
                  style={{
                    backgroundColor: gameColors[coach.game],
                    boxShadow: `0 0 20px ${gameColors[coach.game]}50`,
                  }}
                >
                  {coach.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-foreground">{coach.name}</h3>
                    {coach.available && (
                      <span className="flex items-center gap-1 text-xs text-green-500">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse-glow" />
                        Online
                      </span>
                    )}
                  </div>
                  <div
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium mt-1"
                    style={{
                      backgroundColor: `${gameColors[coach.game]}20`,
                      color: gameColors[coach.game],
                    }}
                  >
                    {coach.rank}
                  </div>
                </div>
              </div>

              {showCalendar === coach.id && coach.available && (
                <div className="absolute inset-0 bg-card/95 backdrop-blur-sm z-20 p-5 flex flex-col justify-center items-center border border-primary/50 rounded-xl">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Available Times</h4>
                  <div className="grid grid-cols-3 gap-2 w-full">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].slice(0, 6).map((day) => (
                      <button
                        key={day}
                        className="px-2 py-1.5 bg-primary/20 hover:bg-primary/30 rounded text-xs text-primary transition-colors"
                      >
                        {day}
                        <div className="text-[10px] text-muted-foreground">18:00</div>
                      </button>
                    ))}
                  </div>
                  <Button size="sm" className="mt-4 w-full">
                    Book Session
                  </Button>
                </div>
              )}

              <div className="mt-4 pt-4 border-t border-border relative z-10">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">{coach.speciality}</span>
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-500">★</span>
                    <span className="text-foreground font-medium">{coach.rating}</span>
                    <span className="text-muted-foreground text-xs">({coach.reviews})</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mb-3">
                  {coach.languages.map((lang) => (
                    <span key={lang} className="text-[10px] px-2 py-0.5 bg-secondary rounded text-muted-foreground">
                      {lang}
                    </span>
                  ))}
                  <span className="text-[10px] px-2 py-0.5 bg-secondary rounded text-muted-foreground">
                    {coach.experience}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-foreground font-bold text-lg">
                    ${coach.hourlyRate}
                    <span className="text-sm text-muted-foreground font-normal">/hr</span>
                  </div>
                  <Button size="sm" disabled={!coach.available}>
                    {coach.available ? "Book Now" : "Unavailable"}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
