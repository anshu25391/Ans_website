// FILE: src/components/Navbar.tsx
import { useState } from 'react'
import { Search, Bell, ChevronDown } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'

export function Navbar() {
  const [searchFocused, setSearchFocused] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 px-4 lg:px-8 backdrop-blur-xl bg-white/10 dark:bg-black/10 border-b border-white/20 dark:border-white/10">
      <div className="flex flex-1 items-center gap-4">
        <div
          className={`
            relative flex items-center rounded-2xl bg-white/10 dark:bg-black/10 border transition-all duration-300
            ${searchFocused ? 'border-neon-cyan/50 shadow-glow-dark' : 'border-white/20 dark:border-white/10'}
          `}
        >
          <Search className="ml-4 h-4 w-4 text-slate-500 dark:text-slate-400" />
          <input
            type="search"
            placeholder="Search societies, events..."
            className="w-48 sm:w-64 lg:w-80 py-2.5 pl-3 pr-4 bg-transparent text-slate-800 dark:text-white placeholder-slate-500 focus:outline-none rounded-2xl"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button className="relative p-2.5 rounded-2xl hover:bg-white/10 dark:hover:bg-white/5 transition-colors">
          <Bell className="h-5 w-5 text-slate-600 dark:text-slate-400" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-neon-cyan animate-pulse" />
          <span className="sr-only">Notifications</span>
        </button>
        <ThemeToggle />
        <div className="relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 pl-2 pr-3 py-2 rounded-2xl hover:bg-white/10 dark:hover:bg-white/5 transition-colors"
          >
            <div className="h-8 w-8 rounded-2xl bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center text-white font-semibold text-sm">
              A
            </div>
            <ChevronDown
              className={`h-4 w-4 text-slate-600 dark:text-slate-400 transition-transform ${
                profileOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
          {profileOpen && (
            <div className="absolute right-0 mt-2 w-48 rounded-2xl backdrop-blur-xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10 py-2 shadow-soft dark:shadow-soft-dark">
              <button className="w-full px-4 py-2 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-white/10 dark:hover:bg-white/5">
                Profile
              </button>
              <button className="w-full px-4 py-2 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-white/10 dark:hover:bg-white/5">
                Settings
              </button>
              <button className="w-full px-4 py-2 text-left text-sm text-red-500 hover:bg-red-500/10">
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
