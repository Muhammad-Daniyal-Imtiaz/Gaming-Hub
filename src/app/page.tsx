"use client"

import { useState } from "react"
import { Navbar } from "./components/navbar"
import { HeroSection } from "./components/hero-section"
import { GameSelector } from "./components/game-selector"
import { CoachMarketplace } from "./components/coach-marketplace"
import { TeamFinder } from "./components/team-finder"
import { SkinTrading } from "./components/skin-trading"
import { EventsTournaments } from "./components/events-tournaments"
import { UserProfileCard } from "./components/user-profile-card"
import { CreatePostModal } from "./components/create-post-modal"
import { FloatingBackground } from "./components/floating-background"

export type GameType =
  | "cs2"
  | "valorant"
  | "pubg"
  | "warzone"
  | "fortnite"
  | "apex"
  | "tekken"
  | "fifa"
  | "lol"
  | "dota2"
  | "rocketleague"
  | "cricket"
  | "football"
  | "tabletennis"
  | "basketball"
  | "badminton"
  | "volleyball"
  | "tennis"
  | "boxing"
  | "swimming"
  | "chess"
  | "all"

export default function Home() {
  const [selectedGame, setSelectedGame] = useState<GameType>("all")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<"coach" | "team" | "skins" | "events">("coach")

  const tabs = [
    { id: "coach", label: "Coach Marketplace" },
    { id: "team", label: "Team Finder" },
    { id: "skins", label: "Skin Trading" },
    { id: "events", label: "Events & Tournaments" },
  ]

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      <FloatingBackground />

      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      <main className="relative z-10">
        <HeroSection />

        <section className="relative z-20 -mt-8">
          <div className="container mx-auto px-4 py-8">
            <GameSelector selectedGame={selectedGame} onSelectGame={setSelectedGame} />

            {/* Dashboard Tabs */}
            <div className="flex flex-wrap gap-2 mb-8 mt-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveSection(tab.id as typeof activeSection)}
                  className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-medium transition-all duration-300 text-sm sm:text-base ${
                    activeSection === tab.id
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                      : "bg-card text-card-foreground hover:bg-secondary border border-border"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Main Section - 3 columns */}
              <div className="lg:col-span-3 space-y-8">
                {activeSection === "coach" && <CoachMarketplace selectedGame={selectedGame} />}
                {activeSection === "team" && <TeamFinder selectedGame={selectedGame} />}
                {activeSection === "skins" && <SkinTrading selectedGame={selectedGame} />}
                {activeSection === "events" && <EventsTournaments selectedGame={selectedGame} />}
              </div>

              {/* Sidebar - 1 column */}
              <div className="space-y-6">
                <UserProfileCard />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Create Post Button */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/40 hover:scale-110 transition-transform z-50"
        aria-label="Create new post"
      >
        <svg className="w-6 h-6 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </button>

      <CreatePostModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}
