'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowRight, Code2, Zap } from 'lucide-react'
import Link from 'next/link'
import { projects } from '@/lib/projects-data'

export function Projects() {
  const featuredProjects = Object.values(projects).filter(p => p.featured)
  // CipherLink first (flagship), then others
  const sortedProjects = featuredProjects.sort((a) => a.id === 'cipherlink' ? -1 : 1)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="projects" className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Case Studies</span>
        </h2>
        <p className="text-center text-muted-foreground text-lg mb-20 max-w-3xl mx-auto">
          Deep dives into production-grade systems. Each case study documents architecture decisions, engineering challenges, and technical implementation details.
        </p>
      </motion.div>

      {/* Projects Grid */}
      <motion.div
        className="space-y-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {sortedProjects.map((project, index) => {
          const isFlagship = project.id === 'cipherlink'
          
          return (
            <motion.div 
              key={project.id} 
              variants={itemVariants}
              className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 flex flex-col ${
                isFlagship
                  ? 'border-primary/50 bg-gradient-to-br from-card/80 via-card/50 to-card/30 backdrop-blur-sm hover:border-primary hover:shadow-2xl hover:shadow-primary/20 md:flex-row'
                  : 'border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10'
              }`}
            >
              {/* Flagship Badge */}
              {isFlagship && (
                <div className="absolute top-4 right-4 z-10 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/20 border border-primary/50 backdrop-blur-sm">
                  <Zap className="w-4 h-4 text-primary" />
                  <span className="text-xs font-semibold text-primary uppercase">Flagship Project</span>
                </div>
              )}

              {/* Left: Image Section */}
              <div className={`relative overflow-hidden bg-gradient-to-br from-primary/15 via-accent/5 to-primary/15 ${
                isFlagship ? 'md:w-2/5 h-72 md:h-auto md:min-h-full' : 'h-56'
              }`}>
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className={`font-bold text-primary/40 ${isFlagship ? 'text-6xl' : 'text-5xl'}`}>
                      {project.title.split('–')[0]}
                    </div>
                    <p className="text-sm text-muted-foreground font-medium mt-3">{project.year}</p>
                  </div>
                </div>
              </div>

              {/* Right: Content Section */}
              <div className={`flex flex-col flex-grow ${isFlagship ? 'md:w-3/5 p-10' : 'p-8'}`}>
                {/* Title and Tagline */}
                <div className="mb-6">
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-200">
                    {project.title.split('–')[0]}
                  </h3>
                  <p className="text-primary font-semibold text-sm">{project.tagline}</p>
                </div>

                {/* Description */}
                <p className={`text-muted-foreground mb-6 flex-grow leading-relaxed ${isFlagship ? 'text-base' : 'text-sm'}`}>
                  {project.overview.summary}
                </p>

                {/* Key Highlights */}
                <div className="mb-8 space-y-2">
                  {project.overview.highlights.slice(0, isFlagship ? 4 : 3).map((highlight, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="text-primary font-bold mt-1 text-xs">✓</span>
                      <span>{highlight}</span>
                    </div>
                  ))}
                  {project.overview.highlights.length > (isFlagship ? 4 : 3) && (
                    <div className="text-xs text-primary font-semibold pt-2">
                      +{project.overview.highlights.length - (isFlagship ? 4 : 3)} more features →
                    </div>
                  )}
                </div>

                {/* Tech Stack */}
                <div className="mb-8">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">Tech Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((cat, idx) =>
                      cat.items.slice(0, 2).map((tech, i) => (
                        <span 
                          key={`${idx}-${i}`}
                          className="px-2.5 py-1 rounded text-xs font-medium bg-primary/10 text-primary border border-primary/25"
                        >
                          {tech}
                        </span>
                      ))
                    )}
                    {project.technologies.reduce((sum, cat) => sum + cat.items.length, 0) > 6 && (
                      <span className="px-2.5 py-1 rounded text-xs font-medium bg-primary/10 text-primary border border-primary/25">
                        +{project.technologies.reduce((sum, cat) => sum + cat.items.length, 0) - 6} more
                      </span>
                    )}
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex gap-3 pt-4">
                  <Button
                    asChild
                    className={`${
                      isFlagship 
                        ? 'bg-primary hover:bg-primary/90 text-primary-foreground flex-1' 
                        : 'bg-primary/20 text-primary hover:bg-primary/30 border border-primary/30 flex-1'
                    } font-semibold transition-all duration-200`}
                  >
                    <Link href={`/projects/${project.id}`} className="flex items-center justify-center gap-2">
                      Read Case Study
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="border border-primary/30 text-primary hover:bg-primary/10 font-medium transition-all duration-200"
                  >
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                      <Code2 className="w-4 h-4" />
                      Code
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Closing CTA */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        viewport={{ once: true }}
        className="mt-20 text-center"
      >
        <p className="text-muted-foreground mb-6">
          Each case study includes architecture diagrams, security analysis, performance optimizations, and engineering decisions.
        </p>
      </motion.div>
    </section>
  )
}
