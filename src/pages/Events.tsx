// FILE: src/pages/Events.tsx
import { motion } from 'framer-motion'
import { EventCard } from '../components/EventCard'

const events = [
  {
    id: 1,
    title: 'Hackathon 2025',
    date: 'Feb 15, 2025 • 9:00 AM',
    venue: 'CS Block, Room 101',
    capacity: 100,
    registered: 87,
    status: 'upcoming' as const,
    society: 'Coding Club',
  },
  {
    id: 2,
    title: 'Inter-College Dance Battle',
    date: 'Feb 14, 2025 • 4:00 PM',
    venue: 'Main Auditorium',
    capacity: 500,
    registered: 500,
    status: 'live' as const,
    society: 'Dance Society',
  },
  {
    id: 3,
    title: 'Photography Exhibition',
    date: 'Feb 12, 2025 • 10:00 AM',
    venue: 'Art Gallery',
    capacity: 80,
    registered: 80,
    status: 'completed' as const,
    society: 'Photography Club',
  },
  {
    id: 4,
    title: 'Quiz Night: Tech Edition',
    date: 'Feb 18, 2025 • 6:00 PM',
    venue: 'Seminar Hall',
    capacity: 60,
    registered: 42,
    status: 'upcoming' as const,
    society: 'Quiz Club',
  },
  {
    id: 5,
    title: 'Music Fest Auditions',
    date: 'Feb 16, 2025 • 2:00 PM',
    venue: 'Music Room',
    capacity: 30,
    registered: 28,
    status: 'upcoming' as const,
    society: 'Music Club',
  },
  {
    id: 6,
    title: 'Cricket Tournament Finals',
    date: 'Feb 20, 2025 • 3:00 PM',
    venue: 'College Ground',
    capacity: 200,
    registered: 156,
    status: 'upcoming' as const,
    society: 'Sports Society',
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

export default function Events() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
          Events
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Discover and register for upcoming events
        </p>
      </div>

      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {events.map((event) => (
          <EventCard
            key={event.id}
            title={event.title}
            date={event.date}
            venue={event.venue}
            capacity={event.capacity}
            registered={event.registered}
            status={event.status}
            society={event.society}
          />
        ))}
      </motion.div>
    </motion.div>
  )
}
