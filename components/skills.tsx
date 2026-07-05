'use client'

import { motion } from 'framer-motion'

export function Skills() {
  const skillCategories = [
    {
      category: 'Programming Languages',
      skills: ['Java', 'C++', 'Python', 'JavaScript', 'TypeScript', 'SQL'],
    },
    {
      category: 'Backend',
      skills: ['Spring Boot', 'Spring Security', 'Spring WebSocket', 'Node.js', 'Express.js', 'Flask', 'RESTful APIs', 'JWT'],
    },
    {
      category: 'Frontend',
      skills: ['React.js', 'Next.js', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Zustand'],
    },
    {
      category: 'Databases',
      skills: ['PostgreSQL', 'Supabase', 'SQL', 'RDBMS', 'Database Design', 'Query Optimization'],
    },
    {
      category: 'Cloud & DevOps',
      skills: ['Docker', 'Docker Compose', 'Git', 'GitHub', 'CI/CD', 'Containerization'],
    },
    {
      category: 'Security & Architecture',
      skills: ['RBAC', 'AES-256 Encryption', 'End-to-End Encryption', 'JWT Auth', 'API Rate Limiting', 'Multi-Tenant Architecture'],
    },
    {
      category: 'Developer Tools',
      skills: ['VS Code', 'IntelliJ IDEA', 'Visual Studio', 'Postman', 'Git', 'GitHub'],
    },
    {
      category: 'AI & ML',
      skills: ['Google Gemini AI', 'NLP', 'OCR', 'ANPR', 'Random Forest', 'XGBoost'],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  }

  return (
    <section id="skills" className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Skills & Expertise</span>
        </h2>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {skillCategories.map((skillGroup, index) => (
          <motion.div 
            key={index} 
            variants={itemVariants} 
            className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm p-8 hover:border-primary/50 transition-all duration-300 group"
          >
            <h3 className="text-lg font-semibold text-primary mb-5 flex items-center gap-2">
              <span className="w-1 h-6 bg-primary rounded-full"></span>
              {skillGroup.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {skillGroup.skills.map((skill, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="px-3 py-2 rounded-md bg-primary/10 text-primary text-sm font-medium border border-primary/25 hover:bg-primary/20 hover:border-primary/50 transition-all duration-200 cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Proficiency Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
        className="mt-16 rounded-xl border border-border/50 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 backdrop-blur-sm p-8 md:p-12"
      >
        <h3 className="text-xl font-semibold text-foreground mb-6">Technical Proficiency</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { area: 'Backend Development', level: '95%', description: 'Expert in building scalable backend systems' },
            { area: 'Database Design', level: '90%', description: 'Optimized schema design and query performance' },
            { area: 'Full Stack', level: '85%', description: 'End-to-end application development' },
          ].map((item, i) => (
            <div key={i} className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-foreground">{item.area}</span>
                <span className="text-primary font-bold">{item.level}</span>
              </div>
              <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary to-accent"
                  initial={{ width: 0 }}
                  whileInView={{ width: item.level }}
                  transition={{ duration: 1, delay: 0.2 }}
                  viewport={{ once: true }}
                />
              </div>
              <p className="text-xs text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
