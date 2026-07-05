'use client'

import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

export function Experience() {
  const experiences = [
    {
      title: 'Backend Software Developer Intern',
      company: 'AssistLana',
      location: 'Puducherry, India',
      period: 'May 2025 – Jun 2025 (Completed)',
      highlights: [
        'Built scalable multi-tenant SaaS supporting 50+ concurrent tenants with sub-100ms latency and zero data leaks',
        'JWT + RBAC authentication with organization-scoped data isolation and role-based access control',
        'PostgreSQL optimization: strategic indexing reduced query time by 60%',
        'Audit logging system for compliance and mutation tracking',
        'Docker containerization for consistent development-to-production deployments',
      ],
      skills: ['Node.js', 'Express.js', 'PostgreSQL', 'Docker', 'JWT', 'RBAC', 'REST APIs', 'Multi-tenant Architecture'],
    },
  ]

  const education = [
    {
      institution: 'SSN College of Engineering',
      degree: 'Bachelor of Engineering in Electronics and Communication',
      cgpa: '7.86',
      period: 'Sep 2023 – May 2027',
      location: 'Chennai, Tamil Nadu',
    },
    {
      institution: 'A.R.L.M Matriculation Higher Secondary School',
      degree: 'Class XII',
      percentage: '93%',
      period: 'Mar 2023',
      location: 'Cuddalore, Tamil Nadu',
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
    <section id="experience" className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Experience & Education</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
        <div>
          <h3 className="text-2xl font-semibold text-foreground mb-8">Work Experience</h3>
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="border-l-2 border-primary/50 pl-6 relative hover:border-primary transition-colors duration-300"
              >
                <div className="absolute w-3 h-3 rounded-full bg-primary left-[-7px] top-2" />
                <h4 className="text-xl font-semibold text-foreground">{exp.title}</h4>
                <p className="text-primary font-medium mb-1">{exp.company}</p>
                <p className="text-sm text-muted-foreground mb-4">
                  {exp.location} • {exp.period}
                </p>
                <ul className="space-y-2 mb-4">
                  {exp.highlights.map((highlight, i) => (
                    <li key={i} className="flex gap-3 text-muted-foreground text-sm">
                      <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill, i) => (
                    <span key={i} className="px-3 py-1 rounded-full bg-card border border-border text-xs text-muted-foreground">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-foreground mb-8">Education</h3>
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {education.map((edu, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="rounded-lg border border-border bg-card/50 backdrop-blur-sm p-6 hover:border-primary/50 transition-colors duration-300"
              >
                <h4 className="text-lg font-semibold text-foreground mb-2">{edu.degree}</h4>
                <p className="text-primary font-medium mb-1">{edu.institution}</p>
                <p className="text-sm text-muted-foreground mb-3">
                  {edu.location} • {edu.period}
                </p>
                <p className="text-sm text-foreground">
                  {edu.cgpa ? `CGPA: ${edu.cgpa}` : `Percentage: ${edu.percentage}`}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
