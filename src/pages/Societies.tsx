// FILE: src/pages/Societies.tsx
import { motion } from 'framer-motion'
import { SocietyCard } from '../components/SocietyCard'

const societies = [
  {
    id: 1,
    name: 'Coding Club',
    description: 'Learn programming, participate in hackathons, and build amazing projects with fellow developers.',
    members: 156,
    category: 'Tech',
    gradient: 'bg-gradient-to-br from-neon-cyan to-neon-purple',
  },
  {
    id: 2,
    name: 'Dance Society',
    description: 'Express yourself through dance. From classical to hip-hop, we celebrate every rhythm.',
    members: 89,
    category: 'Cultural',
    gradient: 'bg-gradient-to-br from-pink-500 to-purple-600',
  },
  {
    id: 3,
    name: 'Photography Club',
    description: 'Capture moments, learn composition, and explore the art of visual storytelling.',
    members: 72,
    category: 'Creative',
    gradient: 'bg-gradient-to-br from-amber-500 to-orange-600',
  },
  {
    id: 4,
    name: 'Quiz Club',
    description: 'Test your knowledge, compete in quizzes, and represent the college in competitions.',
    members: 64,
    category: 'Literary',
    gradient: 'bg-gradient-to-br from-emerald-500 to-teal-600',
  },
  {
    id: 5,
    name: 'Sports Society',
    description: 'Football, cricket, basketball and more. Stay fit and represent your college.',
    members: 203,
    category: 'Sports',
    gradient: 'bg-gradient-to-br from-green-500 to-emerald-600',
  },
  {
    id: 6,
    name: 'Music Club',
    description: 'Bands, solo performances, and music production. Find your sound with us.',
    members: 98,
    category: 'Cultural',
    gradient: 'bg-gradient-to-br from-violet-500 to-purple-600',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export default function Societies() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
          Societies
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Explore and join college societies
        </p>
      </div>

      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {societies.map((society) => (
          <SocietyCard
            key={society.id}
            name={society.name}
            description={society.description}
            members={society.members}
            category={society.category}
            gradient={society.gradient}
          />
        ))}
      </motion.div>
    </motion.div>
  )
}
