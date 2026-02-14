// FILE: src/components/StatCard.tsx
import { motion, useSpring, useMotionValueEvent } from 'framer-motion'
import { useEffect, useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import { GlassCard } from './GlassCard'

interface StatCardProps {
  title: string
  value: number
  icon: LucideIcon
  trend?: { value: number; positive: boolean }
  color?: 'cyan' | 'purple'
}

export function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  color = 'cyan',
}: StatCardProps) {
  const spring = useSpring(0, { stiffness: 75, damping: 15 })
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    spring.set(value)
  }, [spring, value])

  useMotionValueEvent(spring, 'change', (latest) => {
    setDisplayValue(Math.round(latest))
  })

  const accentClass =
    color === 'cyan'
      ? 'text-neon-cyan group-hover:shadow-glow'
      : 'text-neon-purple group-hover:shadow-glow'

  return (
    <GlassCard>
      <div className="p-6 group">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              {title}
            </p>
            <motion.span
              className="block text-2xl font-bold text-slate-800 dark:text-white mt-1"
              initial={false}
            >
              {displayValue.toLocaleString()}
            </motion.span>
            {trend && (
              <span
                className={`inline-block mt-2 text-xs font-medium ${
                  trend.positive ? 'text-emerald-500' : 'text-red-500'
                }`}
              >
                {trend.positive ? '↑' : '↓'} {Math.abs(trend.value)}% vs last month
              </span>
            )}
          </div>
          <div
            className={`p-3 rounded-2xl bg-neon-cyan/10 dark:bg-neon-cyan/5 ${accentClass}`}
          >
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </div>
    </GlassCard>
  )
}
