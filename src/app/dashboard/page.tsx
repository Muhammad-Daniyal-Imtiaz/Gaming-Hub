"use client"

import { useState } from "react"
import { Navbar } from "@/app/components/navbar"
import { HeroSection } from "@/app/components/hero-section"
import { GameSelector } from "@/app/components/game-selector"
import { CoachMarketplace } from "@/app/components/coach-marketplace"
import { TeamFinder } from "@/app/components/team-finder"
import { SkinTrading } from "@/app/components/skin-trading"
import { EventsTournaments } from "@/app/components/events-tournaments"
import { UserProfileCard } from "@/app/components/user-profile-card"
import { CreatePostModal } from "@/app/components/create-post-modal"
import { FloatingBackground } from "@/app/components/floating-background"
import { DashboardSidebar } from "@/app/components/layout/dashboard-sidebar"
import { LiveStats } from "@/app/components/dashboard/live-stats"
import { motion, AnimatePresence } from "framer-motion"
import type { GameType } from "@/app/page"

export default function Dashboard() {
    const [selectedGame, setSelectedGame] = useState<GameType>("all")
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [activeSection, setActiveSection] = useState<string>("coach")
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    return (
        <div className="min-h-screen bg-background relative overflow-x-hidden selection:bg-primary/30">
            <FloatingBackground />

            <Navbar
                activeSection={activeSection}
                setActiveSection={setActiveSection}
                isMobileMenuOpen={isMobileMenuOpen}
                setIsMobileMenuOpen={setIsMobileMenuOpen}
            />

            <DashboardSidebar
                activeSection={activeSection}
                setActiveSection={setActiveSection}
                isCollapsed={isSidebarCollapsed}
                setIsCollapsed={setIsSidebarCollapsed}
            />

            <main
                className={`relative z-10 pt-20 pb-10 px-4 sm:px-6 transition-all duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] ${isSidebarCollapsed ? 'md:ml-20' : 'md:ml-[280px]'
                    }`}
            >
                <div className="max-w-[1600px] mx-auto space-y-8">

                    {/* Top Section: Hero & Stats */}
                    <div className="space-y-6">
                        <div className="rounded-3xl overflow-hidden shadow-2xl border border-border/50">
                            <HeroSection />
                        </div>
                        <LiveStats />
                    </div>

                    <GameSelector selectedGame={selectedGame} onSelectGame={setSelectedGame} />

                    {/* Main Dashboard Grid */}
                    <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">

                        {/* Content Area */}
                        <div className="xl:col-span-3 space-y-6">
                            {/* Dynamic Content Rendering with Animations could be added here */}
                            <div className="bg-card/30 backdrop-blur-sm rounded-3xl border border-border/50 p-6 min-h-[500px]">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={activeSection}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        {activeSection === "coach" && <CoachMarketplace selectedGame={selectedGame} />}
                                        {activeSection === "team" && <TeamFinder selectedGame={selectedGame} />}
                                        {activeSection === "skins" && <SkinTrading selectedGame={selectedGame} />}
                                        {activeSection === "events" && <EventsTournaments selectedGame={selectedGame} />}
                                        {activeSection === "dashboard" && (
                                            <div className="flex flex-col items-center justify-center p-20 text-muted-foreground">
                                                <h2 className="text-2xl font-bold mb-4">Dashboard Overview</h2>
                                                <p>Welcome to your personal gaming command center.</p>
                                            </div>
                                        )}
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Right Sidebar Area (Profile & Widgets) */}
                        <div className="space-y-6 sticky top-24 h-fit">
                            <UserProfileCard />

                            {/* Promo / Ad Placeholder */}
                            <div className="rounded-2xl bg-gradient-to-br from-primary/20 to-purple-500/20 border border-primary/20 p-6 relative overflow-hidden group hover:scale-[1.02] transition-transform shadow-lg">
                                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <h3 className="font-bold text-lg mb-2 relative z-10">Pro Coaching</h3>
                                <p className="text-sm text-muted-foreground mb-4 relative z-10">Get 1-on-1 sessions with top players from your favorite teams.</p>
                                <button className="w-full py-2 bg-primary text-primary-foreground rounded-xl font-bold hover:shadow-lg hover:shadow-primary/50 transition-all relative z-10">
                                    Book Now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Floating Create Post Button */}
            <button
                onClick={() => setIsModalOpen(true)}
                className="fixed bottom-8 right-8 w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(var(--primary),0.5)] hover:scale-110 hover:rotate-90 transition-all duration-300 z-50 group"
                aria-label="Create new post"
            >
                <div className="absolute inset-0 rounded-full border-2 border-white/20 animate-ping opacity-20" />
                <svg className="w-8 h-8 group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                </svg>
            </button>

            <CreatePostModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    )
}
