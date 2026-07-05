'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Mail, Code2, User, ExternalLink } from 'lucide-react'

export function Contact() {
  const contacts = [
    {
      icon: Mail,
      label: 'Email',
      value: 'ramsulochana08@gmail.com',
      href: 'mailto:ramsulochana08@gmail.com',
      text: 'Send Email',
    },
    {
      icon: Code2,
      label: 'GitHub',
      value: 'github.com/shri-ram8',
      href: 'https://github.com/shri-ram8',
      text: 'Visit GitHub',
    },
    {
      icon: User,
      label: 'LinkedIn',
      value: 'linkedin.com/in/shri-ram-m-r',
      href: 'https://linkedin.com/in/shri-ram-m-r',
      text: 'Visit LinkedIn',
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="contact" className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Get In Touch</span>
        </h2>
        <p className="text-center text-muted-foreground text-lg mb-16 max-w-2xl mx-auto">
          Actively seeking Backend Engineer roles. Reach out via email, GitHub, or LinkedIn.
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-0"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {contacts.map((contact, index) => {
          const Icon = contact.icon
          return (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm p-6 hover:border-primary/50 transition-all duration-300"
            >
              <Icon className="w-6 h-6 text-primary mb-3" />
              <h3 className="text-base font-semibold text-foreground mb-1">{contact.label}</h3>
              <p className="text-xs text-muted-foreground mb-4 truncate">{contact.value}</p>
              <Button
                asChild
                variant="outline"
                className="w-full bg-primary/10 text-primary hover:bg-primary/20 border-primary/30 font-medium text-sm py-2"
              >
                <a href={contact.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                  {contact.text}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </Button>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}
