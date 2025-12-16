"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"

interface CreatePostModalProps {
  isOpen: boolean
  onClose: () => void
}

type PostType = "coach" | "team" | "skin" | "event"

const postTypes = [
  { id: "coach", label: "Looking for Coach", icon: "🎮", description: "Find a coach to improve your skills" },
  { id: "team", label: "Looking for Team", icon: "👥", description: "Find teammates or join a team" },
  { id: "skin", label: "Selling Skins", icon: "💎", description: "List your skins for trade" },
  { id: "event", label: "Creating Event", icon: "🏆", description: "Host a tournament or match" },
]

const games = [
  { id: "cs2", name: "CS2", color: "#FF6B00" },
  { id: "valorant", name: "Valorant", color: "#FA4454" },
  { id: "pubg", name: "PUBG", color: "#F7B500" },
  { id: "warzone", name: "Warzone", color: "#2A9FD6" },
  { id: "fortnite", name: "Fortnite", color: "#8A2BE2" },
  { id: "apex", name: "Apex", color: "#DC143C" },
]

export function CreatePostModal({ isOpen, onClose }: CreatePostModalProps) {
  const [selectedType, setSelectedType] = useState<PostType | null>(null)
  const [selectedGame, setSelectedGame] = useState<string>("")

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onClose()
    setSelectedType(null)
    setSelectedGame("")
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-card rounded-2xl border border-border w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-bold text-foreground">Create New Post</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6">
          {!selectedType ? (
            /* Post Type Selection */
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {postTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id as PostType)}
                  className="flex items-start gap-4 p-4 bg-secondary rounded-xl border-2 border-transparent hover:border-primary transition-all text-left group"
                >
                  <div className="text-3xl">{type.icon}</div>
                  <div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {type.label}
                    </h3>
                    <p className="text-sm text-muted-foreground">{type.description}</p>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            /* Post Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Back Button */}
              <button
                type="button"
                onClick={() => setSelectedType(null)}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to selection
              </button>

              {/* Selected Type Header */}
              <div className="flex items-center gap-3 p-4 bg-primary/10 rounded-xl">
                <span className="text-2xl">{postTypes.find((t) => t.id === selectedType)?.icon}</span>
                <span className="font-semibold text-foreground">
                  {postTypes.find((t) => t.id === selectedType)?.label}
                </span>
              </div>

              {/* Game Selection */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">Select Game</label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {games.map((game) => (
                    <button
                      key={game.id}
                      type="button"
                      onClick={() => setSelectedGame(game.id)}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        selectedGame === game.id ? "border-transparent" : "border-border hover:border-muted-foreground"
                      }`}
                      style={{
                        backgroundColor: selectedGame === game.id ? `${game.color}20` : undefined,
                        borderColor: selectedGame === game.id ? game.color : undefined,
                      }}
                    >
                      <div className="text-center">
                        <div className="font-semibold text-foreground text-sm">{game.name}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Fields based on Post Type */}
              {selectedType === "coach" && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Your Current Rank</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground"
                      placeholder="e.g., Gold Nova 3, Diamond 2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      What do you want to improve?
                    </label>
                    <textarea
                      className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground resize-none"
                      rows={3}
                      placeholder="e.g., Aim, game sense, communication..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Budget</label>
                    <select className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground">
                      <option>$5-10/hour</option>
                      <option>$10-20/hour</option>
                      <option>$20-30/hour</option>
                      <option>$30+/hour</option>
                    </select>
                  </div>
                </>
              )}

              {selectedType === "team" && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Your Role</label>
                    <select className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground">
                      <option>Entry Fragger</option>
                      <option>Support</option>
                      <option>Sniper / AWPer</option>
                      <option>IGL</option>
                      <option>Lurker</option>
                      <option>Flex</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Region</label>
                      <select className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground">
                        <option>Europe</option>
                        <option>North America</option>
                        <option>Asia</option>
                        <option>Oceania</option>
                        <option>South America</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Language</label>
                      <input
                        type="text"
                        className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground"
                        placeholder="e.g., English, German"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Availability</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground"
                      placeholder="e.g., Weekday evenings, Weekends"
                    />
                  </div>
                </>
              )}

              {selectedType === "skin" && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Skin Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground"
                      placeholder="e.g., AK-47 | Fire Serpent"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Float Value</label>
                      <input
                        type="text"
                        className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground"
                        placeholder="e.g., 0.0012"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Pattern/Phase</label>
                      <input
                        type="text"
                        className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground"
                        placeholder="e.g., Phase 2, Pattern 412"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Asking Price ($)</label>
                    <input
                      type="number"
                      className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground"
                      placeholder="0.00"
                    />
                  </div>
                </>
              )}

              {selectedType === "event" && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Event Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground"
                      placeholder="e.g., Weekend Showdown"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Format</label>
                      <select className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground">
                        <option>5v5 Single Elimination</option>
                        <option>5v5 Double Elimination</option>
                        <option>Battle Royale</option>
                        <option>Free for All</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Max Participants</label>
                      <input
                        type="number"
                        className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground"
                        placeholder="e.g., 64"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Prize Pool</label>
                      <input
                        type="number"
                        className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground"
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Currency</label>
                      <select className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground">
                        <option value="usd">USD ($)</option>
                        <option value="eur">EUR (€)</option>
                        <option value="btc">BTC (₿)</option>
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
                </>
              )}

              {/* Description - Common to all */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Additional Details</label>
                <textarea
                  className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground resize-none"
                  rows={3}
                  placeholder="Add any additional information..."
                />
              </div>

              {/* Submit */}
              <div className="flex gap-3 pt-4">
                <Button type="button" variant="outline" className="flex-1 bg-transparent" onClick={onClose}>
                  Cancel
                </Button>
                <Button type="submit" className="flex-1">
                  Create Post
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
