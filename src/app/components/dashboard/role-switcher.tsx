"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Shield, Users, Coins, Crown, ChevronDown } from "lucide-react"

const roles = [
    { id: "player", label: "Player", icon: Users, color: "bg-blue-500", glow: "shadow-[0_0_20px_rgba(59,130,246,0.3)]" },
    { id: "coach", label: "Coach", icon: Shield, color: "bg-green-500", glow: "shadow-[0_0_20px_rgba(34,197,94,0.3)]" },
    { id: "trader", label: "Trader", icon: Coins, color: "bg-yellow-500", glow: "shadow-[0_0_20px_rgba(234,179,8,0.3)]" },
    { id: "manager", label: "Manager", icon: Crown, color: "bg-purple-500", glow: "shadow-[0_0_20px_rgba(168,85,247,0.3)]" },
]

export function RoleSwitcher() {
    const [currentRole, setCurrentRole] = useState(roles[0])
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className="relative z-50">
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className={`relative flex items-center gap-3 pl-3 pr-4 py-2 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm hover:bg-secondary/80 transition-all ${currentRole.glow}`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
            >
                <div className={`w-8 h-8 rounded-lg ${currentRole.color} flex items-center justify-center text-white`}>
                    <currentRole.icon size={16} />
                </div>
                <div className="text-left hidden md:block">
                    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Browsing as</p>
                    <p className="text-sm font-bold text-foreground leading-none">{currentRole.label}</p>
                </div>
                <ChevronDown
                    size={14}
                    className={`text-muted-foreground transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                />
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full right-0 mt-2 w-56 p-2 bg-popover/95 backdrop-blur-xl border border-border rounded-2xl shadow-2xl origin-top-right"
                    >
                        <div className="px-2 py-1.5 mb-1">
                            <span className="text-xs font-semibold text-muted-foreground">Switch Perspective</span>
                        </div>
                        {roles.map((role) => (
                            <button
                                key={role.id}
                                onClick={() => {
                                    setCurrentRole(role)
                                    setIsOpen(false)
                                }}
                                className={`w-full flex items-center gap-3 p-2 rounded-xl transition-colors ${currentRole.id === role.id
                                        ? "bg-primary/10"
                                        : "hover:bg-secondary"
                                    }`}
                            >
                                <div className={`w-8 h-8 rounded-lg ${role.color} flex items-center justify-center text-white shadow-lg`}>
                                    <role.icon size={16} />
                                </div>
                                <div className="text-left flex-1">
                                    <span className={`block text-sm font-bold ${currentRole.id === role.id ? 'text-primary' : 'text-foreground'}`}>
                                        {role.label}
                                    </span>
                                </div>
                                {currentRole.id === role.id && (
                                    <motion.div layoutId="activeRole" className="w-1.5 h-1.5 bg-primary rounded-full" />
                                )}
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
