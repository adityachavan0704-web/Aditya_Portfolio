import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const skillGroups = [
  {
    label: 'USING NOW',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Git', 'Figma', 'C++'],
  },
  {
    label: 'LEARNING',
    skills: ['Node.js', 'MongoDB', 'Express', 'TypeScript', 'Next.js'],
  },
  {
    label: 'OTHER SKILLS',
    skills: ['Problem Solving', 'DSA', 'Teamwork', 'Communication'],
  },
]

const techColors = {
  'HTML': '#e44d26', 'CSS': '#264de4', 'JavaScript': '#f7df1e',
  'React': '#61dafb', 'Tailwind CSS': '#38bdf8', 'Git': '#f05032',
  'Figma': '#a259ff', 'C++': '#00599c',
  'Node.js': '#68a063', 'MongoDB': '#47a248', 'Express': '#aaa',
  'TypeScript': '#3178c6', 'Next.js': '#fff',
  'Problem Solving': '#fff', 'DSA': '#fff', 'Teamwork': '#fff', 'Communication': '#fff',
}

function SkillBadge({ name, delay }) {
  const color = techColors[name] || '#fff'
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -3, borderColor: `${color}40` }}
      style={{
        padding: '0.6rem 1.1rem',
        border: '1px solid rgba(255,255,255,0.09)',
        borderRadius: '8px',
        background: 'rgba(255,255,255,0.025)',
        display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
        cursor: 'default', transition: 'all 0.25s ease',
      }}
    >
      <span style={{
        width: '6px', height: '6px', borderRadius: '50%',
        background: color, opacity: 0.85, flexShrink: 0,
      }} />
      <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.88rem', fontWeight: 500, whiteSpace: 'nowrap' }}>
        {name}
      </span>
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" ref={ref} style={{
      background: '#0d0d0d',
      padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 6vw, 6rem)',
      position: 'relative',
      borderTop: '1px solid rgba(255,255,255,0.05)',
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '3.5rem' }}
        >
          <p style={{
            color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem',
            fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase',
            marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.75rem',
          }}>
            <span style={{ width: '1.5rem', height: '1px', background: 'rgba(255,255,255,0.2)', display: 'inline-block' }} />
            What I know
          </p>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800,
            letterSpacing: '-0.03em', color: '#fff', lineHeight: 1.1,
          }}>
            Skills &amp; Technologies
          </h2>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + gi * 0.12 }}
            >
              <div style={{
                display: 'flex', alignItems: 'center', gap: '1rem',
                marginBottom: '1.25rem',
              }}>
                <p style={{
                  color: 'rgba(255,255,255,0.25)', fontSize: '0.72rem',
                  fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase',
                }}>
                  {group.label}
                </p>
                <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.05)' }} />
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                {group.skills.map((skill, i) => (
                  <SkillBadge key={skill} name={skill} delay={0.15 + gi * 0.1 + i * 0.04} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Visual bar accent at bottom */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.8, ease: 'easeOut' }}
          style={{
            marginTop: '4rem',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
            transformOrigin: 'left',
          }}
        />
      </div>
    </section>
  )
}
