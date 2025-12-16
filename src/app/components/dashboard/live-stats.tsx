"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Users, Trophy, Sword, Zap, ShoppingCart } from "lucide-react"

const stats = [
    {
        id: "matches",
        label: "Active Matches",
        value: 14205,
        icon: Sword,
        color: "from-orange-500 to-red-500",
        prefix: ""
    },
    {
        id: "online",
        label: "Online Players",
        value: 8943,
        icon: Users,
        color: "from-blue-500 to-cyan-500",
        prefix: ""
    },
    {
        id: "prize",
        label: "Prize Pool",
        value: 250000,
        icon: Trophy,
        color: "from-yellow-400 to-orange-400",
        prefix: "$"
    },
]

export function LiveStats() {
    const [currentStats, setCurrentStats] = useState(stats)

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentStats(prev => prev.map(stat => ({
                ...stat,
                value: stat.value + Math.floor(Math.random() * 10) - 4 // Fluctuate numbers randomly
            })))
        }, 3000)

        return () => clearInterval(interval)
    }, [])

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {currentStats.map((stat, idx) => (
                <motion.div
                    key={stat.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="relative overflow-hidden rounded-2xl bg-card border border-border p-4 group"
                >
                    {/* Background Gradient Effect */}
                    <div className={`absolute -right-4 -top-4 w-24 h-24 bg-gradient-to-br ${stat.color} opacity-10 blur-2xl group-hover:opacity-20 transition-opacity duration-500`} />

                    <div className="flex items-center justify-between relative z-10">
                        <div>
                            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                                {stat.label}
                            </p>
                            <div className="flex items-center gap-1">
                                <span className="text-2xl font-bold font-mono tracking-tight text-foreground">
                                    {stat.prefix}{stat.value.toLocaleString()}
                                </span>
                                <span className="flex items-center text-[10px] text-green-500 bg-green-500/10 px-1.5 py-0.5 rounded font-medium">
                                    <Zap size={8} className="mr-0.5" /> LIVE
                                </span>
                            </div>
                        </div>
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} p-0.5`}>
                            <div className="w-full h-full bg-card rounded-[10px] flex items-center justify-center">
                                <stat.icon size={18} className={`text-muted-foreground group-hover:scale-110 transition-transform`} />
                            </div>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    )
}
