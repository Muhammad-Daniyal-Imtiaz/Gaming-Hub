"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
    Home,
    Users,
    Trophy,
    ShoppingBag,
    MessageSquare,
    Settings,
    ChevronLeft,
    ChevronRight,
    Gamepad2,
    Activity,
    Star,
    Zap
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface DashboardSidebarProps {
    activeSection: string
    setActiveSection: (section: string) => void
    isCollapsed: boolean
    setIsCollapsed: (collapsed: boolean) => void
}

const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: Home, color: "text-blue-500" },
    { id: "coach", label: "Coaching", icon: Users, color: "text-green-500" },
    { id: "team", label: "Team Finder", icon: Gamepad2, color: "text-purple-500" },
    { id: "skins", label: "Skin Trading", icon: ShoppingBag, color: "text-yellow-500" },
    { id: "events", label: "Tournaments", icon: Trophy, color: "text-red-500" },
]

const recentActivity = [
    { id: 1, text: "Sold AK-47 Skin", time: "2m ago", icon: ShoppingBag, color: "text-yellow-500" },
    { id: 2, text: "Joined Team Liquid", time: "1h ago", icon: Users, color: "text-purple-500" },
    { id: 3, text: "Won Tournament", time: "3h ago", icon: Trophy, color: "text-red-500" },
]

const quickStats = [
    { label: "Win Rate", value: "68%", color: "text-green-500", trend: "+2.4%" },
    { label: "K/D Ratio", value: "1.45", color: "text-blue-500", trend: "+0.1" },
]

