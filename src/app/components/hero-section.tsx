"use client"

import { GameImageCarousel } from "./game-image-carousel"

export function HeroSection() {
  const stats = [
    { label: "Active Players", value: "125K+", icon: "users" },
    { label: "Pro Coaches", value: "2,400+", icon: "target" },
    { label: "Daily Trades", value: "8,500+", icon: "diamond" },
    { label: "Tournaments", value: "340+", icon: "trophy" },
  ]

  const getIcon = (icon: string) => {
    switch (icon) {
      case "users":
        return (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
        )
      case "target":
        return (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
        )
      case "diamond":
        return (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
            />
          </svg>
        )
      case "trophy":
        return (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
            />
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <section className="relative min-h-[calc(100vh-4rem)] mt-0">
      <GameImageCarousel />

      <div className="container mx-auto px-4 relative z-10 h-full flex flex-col justify-center py-16 pt-20">
        <div className="text-center max-w-4xl mx-auto mb-12">
          {/* Online Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-background/40 backdrop-blur-md rounded-full mb-8 border border-primary/30">
            <div className="relative">
              <div className="w-2.5 h-2.5 bg-green-500 rounded-full" />
              <div className="absolute inset-0 w-2.5 h-2.5 bg-green-500 rounded-full animate-ping" />
            </div>
            <span className="text-sm text-foreground font-medium">2,847 gamers online now</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 text-balance leading-tight">
            Your Ultimate{" "}
            <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] animate-[gradient-shift_3s_ease-in-out_infinite]">
                Gaming Hub
              </span>
              {/* Glow Effect */}
              <span className="absolute inset-0 text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary blur-2xl opacity-50 bg-[length:200%_auto] animate-[gradient-shift_3s_ease-in-out_infinite]">
                Gaming Hub
              </span>
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-foreground/80 text-pretty max-w-2xl mx-auto leading-relaxed px-4">
            Find coaches, build teams, trade skins, and compete in tournaments. All in one platform designed for
            competitive gamers.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-8 px-4">
            <button className="group px-6 sm:px-8 py-3 sm:py-4 bg-primary text-primary-foreground rounded-xl font-semibold text-base sm:text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/40">
              <span className="flex items-center gap-2">
                Get Started
                <svg
                  className="w-5 h-5 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </button>
            <button className="px-6 sm:px-8 py-3 sm:py-4 bg-background/40 backdrop-blur-md text-foreground rounded-xl font-semibold text-base sm:text-lg border border-border hover:border-primary/50 transition-all duration-300 hover:bg-background/60">
              Explore Features
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto mt-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group bg-background/30 backdrop-blur-md rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center border border-border/50 hover:border-primary/50 transition-all duration-300 hover:bg-background/50 hover:scale-105"
            >
              <div className="text-primary/70 group-hover:text-primary transition-colors mb-2 sm:mb-3 flex justify-center">
                {getIcon(stat.icon)}
              </div>
              <div className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-foreground/60">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
