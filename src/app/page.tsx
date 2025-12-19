"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FloatingBackground } from "./components/floating-background"
import { motion } from "framer-motion"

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
  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex flex-col items-center justify-center selection:bg-primary/30">
      <FloatingBackground />

      <nav className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-50">
        <div className="text-2xl font-bold tracking-tighter">GamerConnect</div>
        <div className="space-x-4">
          <Link href="/auth/signin">
            <Button variant="ghost">Sign In</Button>
          </Link>
          <Link href="/auth/signup">
            <Button>Get Started</Button>
          </Link>
        </div>
      </nav>

      <main className="relative z-10 text-center px-4 max-w-5xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm font-medium mb-6">
            The Ultimate Esports Hub
          </span>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
            LEVEL UP YOUR <br />
            <span className="text-primary">CAREER</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Find your dream team, book elite coaches, trade rare skins, and compete in major tournaments. All in one place.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/auth/signup">
              <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-lg shadow-primary/25 hover:scale-105 transition-transform">
                Join the Community
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full hover:scale-105 transition-transform backdrop-blur-sm">
                Explore Dashboard
              </Button>
            </Link>
          </div>
        </motion.div>

        <div className="pt-20 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-50">
          <div className="text-center">
            <div className="text-3xl font-bold text-white">500K+</div>
            <div className="text-sm">Active Players</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">$2M+</div>
            <div className="text-sm">Tournament Prizes</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">15K+</div>
            <div className="text-sm">Verified Coaches</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">24/7</div>
            <div className="text-sm">Live Support</div>
          </div>
        </div>
      </main>
    </div>
  )
}
