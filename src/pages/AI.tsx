// FILE: src/pages/AI.tsx
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, MessageCircle, Send } from 'lucide-react'
import { GlassCard } from '../components/GlassCard'

const recommendations = [
  'Based on your interest in coding, we recommend joining the Coding Club and attending Hackathon 2025.',
  'You might enjoy the Photography Club given your creative profile. Check out their upcoming workshop!',
  'The Quiz Club could be a great fit—their Tech Edition quiz is next week.',
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

function Sparkle({ className }: { className?: string }) {
  return (
    <motion.span
      className={`absolute text-neon-cyan ${className}`}
      animate={{
        opacity: [0.4, 1, 0.4],
        scale: [1, 1.2, 1],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        repeatType: 'reverse',
      }}
    >
      <Sparkles className="h-4 w-4" />
    </motion.span>
  )
}

export default function AI() {
  const [input, setInput] = useState('')

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
          AI Recommendations
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Get personalized society and event suggestions
        </p>
      </div>

      <motion.div variants={itemVariants}>
        <GlassCard className="p-8 relative overflow-hidden">
          <Sparkle className="top-6 right-6" />
          <Sparkle className="top-12 right-16 delay-300" />
          <Sparkle className="bottom-8 left-8 delay-500" />
          <Sparkle className="bottom-12 left-16 delay-700" />

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-gradient-to-br from-neon-cyan to-neon-purple flex-shrink-0">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-2">
                Your Personalized Recommendations
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                Our AI analyzes your interests and activity to suggest the best
                societies and events for you.
              </p>
              <ul className="space-y-3">
                {recommendations.map((rec, i) => (
                  <li
                    key={i}
                    className="flex gap-3 p-4 rounded-2xl bg-white/5 dark:bg-black/5 border border-white/10"
                  >
                    <span className="text-neon-cyan flex-shrink-0">•</span>
                    <span className="text-sm text-slate-700 dark:text-slate-300">
                      {rec}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex gap-3">
                <input
                  type="text"
                  placeholder="Ask for more recommendations..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-2xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10 text-slate-800 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-neon-cyan/50"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-neon-cyan to-neon-purple text-white font-medium flex items-center gap-2"
                >
                  <Send className="h-4 w-4" />
                  Ask
                </motion.button>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      <FloatingChatbot />
    </motion.div>
  )
}

function FloatingChatbot() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <motion.button
        onClick={() => setOpen(!open)}
        className="fixed bottom-24 right-6 lg:bottom-8 z-50 flex items-center justify-center"
        initial={false}
        animate={{
          y: [0, -8, 0],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <motion.span
          className="absolute inset-0 rounded-full bg-neon-cyan/20"
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.5, 0, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        />
        <motion.span
          className="absolute inset-0 rounded-full border-2 border-neon-cyan/40"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.8, 0, 0.8],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: 0.5,
          }}
        />
        <motion.div
          className="relative h-14 w-14 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center shadow-glow"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <MessageCircle className="h-6 w-6 text-white" />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="fixed bottom-36 right-6 lg:bottom-24 w-80 lg:w-96 z-50 rounded-3xl backdrop-blur-xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10 shadow-glow p-4"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-xl bg-gradient-to-br from-neon-cyan to-neon-purple">
              <MessageCircle className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="font-semibold text-slate-800 dark:text-white">
                AI Assistant
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Online
              </p>
            </div>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            Hi! How can I help you find the perfect society or event?
          </p>
          <input
            type="text"
            placeholder="Type your message..."
            className="w-full px-4 py-2 rounded-2xl bg-white/10 dark:bg-black/10 border border-white/20 text-slate-800 dark:text-white placeholder-slate-500 text-sm focus:outline-none"
          />
        </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
