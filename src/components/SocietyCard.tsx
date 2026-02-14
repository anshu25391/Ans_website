// FILE: src/components/SocietyCard.tsx
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Users } from 'lucide-react'
import { GlassCard } from './GlassCard'

interface SocietyCardProps {
  name: string
  description: string
  members: number
  category: string
  gradient: string
}

export function SocietyCard({
  name,
  description,
  members,
  category,
  gradient,
}: SocietyCardProps) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['7.5deg', '-7.5deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-7.5deg', '7.5deg'])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: 600,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="[perspective:600px]"
    >
      <GlassCard hover={false}>
        <div
          className="p-6 relative overflow-hidden"
          style={{ transform: 'translateZ(50px)' }}
        >
          <div
            className={`absolute inset-0 opacity-20 ${gradient}`}
            style={{ transform: 'translateZ(-50px)' }}
          />
          <div className="relative">
            <span className="inline-block px-3 py-1 rounded-2xl bg-white/10 dark:bg-black/10 text-xs font-medium text-neon-cyan mb-3">
              {category}
            </span>
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-2">
              {name}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-4">
              {description}
            </p>
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
              <Users className="h-4 w-4" />
              <span className="text-sm">{members} members</span>
            </div>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  )
}
