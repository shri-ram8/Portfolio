'use client'

import { motion } from 'framer-motion'
import { Code2, User, Mail, ExternalLink } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      icon: Code2,
      href: 'https://github.com/shri-ram8',
      label: 'GitHub',
    },
    {
      icon: User,
      href: 'https://linkedin.com/in/shri-ram-m-r',
      label: 'LinkedIn',
    },
    {
      icon: Mail,
      href: 'mailto:ramsulochana08@gmail.com',
      label: 'Email',
    },
  ]

  return (
    <footer className="border-t border-border/50 bg-background/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8"
        >
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-3">Shri Ram M R</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">Backend & Full Stack Engineer. Building scalable systems at the intersection of software architecture and engineering excellence.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#about" className="hover:text-primary transition-colors duration-200">
                  About
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-primary transition-colors duration-200">
                  Projects
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-primary transition-colors duration-200">
                  Skills
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-primary transition-colors duration-200">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">Connect</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors duration-200 border border-primary/20"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                )
              })}
            </div>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-border/50 my-8" />

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between text-xs text-muted-foreground"
        >
          <p>© {currentYear} Shri Ram M R. All rights reserved.</p>
          <p className="flex items-center gap-1 mt-4 md:mt-0">
            Crafted with <span className="text-primary">❤</span> using Next.js, React & Tailwind CSS
          </p>
        </motion.div>

        {/* Scroll to top button */}
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="mt-8 mx-auto flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-200 outline-offset-2 focus-visible:outline-2 focus-visible:outline-primary"
          aria-label="Scroll back to top of page"
        >
          Scroll to top
          <span aria-hidden="true">↑</span>
        </motion.button>
      </div>
    </footer>
  )
}
