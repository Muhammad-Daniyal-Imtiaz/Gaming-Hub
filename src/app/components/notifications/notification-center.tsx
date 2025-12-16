"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Bell, Check, Trash2, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const initialNotifications = [
    { id: 1, title: "Trade Offer Received", message: "User 'DragonSlayer' offered a trade.", time: "2 min ago", type: "trade", read: false },
    { id: 2, title: "Match Ready", message: "Your CS2 competitive match is ready.", time: "5 min ago", type: "game", read: false },
    { id: 3, title: "Coaching Session", message: "Session with 'ProCoach' starts in 10m.", time: "10 min ago", type: "coach", read: true },
]

export function NotificationCenter() {
    const [isOpen, setIsOpen] = useState(false)
    const [notifications, setNotifications] = useState(initialNotifications)

    const unreadCount = notifications.filter(n => !n.read).length

    return (
        <div className="relative">
            <Button
                variant="ghost"
                size="icon"
                className="relative hover:bg-secondary rounded-xl transition-all"
                onClick={() => setIsOpen(!isOpen)}
            >
                <Bell className="w-5 h-5 text-foreground" />
                {unreadCount > 0 && (
                    <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-background animate-pulse" />
                )}
            </Button>

            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-40 bg-background/20 backdrop-blur-sm"
                            onClick={() => setIsOpen(false)}
                        />
                        <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            className="absolute right-0 top-full mt-2 w-80 sm:w-96 z-50 bg-popover/95 backdrop-blur-xl border border-border rounded-2xl shadow-2xl overflow-hidden origin-top-right"
                        >
                            <div className="p-4 border-b border-border flex items-center justify-between">
                                <div>
                                    <h3 className="font-bold text-base">Notifications</h3>
                                    <p className="text-xs text-muted-foreground">You have {unreadCount} unread messages</p>
                                </div>
                                <div className="flex gap-1">
                                    <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => setNotifications([])}>
                                        <Trash2 size={14} className="text-muted-foreground hover:text-destructive transition-colors" />
                                    </Button>
                                </div>
                            </div>

                            <div className="max-h-[400px] overflow-y-auto">
                                <AnimatePresence mode="popLayout">
                                    {notifications.length === 0 ? (
                                        <div className="p-8 text-center text-muted-foreground text-sm">
                                            No notifications
                                        </div>
                                    ) : (
                                        notifications.map((notification) => (
                                            <motion.div
                                                key={notification.id}
                                                layout
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -20 }}
                                                className={`p-4 border-b border-border/50 hover:bg-secondary/50 transition-colors relative group ${!notification.read ? 'bg-primary/5' : ''
                                                    }`}
                                            >
                                                <div className="flex gap-3">
                                                    <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${!notification.read ? 'bg-primary' : 'bg-transparent'
                                                        }`} />
                                                    <div className="flex-1">
                                                        <h4 className="text-sm font-semibold truncate pr-6">{notification.title}</h4>
                                                        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{notification.message}</p>
                                                        <span className="text-[10px] text-muted-foreground mt-2 block opacity-70">{notification.time}</span>
                                                    </div>
                                                    <button
                                                        onClick={() => setNotifications(prev => prev.filter(n => n.id !== notification.id))}
                                                        className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 p-1 hover:bg-destructive/10 hover:text-destructive rounded transition-all"
                                                    >
                                                        <X size={14} />
                                                    </button>
                                                </div>
                                            </motion.div>
                                        ))
                                    )}
                                </AnimatePresence>
                            </div>

                            <div className="p-2 border-t border-border bg-secondary/30 text-center">
                                <button className="text-xs font-medium text-primary hover:text-primary/80 transition-colors">
                                    View All Notifications
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    )
}
