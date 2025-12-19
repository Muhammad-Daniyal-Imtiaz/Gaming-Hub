"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Menu, X, Globe, User, LogOut, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { RoleSwitcher } from "@/app/components/dashboard/role-switcher"
import { NotificationCenter } from "@/app/components/notifications/notification-center"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import Link from 'next/link'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface NavbarProps {
  activeSection: string
  setActiveSection: (section: string) => void
  isMobileMenuOpen: boolean
  setIsMobileMenuOpen: (open: boolean) => void
}

export function Navbar({ activeSection, setActiveSection, isMobileMenuOpen, setIsMobileMenuOpen }: NavbarProps) {
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
      setLoading(false)
    }

    getUser()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.refresh()
    router.push('/')
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 h-16 bg-background/80 backdrop-blur-xl border-b border-border shadow-sm"
    >
      <div className="h-full max-w-[1920px] mx-auto px-4 lg:px-6 flex items-center justify-between gap-4">

        {/* Left: Logo & Search */}
        <div className="flex items-center gap-6 lg:gap-8 flex-1">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 cursor-pointer">
            <motion.div
              whileHover={{ rotate: 10, scale: 1.1 }}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center shadow-lg shadow-primary/20"
            >
              <span className="text-xl font-bold text-white">G</span>
            </motion.div>
            <div className="hidden lg:block">
              <h1 className="font-bold text-lg leading-none tracking-tight">GamerConnect</h1>
              <p className="text-[10px] text-muted-foreground font-medium tracking-widest uppercase">Premium Hub</p>
            </div>
          </Link>

          {/* Search Bar */}
          <div className={`hidden md:flex relative transition-all duration-300 ${isSearchFocused ? 'flex-[0.6]' : 'w-64'}`}>
            <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${isSearchFocused ? 'text-primary' : 'text-muted-foreground'}`} />
            <input
              type="text"
              placeholder="Search players, coaches, skins..."
              className="w-full h-10 bg-secondary/50 border border-border rounded-xl pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all placeholder:text-muted-foreground/50"
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
            />
            <AnimatePresence>
              {isSearchFocused && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="absolute top-full left-0 right-0 mt-2 p-2 bg-popover/90 backdrop-blur-xl border border-border rounded-xl shadow-2xl"
                >
                  <div className="text-xs font-semibold text-muted-foreground px-2 py-1">SUGGESTED</div>
                  {["s1mple config", "AWP Dragon Lore", "Team Vitality"].map(term => (
                    <button key={term} className="w-full text-left px-2 py-1.5 text-sm hover:bg-secondary rounded-lg transition-colors">
                      {term}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Center: Mobile Logo (visible only on small screens) */}
        <div className="md:hidden absolute left-1/2 top-1/2 -translate-x-1/2">
          <span className="font-bold text-lg">HUB</span>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3 sm:gap-4">

          <div className="hidden md:block">
            <RoleSwitcher />
          </div>

          <div className="w-px h-8 bg-border hidden sm:block" />

          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-secondary/50 border border-border/50 rounded-full">
            <Globe size={14} className="text-muted-foreground" />
            <span className="text-xs font-medium tabular-nums">EN</span>
          </div>

          <NotificationCenter />

          {loading ? (
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="p-0 rounded-full w-10 h-10 border border-border/50 overflow-hidden hover:ring-2 hover:ring-primary/20 transition-all cursor-pointer">
                  {user.user_metadata?.avatar_url ? (
                    <img
                      src={user.user_metadata.avatar_url}
                      alt="Avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center">
                      <span className="text-white font-medium text-xs">
                        {user.email?.slice(0, 2).toUpperCase()}
                      </span>
                    </div>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.user_metadata?.full_name || 'Gamer'}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" /> Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleSignOut} className="text-red-500 focus:text-red-500 focus:bg-red-100 dark:focus:bg-red-900/10">
                  <LogOut className="mr-2 h-4 w-4" /> Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex gap-2">
              <Link href="/auth/signin">
                <Button variant="outline" size="sm" className="hidden sm:flex">Sign In</Button>
              </Link>
              <Link href="/auth/signup">
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-white">Join</Button>
              </Link>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </motion.nav>
  )
}
