// FILE: src/components/Layout.tsx
import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Users,
  Calendar,
  Sparkles,
  Home,
} from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import clsx from 'clsx'
import { Sidebar } from './Sidebar'
import { Navbar } from './Navbar'

const mobileNavItems = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/societies', icon: Users, label: 'Societies' },
  { to: '/events', icon: Calendar, label: 'Events' },
  { to: '/ai', icon: Sparkles, label: 'AI' },
]

export function Layout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const location = useLocation()

  return (
    <div className="min-h-screen flex">
      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <div
        className={clsx(
          'flex-1 flex flex-col min-w-0 lg:transition-[margin] lg:duration-300',
          sidebarCollapsed ? 'lg:ml-[72px]' : 'lg:ml-[256px]'
        )}
      >
        <Navbar />
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.3 }}
          className="flex-1 p-4 lg:p-8 pb-24 lg:pb-8"
        >
          <Outlet />
        </motion.main>
      </div>
      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around py-2 px-2 backdrop-blur-xl bg-white/10 dark:bg-black/10 border-t border-white/20 dark:border-white/10">
        {mobileNavItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              clsx(
                'flex flex-col items-center gap-1 px-4 py-2 rounded-2xl transition-all',
                isActive
                  ? 'text-neon-cyan bg-neon-cyan/10'
                  : 'text-slate-500 dark:text-slate-400'
              )
            }
          >
            <Icon className="h-5 w-5" />
            <span className="text-xs font-medium">{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