export function DashboardSidebar({
    activeSection,
    setActiveSection,
    isCollapsed,
    setIsCollapsed
}: DashboardSidebarProps) {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) return null

    return (
        <motion.aside
            initial={{ width: 280 }}
            animate={{ width: isCollapsed ? 80 : 280 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 100 }}
            className="fixed left-0 top-16 bottom-0 z-40 bg-card/80 backdrop-blur-xl border-r border-border shadow-2xl overflow-hidden hidden md:flex flex-col"
        >
            {/* Toggle Button - Enhanced Visibility */}
            <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="absolute -right-4 top-8 z-50 flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground shadow-[0_0_15px_rgba(var(--primary),0.5)] hover:scale-110 hover:shadow-[0_0_25px_rgba(var(--primary),0.8)] transition-all duration-300 border-2 border-background"
                aria-label="Toggle Sidebar"
            >
                {isCollapsed ? <ChevronRight size={18} strokeWidth={3} /> : <ChevronLeft size={18} strokeWidth={3} />}
            </button>

            <div className="flex-1 overflow-y-auto py-6 px-3 scrollbar-hide">
                {/* Main Menu */}
                <div className="space-y-2">
                    {!isCollapsed && (
                        <h3 className="text-xs font-bold text-muted-foreground px-4 mb-2 tracking-wider">
                            MENU
                        </h3>
                    )}
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveSection(item.id)}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative overflow-hidden ${activeSection === item.id
                                ? "bg-primary/10 text-primary border border-primary/20"
                                : "hover:bg-secondary text-muted-foreground hover:text-foreground"
                                }`}
                        >
                            {activeSection === item.id && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute inset-0 bg-primary/10"
                                    initial={false}
                                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                />
                            )}
                            <div className={`relative p-2 rounded-lg transition-colors ${activeSection === item.id ? "bg-primary text-primary-foreground" : "bg-secondary group-hover:bg-white/10"
                                }`}>
                                <item.icon size={20} />
                            </div>

                            <AnimatePresence mode="wait">
                                {!isCollapsed && (
                                    <motion.span
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -10 }}
                                        className="font-medium truncate"
                                    >
                                        {item.label}
                                    </motion.span>
                                )}
                            </AnimatePresence>

                            {!isCollapsed && activeSection === item.id && (
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_10px_currentColor]"
                                />
                            )}

                            {/* Tooltip for collapsed state */}
                            {isCollapsed && (
                                <div className="absolute left-full ml-4 px-3 py-1.5 bg-popover text-popover-foreground text-sm rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 shadow-xl border border-border">
                                    {item.label}
                                </div>
                            )}
                        </button>
                    ))}
                </div>

                {/* Separator */}
                <div className="my-6 border-t border-border/50 mx-2" />

                {/* Quick Stats - Only show when expanded */}
                <AnimatePresence>
                    {!isCollapsed && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="space-y-4 px-2"
                        >
                            <h3 className="text-xs font-bold text-muted-foreground px-2 tracking-wider flex items-center gap-2">
                                <Activity size={14} /> LIVE STATS
                            </h3>
                            <div className="grid grid-cols-2 gap-2">
                                {quickStats.map((stat, idx) => (
                                    <div key={idx} className="bg-secondary/50 p-3 rounded-xl border border-border/50 hover:border-primary/30 transition-colors">
                                        <p className="text-[10px] text-muted-foreground uppercase">{stat.label}</p>
                                        <div className="flex items-end gap-1 mt-1">
                                            <span className={`text-lg font-bold ${stat.color}`}>{stat.value}</span>
                                            <span className="text-[10px] text-green-500 mb-0.5">{stat.trend}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Favorites */}
                <div className={`mt-6 space-y-2 ${isCollapsed ? 'items-center flex flex-col' : ''}`}>
                    {!isCollapsed && (
                        <h3 className="text-xs font-bold text-muted-foreground px-4 mb-2 tracking-wider flex items-center gap-2">
                            <Star size={14} /> FAVORITES
                        </h3>
                    )}
                    <button className={`flex items-center gap-3 px-3 py-2 w-full rounded-xl hover:bg-secondary group ${isCollapsed ? 'justify-center' : ''}`}>
                        <div className="w-8 h-8 rounded-full bg-orange-500/20 text-orange-500 flex items-center justify-center border border-orange-500/20">
                            <Zap size={16} />
                        </div>
                        {!isCollapsed && (
                            <div className="text-left">
                                <p className="text-sm font-medium text-foreground">Pro scrims</p>
                                <p className="text-xs text-muted-foreground">CS2 • Competitive</p>
                            </div>
                        )}
                    </button>
                </div>

                {/* Recent Activity Feed - Only show when expanded */}
                <AnimatePresence>
                    {!isCollapsed && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="mt-8 px-2"
                        >
                            <h3 className="text-xs font-bold text-muted-foreground px-2 mb-3 tracking-wider">
                                ACTIVITY
                            </h3>
                            <div className="space-y-4 pl-2 border-l border-border/50 ml-2">
                                {recentActivity.map((activity) => (
                                    <div key={activity.id} className="relative pl-4">
                                        <div className={`absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full border-2 border-card ${activity.color?.replace('text-', 'bg-')}`} />
                                        <p className="text-xs text-foreground font-medium">{activity.text}</p>
                                        <p className="text-[10px] text-muted-foreground">{activity.time}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* User Mini Profile / Settings */}
            <div className="p-4 border-t border-border mt-auto bg-card/50">
                <button className={`flex items-center gap-3 w-full p-2 rounded-xl hover:bg-primary/5 transition-colors group ${isCollapsed ? 'justify-center' : ''}`}>
                    <div className="relative">
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-purple-600 p-[1px]">
                            <div className="w-full h-full rounded-lg bg-card flex items-center justify-center">
                                <Settings size={18} className="text-foreground group-hover:rotate-90 transition-transform duration-500" />
                            </div>
                        </div>
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-card" />
                    </div>
                    {!isCollapsed && (
                        <div className="text-left overflow-hidden">
                            <p className="text-xs font-medium text-foreground">Settings</p>
                            <p className="text-[10px] text-muted-foreground truncate">v2.4.0 • Pro Plan</p>
                        </div>
                    )}
                </button>
            </div>
        </motion.aside>
    )
}
