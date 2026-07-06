import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiCode, FiCpu, FiTrendingUp } from 'react-icons/fi'

const cards = [
  {
    icon: <FiCode size={24} />,
    title: 'Development',
    desc: 'I build responsive web applications and write clean code that is maintainable and scalable.',
  },
  {
    icon: <FiCpu size={24} />,
    title: 'Problem Solving',
    desc: 'I regularly solve coding challenges and strengthen algorithmic thinking through consistent practice.',
  },
  {
    icon: <FiTrendingUp size={24} />,
    title: 'Continuous Learning',
    desc: 'I enjoy learning new frameworks and technologies to stay current with modern development trends.',
  },
]

function SectionLabel({ children }) {
  return (
    <p style={{
      color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem',
      fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase',
      marginBottom: '0.75rem',
      display: 'flex', alignItems: 'center', gap: '0.75rem',
    }}>
      <span style={{ width: '1.5rem', height: '1px', background: 'rgba(255,255,255,0.2)', display: 'inline-block' }} />
      {children}
    </p>
  )
}

export function SectionTitle({ children }) {
  return (
    <h2 style={{
      fontFamily: "'Space Grotesk', sans-serif",
      fontSize: 'clamp(2rem, 4vw, 3rem)',
      fontWeight: 800, letterSpacing: '-0.03em',
      color: '#fff', marginBottom: '1.5rem', lineHeight: 1.1,
    }}>
      {children}
    </h2>
  )
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" ref={ref} style={{
      background: '#0a0a0a',
      padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 6vw, 6rem)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Background accent */}
      <div style={{
        position: 'absolute', top: '-10rem', right: '-10rem',
        width: '40rem', height: '40rem',
        background: 'radial-gradient(circle, rgba(255,255,255,0.02) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionLabel>Who I am</SectionLabel>
          <SectionTitle>About Me</SectionTitle>
        </motion.div>

        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: '4rem', alignItems: 'center', marginBottom: '4rem',
        }}
          className="about-grid"
        >
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p style={{
              color: 'rgba(255,255,255,0.55)', fontSize: '1.05rem',
              lineHeight: 1.9, marginBottom: '1.5rem',
            }}>
              I am <span style={{ color: '#fff', fontWeight: 600 }}>Aditya Chavan</span>, a passionate developer focused on creating clean, user-friendly applications. I enjoy solving DSA problems, learning modern technologies, and building projects that improve my skills.
            </p>
            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.9rem', lineHeight: 1.7 }}>
              Currently pursuing my degree while continuously expanding my technical expertise. I believe in writing clean, maintainable code and building products that genuinely help users.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: '16px', overflow: 'hidden',
              background: 'rgba(255,255,255,0.07)',
            }}
          >
            {[
              { val: '2+', label: 'Projects Built' },
              { val: '100+', label: 'DSA Problems' },
              { val: '5+', label: 'Technologies' },
              { val: '∞', label: 'Curiosity' },
            ].map((s, i) => (
              <div key={i} style={{
                background: '#111111',
                padding: '1.75rem 1.5rem',
                display: 'flex', flexDirection: 'column', alignItems: 'center',
              }}>
                <span style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '2rem', fontWeight: 800, color: '#fff',
                }}>{s.val}</span>
                <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.78rem', marginTop: '0.25rem', letterSpacing: '0.03em' }}>{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}
          className="cards-grid">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
              style={{
                background: '#111',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '16px',
                padding: '2rem 1.75rem',
                transition: 'all 0.3s ease',
                cursor: 'default',
              }}
              whileHover={{
                y: -6,
                borderColor: 'rgba(255,255,255,0.15)',
                boxShadow: '0 16px 48px rgba(0,0,0,0.4)',
              }}
            >
              <div style={{
                width: '48px', height: '48px',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                color: 'rgba(255,255,255,0.7)', marginBottom: '1.25rem',
                background: 'rgba(255,255,255,0.03)',
              }}>
                {card.icon}
              </div>
              <h3 style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '1.1rem', fontWeight: 700,
                color: '#fff', marginBottom: '0.75rem',
              }}>{card.title}</h3>
              <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.9rem', lineHeight: 1.7 }}>{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
          .cards-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 1024px) {
          .cards-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  )
}
