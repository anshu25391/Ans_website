// FILE: src/components/EventCard.tsx
import { motion } from 'framer-motion'
import { Calendar, MapPin, Users } from 'lucide-react'
import clsx from 'clsx'

interface EventCardProps {
  title: string
  date: string
  venue: string
  capacity: number
  registered: number
  status: 'upcoming' | 'live' | 'completed'
  society: string
}

export function EventCard({
  title,
  date,
  venue,
  capacity,
  registered,
  status,
  society,
}: EventCardProps) {
  const percentage = Math.round((registered / capacity) * 100)

  const statusConfig = {
    upcoming: {
      label: 'Upcoming',
      className: 'bg-neon-cyan/20 text-neon-cyan',
      pulse: true,
    },
    live: {
      label: 'Live',
      className: 'bg-emerald-500/20 text-emerald-400',
      pulse: true,
    },
    completed: {
      label: 'Completed',
      className: 'bg-slate-500/20 text-slate-400',
      pulse: false,
    },
  }

  const config = statusConfig[status]

  return (
    <motion.div
      className="group rounded-3xl backdrop-blur-xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10 shadow-soft dark:shadow-soft-dark overflow-hidden"
      whileHover={{
        y: -8,
        boxShadow:
          '0 0 30px rgba(0, 245, 255, 0.2), 0 0 60px rgba(168, 85, 247, 0.15)',
        borderColor: 'rgba(0, 245, 255, 0.3)',
      }}
      transition={{ duration: 0.2 }}
    >
      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {society}
            </span>
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white mt-1">
              {title}
            </h3>
          </div>
          <span
            className={clsx(
              'px-3 py-1.5 rounded-2xl text-xs font-medium flex items-center gap-2 flex-shrink-0',
              config.className
            )}
          >
            {config.pulse && (
              <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
            )}
            {config.label}
          </span>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            <Calendar className="h-4 w-4 flex-shrink-0" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            <MapPin className="h-4 w-4 flex-shrink-0" />
            <span>{venue}</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <Users className="h-4 w-4" />
              Capacity
            </span>
            <span className="font-medium text-slate-700 dark:text-slate-300">
              {registered}/{capacity}
            </span>
          </div>
          <div className="h-2 rounded-full bg-white/10 dark:bg-black/10 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple"
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}
