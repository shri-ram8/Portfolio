'use client'

import { motion } from 'framer-motion'
import { Award, Trophy } from 'lucide-react'

export function Achievements() {
  const achievements = [
    {
      icon: Trophy,
      title: 'Zenith Hackathon Finalist',
      subtitle: 'SSN College of Engineering, 2026',
      description: 'SmartSlot - AI parking system selected from 500+ competitors',
      color: 'text-primary',
    },
    {
      icon: Award,
      title: 'Innovation Funding Program',
      subtitle: 'SSN College of Engineering, 2025',
      description: '₹30,000 grant awarded for IoT + AI health monitoring system',
      color: 'text-accent',
    },
    {
      icon: Trophy,
      title: 'NatWest Code for Purpose',
      subtitle: 'Hackathon, 2026',
      description: 'Solution round finalist - AI conversational analytics platform',
      color: 'text-primary',
    },
    {
      icon: Award,
      title: 'NIT Trichy Technical Eval',
      subtitle: 'Evaluation Round, 2026',
      description: 'Shortlisted for multi-tenant SaaS architecture submission',
      color: 'text-accent',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="achievements" className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Awards & Recognition</span>
        </h2>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {achievements.map((achievement, index) => {
          const Icon = achievement.icon
          return (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative overflow-hidden rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/8 to-accent/8 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <Icon className={`w-10 h-10 ${achievement.color} mb-5`} />
                <h3 className="text-xl font-semibold text-foreground mb-2">{achievement.title}</h3>
                <p className="text-sm font-medium text-primary/80 mb-3">{achievement.subtitle}</p>
                <p className="text-muted-foreground leading-relaxed text-sm">{achievement.description}</p>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
        className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        {[
          { number: '3+', label: 'Major Projects' },
          { number: '4', label: 'Awards & Recognitions' },
          { number: '50+', label: 'Concurrent Users' },
          { number: '10k+', label: 'Queries Processed' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="rounded-lg border border-primary/30 bg-primary/10 backdrop-blur-sm p-6 text-center"
          >
            <p className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.number}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
