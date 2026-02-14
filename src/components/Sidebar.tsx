// FILE: src/components/Sidebar.tsx
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Users,
  Calendar,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import clsx from 'clsx'

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/societies', icon: Users, label: 'Societies' },
  { to: '/events', icon: Calendar, label: 'Events' },
  { to: '/ai', icon: Sparkles, label: 'AI Recommendations' },
]

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  return (
    <motion.aside
      className="hidden lg:flex flex-col fixed left-0 top-0 z-40 h-screen backdrop-blur-xl bg-white/10 dark:bg-black/10 border-r border-white/20 dark:border-white/10"
      initial={false}
      animate={{ width: collapsed ? 72 : 256 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      <div className="flex h-16 items-center justify-between px-4 border-b border-white/10">
        <AnimatePresence mode="wait">
          {!collapsed ? (
            <motion.div
              key="logo-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 overflow-hidden"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-neon-cyan to-neon-purple">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="font-semibold text-slate-800 dark:text-white whitespace-nowrap">
                SocietyHub
              </span>
            </motion.div>
          ) : (
            <motion.div
              key="logo-icon"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-neon-cyan to-neon-purple mx-auto"
            >
              <Sparkles className="h-5 w-5 text-white" />
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={onToggle}
          className={clsx(
            'p-2 rounded-2xl hover:bg-white/10 dark:hover:bg-white/5 transition-colors',
            collapsed && 'absolute -right-3 top-20'
          )}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? (
            <ChevronRight className="h-5 w-5 text-slate-600 dark:text-slate-400" />
          ) : (
            <ChevronLeft className="h-5 w-5 text-slate-600 dark:text-slate-400" />
          )}
        </button>
      </div>
      <nav className="flex-1 p-4 space-y-2 overflow-hidden">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200',
                isActive
                  ? 'bg-neon-cyan/20 dark:bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/30'
                  : 'hover:bg-white/10 dark:hover:bg-white/5 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
              )
            }
          >
            <Icon className="h-5 w-5 flex-shrink-0" />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.2 }}
                  className="whitespace-nowrap overflow-hidden"
                >
                  {label}
                </motion.span>
              )}
            </AnimatePresence>
          </NavLink>
        ))}
      </nav>
    </motion.aside>
  )
}
