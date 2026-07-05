'use client'

import { motion } from 'framer-motion'
import { Code2, Database, Zap, Shield } from 'lucide-react'

export function About() {
  const cards = [
    {
      icon: Code2,
      title: 'Backend Architecture',
      description: 'Expert in designing scalable REST APIs and microservices with Spring Boot and Node.js. Proficient in system design, database optimization, and production-ready deployments.',
    },
    {
      icon: Zap,
      title: 'Real-time Systems',
      description: 'Specialized in WebSocket architectures, concurrent request handling, and distributed systems. Built applications supporting 50+ concurrent tenants with sub-100ms latency.',
    },
    {
      icon: Database,
      title: 'Data Management',
      description: 'Deep expertise in PostgreSQL schema design, query optimization, indexing strategies, and building scalable multi-tenant data architectures with strict isolation.',
    },
    {
      icon: Shield,
      title: 'Security & Auth',
      description: 'Implemented end-to-end encryption, JWT-based authentication, RBAC, AES-256 encryption, and secure API rate limiting in production systems.',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="about" className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Engineering Expertise</span>
        </h2>
        <p className="text-center text-muted-foreground text-lg mb-16 max-w-3xl mx-auto">
          Passionate about designing robust backend systems that scale. I focus on clean architecture, security-first development, 
          and building systems that solve real problems at scale.
        </p>
      </motion.div>
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {cards.map((card, index) => {
          const Icon = card.icon
          return (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative overflow-hidden rounded-xl border border-border bg-card/50 backdrop-blur-sm p-8 hover:border-primary/50 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <Icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3 text-foreground">{card.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{card.description}</p>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="border border-primary/20 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 backdrop-blur-sm p-8 md:p-12"
      >
        <h3 className="text-2xl font-semibold text-foreground mb-6">Engineering Approach</h3>
        <p className="text-muted-foreground leading-relaxed text-base mb-6">
          I build backend systems with <span className="text-foreground font-medium">security and scalability as first-class citizens</span>. 
          Currently at AssistLana building multi-tenant SaaS supporting 50+ concurrent tenants. Expertise: REST APIs with sub-100ms latency, 
          PostgreSQL query optimization (60% improvement), WebSocket real-time systems, and production-grade architecture.
        </p>
        <p className="text-foreground text-sm font-medium">
          Seeking: Full-time Backend Engineer roles at Microsoft, Google, Amazon, Atlassian, Stripe, Vercel
        </p>
      </motion.div>
    </section>
  )
}
