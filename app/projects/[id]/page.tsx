'use client'

import { projects } from '@/lib/projects-data'
import { notFound } from 'next/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ExternalLink, Code2, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { use } from 'react'

export default function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const project = projects[id]

  if (!project) {
    notFound()
  }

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
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <main className="w-full bg-background">
      {/* Header Navigation */}
      <motion.div 
        className="sticky top-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur-lg"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <Link href="/#projects" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>
          <div className="flex items-center gap-4">
            <Button asChild size="sm" variant="outline">
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <Code2 className="w-4 h-4" />
                GitHub
              </a>
            </Button>
            {project.live && (
              <Button asChild size="sm" className="bg-primary hover:bg-primary/90">
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              </Button>
            )}
          </div>
        </div>
      </motion.div>

      {/* Hero Banner */}
      <motion.div 
        className="relative h-96 bg-gradient-to-br from-primary/20 via-accent/10 to-primary/20 border-b border-border/50"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-full flex flex-col justify-center">
          <motion.div variants={itemVariants}>
            <p className="text-sm uppercase tracking-widest text-primary font-semibold mb-4">Featured Project</p>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">{project.title}</h1>
            <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">{project.tagline}</p>
          </motion.div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-24">
        <motion.div
          className="space-y-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Overview */}
          <motion.section variants={itemVariants}>
            <h2 className="text-3xl font-bold mb-6">Overview</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">{project.overview.summary}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.overview.highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-3 p-4 rounded-lg bg-card/50 border border-border/50">
                  <span className="text-primary font-bold mt-1">▸</span>
                  <span className="text-muted-foreground">{highlight}</span>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Problem Statement */}
          <motion.section variants={itemVariants}>
            <h2 className="text-3xl font-bold mb-6">Problem Statement</h2>
            <div className="p-8 rounded-xl bg-card/50 border border-border/50">
              <p className="text-lg text-muted-foreground leading-relaxed">{project.problemStatement}</p>
            </div>
          </motion.section>

          {/* Architecture */}
          <motion.section variants={itemVariants}>
            <h2 className="text-3xl font-bold mb-6">System Architecture</h2>
            <div className="space-y-6">
              <div className="p-6 rounded-lg bg-card/50 border border-border/50">
                <p className="text-sm text-muted-foreground mb-4 font-mono">{project.systemDesign.diagram}</p>
                <p className="text-muted-foreground leading-relaxed">{project.systemDesign.description}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.systemDesign.components.map((comp, idx) => (
                  <div key={idx} className="p-4 rounded-lg bg-card/50 border border-border/50">
                    <h4 className="font-semibold text-primary mb-2">{comp.name}</h4>
                    <p className="text-sm text-muted-foreground">{comp.responsibility}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Technology Stack */}
          <motion.section variants={itemVariants}>
            <h2 className="text-3xl font-bold mb-6">Technology Stack</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.technologies.map((tech, idx) => (
                <div key={idx} className="p-6 rounded-lg bg-card/50 border border-border/50">
                  <h3 className="font-semibold text-primary mb-4">{tech.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {tech.items.map((item, i) => (
                      <span key={i} className="px-3 py-1.5 rounded-md text-sm font-medium bg-primary/10 text-primary border border-primary/25">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Authentication Flow */}
          <motion.section variants={itemVariants}>
            <h2 className="text-3xl font-bold mb-6">Authentication Flow</h2>
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground">{project.authFlow.description}</p>
              <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                <p className="text-sm text-muted-foreground mb-4 font-mono">{project.authFlow.diagram}</p>
              </div>
              <ol className="space-y-3">
                {project.authFlow.steps.map((step, idx) => (
                  <li key={idx} className="flex gap-4 p-4 rounded-lg bg-card/50 border border-border/50">
                    <span className="font-semibold text-primary flex-shrink-0">{idx + 1}</span>
                    <span className="text-muted-foreground">{step.replace(/^\d+\.\s/, '')}</span>
                  </li>
                ))}
              </ol>
            </div>
          </motion.section>

          {/* Database Design */}
          <motion.section variants={itemVariants}>
            <h2 className="text-3xl font-bold mb-6">Database Design</h2>
            <div className="space-y-6">
              <p className="text-muted-foreground">{project.databaseDesign.description}</p>
              <div className="grid grid-cols-1 gap-4">
                {project.databaseDesign.tables.map((table, idx) => (
                  <div key={idx} className="p-6 rounded-lg bg-card/50 border border-border/50">
                    <h3 className="font-semibold text-primary mb-3">{table.name}</h3>
                    <div className="space-y-2 mb-3">
                      {table.fields.map((field, i) => (
                        <p key={i} className="text-sm text-muted-foreground font-mono">{field}</p>
                      ))}
                    </div>
                    <p className="text-sm text-accent">{table.purpose}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* API Architecture */}
          <motion.section variants={itemVariants}>
            <h2 className="text-3xl font-bold mb-6">API Architecture</h2>
            <div className="space-y-6">
              <p className="text-muted-foreground">{project.apiArchitecture.description}</p>
              <div className="grid grid-cols-1 gap-3">
                {project.apiArchitecture.endpoints.map((endpoint, idx) => (
                  <div key={idx} className="p-4 rounded-lg bg-card/50 border border-border/50 font-mono text-sm">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className={`font-semibold ${
                          endpoint.method === 'GET' ? 'text-accent' :
                          endpoint.method === 'POST' ? 'text-primary' :
                          endpoint.method === 'WS' ? 'text-purple-400' : 'text-muted-foreground'
                        }`}>
                          {endpoint.method}
                        </span>
                        {' '}
                        <span className="text-foreground">{endpoint.path}</span>
                      </div>
                      <span className="text-xs text-muted-foreground flex-shrink-0">{endpoint.description}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Challenges & Solutions */}
          <motion.section variants={itemVariants}>
            <h2 className="text-3xl font-bold mb-6">Engineering Challenges</h2>
            <div className="grid grid-cols-1 gap-6">
              {project.challenges.map((challenge, idx) => (
                <div key={idx} className="p-6 rounded-lg bg-card/50 border border-border/50">
                  <h3 className="text-lg font-semibold text-primary mb-3">{challenge.title}</h3>
                  <p className="text-muted-foreground mb-4">{challenge.description}</p>
                  <div className="p-4 rounded bg-background/50 border-l-2 border-accent">
                    <p className="text-sm font-semibold text-accent mb-2">Solution</p>
                    <p className="text-sm text-muted-foreground">{challenge.solution}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Optimizations */}
          <motion.section variants={itemVariants}>
            <h2 className="text-3xl font-bold mb-6">Performance Optimizations</h2>
            <div className="grid grid-cols-1 gap-6">
              {project.optimizations.map((opt, idx) => (
                <div key={idx} className="p-6 rounded-lg bg-card/50 border border-border/50">
                  <h3 className="text-lg font-semibold text-primary mb-3">{opt.title}</h3>
                  <p className="text-sm text-accent font-semibold mb-3">Impact: {opt.impact}</p>
                  <p className="text-muted-foreground text-sm">{opt.implementation}</p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Security */}
          <motion.section variants={itemVariants}>
            <h2 className="text-3xl font-bold mb-6">Security Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.securityFeatures.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3 p-4 rounded-lg bg-card/50 border border-border/50">
                  <span className="text-primary font-bold mt-1">✓</span>
                  <span className="text-muted-foreground text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Future Improvements */}
          <motion.section variants={itemVariants}>
            <h2 className="text-3xl font-bold mb-6">Roadmap & Future Improvements</h2>
            <ul className="space-y-3">
              {project.futureImprovements.map((improvement, idx) => (
                <li key={idx} className="flex items-center gap-3 p-4 rounded-lg bg-card/50 border border-border/50">
                  <span className="text-primary font-bold">→</span>
                  <span className="text-muted-foreground">{improvement}</span>
                </li>
              ))}
            </ul>
          </motion.section>

          {/* CTA */}
          <motion.section variants={itemVariants} className="pt-12 border-t border-border/50">
            <div className="text-center space-y-6">
              <h2 className="text-3xl font-bold">View the Source Code</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Full implementation details, architecture decisions, and production-grade code available on GitHub.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-3">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                    <Code2 className="w-5 h-5" />
                    GitHub Repository
                  </a>
                </Button>
                <Button asChild variant="outline" className="border-primary/50 text-primary font-semibold px-8 py-3">
                  <Link href="/#projects">View Other Projects</Link>
                </Button>
              </div>
            </div>
          </motion.section>
        </motion.div>
      </div>
    </main>
  )
}
