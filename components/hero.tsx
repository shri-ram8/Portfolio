'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Code2, Download, ExternalLink, User } from 'lucide-react'

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-background via-background to-[#111827]">
      {/* Animated background circles */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute w-96 h-96 rounded-full border border-accent/20"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            top: '10%',
            right: '10%',
          }}
        />
        <motion.div
          className="absolute w-72 h-72 rounded-full border border-primary/20"
          animate={{
            x: [0, -80, 0],
            y: [0, -60, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            bottom: '15%',
            left: '5%',
          }}
        />
      </div>

      <motion.div
        className="relative z-10 px-4 md:px-8 max-w-5xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="mb-6">
          <p className="text-sm uppercase tracking-widest text-primary font-semibold">Backend Software Engineer</p>
          <p className="text-xs text-muted-foreground mt-1">Seeking full-time roles • Immediately available</p>
        </motion.div>

        <motion.div variants={itemVariants}>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 leading-tight">
            <span className="bg-gradient-to-r from-primary via-foreground to-primary bg-clip-text text-transparent">
              Shri Ram M R
            </span>
          </h1>
        </motion.div>

        <motion.div variants={itemVariants}>
          <h2 className="text-lg md:text-xl text-foreground mb-6 font-normal tracking-tight leading-relaxed max-w-3xl mx-auto">
            I build scalable backend systems with Java, Spring Boot, Node.js, and PostgreSQL. <span className="text-primary font-semibold">Multi-tenant architecture</span> • <span className="text-primary font-semibold">Real-time systems</span> • <span className="text-primary font-semibold">Production security</span>
          </h2>
        </motion.div>

        <motion.div variants={itemVariants}>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
            I specialize in distributed systems architecture, authentication & security, and building production-grade applications 
            that handle scale. Currently seeking full-time opportunities at leading tech companies.
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button
            asChild
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-3 text-base rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-primary/30"
          >
            <a href="#projects">Explore Projects</a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border border-primary/50 text-primary hover:bg-primary/10 font-semibold px-8 py-3 text-base rounded-lg transition-all duration-200"
          >
            <a href="/resume.pdf" download="Shri_Ram_MR_Resume.pdf" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Resume
            </a>
          </Button>
        </motion.div>

        <motion.div variants={itemVariants} className="flex gap-4 justify-center">
          <motion.a
            href="https://github.com/shri-ram8"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, y: -2 }}
            className="p-3 rounded-lg bg-card/50 hover:bg-primary/10 text-primary transition-all duration-300 border border-border/50 hover:border-primary/50"
            title="GitHub"
          >
            <Code2 className="w-5 h-5" />
          </motion.a>
          <motion.a
            href="https://linkedin.com/in/shri-ram-m-r"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, y: -2 }}
            className="p-3 rounded-lg bg-card/50 hover:bg-primary/10 text-primary transition-all duration-300 border border-border/50 hover:border-primary/50"
            title="LinkedIn"
          >
            <User className="w-5 h-5" />
          </motion.a>
          <motion.a
            href="mailto:ramsulochana08@gmail.com"
            whileHover={{ scale: 1.1, y: -2 }}
            className="p-3 rounded-lg bg-card/50 hover:bg-primary/10 text-primary transition-all duration-300 border border-border/50 hover:border-primary/50"
            title="Email"
          >
            <ExternalLink className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-primary/40 rounded-full flex items-start justify-center p-2">
          <motion.div
            className="w-1 h-2 bg-primary rounded-full"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  )
}
