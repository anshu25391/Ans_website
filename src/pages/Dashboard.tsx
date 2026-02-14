// FILE: src/pages/Dashboard.tsx
import { motion } from 'framer-motion'
import { Users, Calendar, TrendingUp, Activity } from 'lucide-react'
import {
  LineChart,
  Line,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
} from 'recharts'
import { GlassCard } from '../components/GlassCard'
import { StatCard } from '../components/StatCard'

const lineData = [
  { name: 'Jan', members: 120, events: 8 },
  { name: 'Feb', members: 185, events: 12 },
  { name: 'Mar', members: 240, events: 15 },
  { name: 'Apr', members: 320, events: 18 },
  { name: 'May', members: 380, events: 22 },
  { name: 'Jun', members: 420, events: 25 },
]

const doughnutData = [
  { name: 'Tech', value: 35, color: '#00f5ff' },
  { name: 'Cultural', value: 25, color: '#a855f7' },
  { name: 'Sports', value: 20, color: '#22c55e' },
  { name: 'Literary', value: 15, color: '#f59e0b' },
  { name: 'Other', value: 5, color: '#64748b' },
]

const recentActivity = [
  { id: 1, text: 'New member joined Coding Club', time: '2 min ago' },
  { id: 2, text: 'Tech Fest registration opened', time: '15 min ago' },
  { id: 3, text: 'Dance Society practice at 4 PM', time: '1 hour ago' },
  { id: 4, text: 'Photography workshop tomorrow', time: '2 hours ago' },
]

const upcomingEvents = [
  { id: 1, name: 'Hackathon 2025', date: 'Feb 15', society: 'Tech Club' },
  { id: 2, name: 'Dance Competition', date: 'Feb 18', society: 'Cultural' },
  { id: 3, name: 'Quiz Night', date: 'Feb 20', society: 'Literary' },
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

export default function Dashboard() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
          Dashboard
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Welcome back! Here's your society overview.
        </p>
      </div>

      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <StatCard
          title="Total Societies"
          value={24}
          icon={Users}
          trend={{ value: 12, positive: true }}
          color="cyan"
        />
        <StatCard
          title="Upcoming Events"
          value={18}
          icon={Calendar}
          trend={{ value: 5, positive: true }}
          color="purple"
        />
        <StatCard
          title="Active Members"
          value={1247}
          icon={TrendingUp}
          trend={{ value: 8, positive: true }}
        />
        <StatCard
          title="This Week"
          value={6}
          icon={Activity}
          trend={{ value: 2, positive: false }}
          color="purple"
        />
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <GlassCard className="lg:col-span-2 p-6">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">
            Growth Overview
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  className="stroke-slate-200 dark:stroke-slate-700"
                />
                <XAxis
                  dataKey="name"
                  className="text-xs"
                  stroke="currentColor"
                />
                <YAxis className="text-xs" stroke="currentColor" />
                <Tooltip
                  contentStyle={{
                    borderRadius: '1rem',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(255,255,255,0.1)',
                    backdropFilter: 'blur(16px)',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="members"
                  stroke="#00f5ff"
                  strokeWidth={2}
                  dot={{ fill: '#00f5ff' }}
                />
                <Line
                  type="monotone"
                  dataKey="events"
                  stroke="#a855f7"
                  strokeWidth={2}
                  dot={{ fill: '#a855f7' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">
            Society Distribution
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={doughnutData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {doughnutData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: '1rem',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(255,255,255,0.1)',
                    backdropFilter: 'blur(16px)',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">
            Recent Activity
          </h3>
          <ul className="space-y-4">
            {recentActivity.map((item) => (
              <li
                key={item.id}
                className="flex items-center gap-4 py-3 border-b border-white/10 last:border-0"
              >
                <div className="h-2 w-2 rounded-full bg-neon-cyan animate-pulse" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-700 dark:text-slate-300 truncate">
                    {item.text}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-500">
                    {item.time}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">
            Upcoming Events
          </h3>
          <ul className="space-y-4">
            {upcomingEvents.map((event) => (
              <li
                key={event.id}
                className="flex items-center justify-between py-3 border-b border-white/10 last:border-0"
              >
                <div>
                  <p className="text-sm font-medium text-slate-800 dark:text-white">
                    {event.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {event.society}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-2xl bg-neon-purple/20 text-neon-purple text-xs font-medium">
                  {event.date}
                </span>
              </li>
            ))}
          </ul>
        </GlassCard>
      </motion.div>
    </motion.div>
  )
}
