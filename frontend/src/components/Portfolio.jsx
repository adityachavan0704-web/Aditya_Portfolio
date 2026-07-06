import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import fakerxImg from '../assets/fakerx.png'
import hiddenPathImg from '../assets/hiddenpathexplorer.png'

const projects = [
  {
    id: 1,
    title: 'SafeRx — AI Prescription Detector',
    desc: 'An AI-powered healthcare security platform that detects fake prescriptions using advanced machine learning and OCR technology. Verifies prescription authenticity in under 3 seconds, protecting patients and empowering doctors.',
    tech: ['React', 'Node.js', 'Machine Learning', 'OCR', 'Express', 'MongoDB'],
    img: fakerxImg,
    github: 'https://github.com/adityachavan0704-web/FakeRx',
    live: 'https://safee-rx.vercel.app',
  },
  {
    id: 2,
    title: 'HiddenPath — Discover Northeast India',
    desc: 'A travel & tourism platform designed to uncover the unexplored beauty of Northeast India. Features real-time maps, crowd insights, curated local experiences, hidden gem discovery (waterfalls, root bridges, caves), and live alerts for weather and road conditions.',
    tech: ['React', 'Node.js', 'Firebase', 'Google Maps API', 'Express', 'MongoDB'],
    img: hiddenPathImg,
    github: 'https://github.com/adityachavan0704-web/Hidden_Path_Explorer',
    live: 'https://hiddenpathexplorer.vercel.app',
  },
]

function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background: '#111',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: '20px',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        maxWidth: '780px',
        margin: '0 auto',
        transition: 'all 0.3s ease',
      }}
      whileHover={{
        y: -6,
        borderColor: 'rgba(255,255,255,0.18)',
        boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
      }}
    >
      {/* Image */}
      <div style={{
        width: '100%',
        height: '320px',
        overflow: 'hidden',
        position: 'relative',
        background: '#0d0d0d',
      }}>
        <img
          src={project.img}
          alt={project.title}
          loading="lazy"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'top',
            transition: 'transform 0.6s ease',
            filter: 'brightness(0.9)',
          }}
          onMouseEnter={(e) => { e.target.style.transform = 'scale(1.04)'; e.target.style.filter = 'brightness(1)' }}
          onMouseLeave={(e) => { e.target.style.transform = 'scale(1)'; e.target.style.filter = 'brightness(0.9)' }}
        />
        {/* Badge overlay */}
        <div style={{
          position: 'absolute', top: '1rem', left: '1rem',
          background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: '8px', padding: '0.3rem 0.8rem',
          color: 'rgba(255,255,255,0.7)', fontSize: '0.73rem', fontWeight: 600,
          letterSpacing: '0.08em', textTransform: 'uppercase',
        }}>
          Featured Project
        </div>
        {/* Live badge */}
        <div style={{
          position: 'absolute', top: '1rem', right: '1rem',
          background: 'rgba(0, 200, 120, 0.15)', backdropFilter: 'blur(10px)',
          border: '1px solid rgba(0, 200, 120, 0.3)',
          borderRadius: '8px', padding: '0.3rem 0.8rem',
          color: 'rgba(0, 210, 130, 0.9)', fontSize: '0.73rem', fontWeight: 600,
          letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: '0.35rem',
        }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'rgba(0, 210, 130, 0.9)', display: 'inline-block', animation: 'pulse 2s infinite' }} />
          Live
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: '1.35rem', fontWeight: 800, color: '#fff',
          marginBottom: '0.75rem', letterSpacing: '-0.02em',
        }}>
          {project.title}
        </h3>
        <p style={{
          color: 'rgba(255,255,255,0.5)', fontSize: '0.92rem',
          lineHeight: 1.75, marginBottom: '1.5rem', flex: 1,
        }}>
          {project.desc}
        </p>

        {/* Tech stack */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.5rem' }}>
          {project.tech.map((t) => (
            <span key={t} style={{
              padding: '0.28rem 0.75rem',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '6px',
              color: 'rgba(255,255,255,0.55)', fontSize: '0.77rem',
              background: 'rgba(255,255,255,0.03)',
              fontWeight: 500,
            }}>
              {t}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            id={`proj-github-${project.id}`}
            style={{
              flex: 1, padding: '0.75rem',
              border: '1px solid rgba(255,255,255,0.14)',
              borderRadius: '10px', textDecoration: 'none',
              color: 'rgba(255,255,255,0.75)', fontSize: '0.88rem', fontWeight: 600,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
              transition: 'all 0.2s ease',
              background: 'rgba(255,255,255,0.03)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'
              e.currentTarget.style.color = '#fff'
              e.currentTarget.style.background = 'rgba(255,255,255,0.07)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.14)'
              e.currentTarget.style.color = 'rgba(255,255,255,0.75)'
              e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
            }}
          >
            <FiGithub size={16} /> GitHub
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            id={`proj-live-${project.id}`}
            style={{
              flex: 1, padding: '0.75rem',
              background: '#fff', color: '#000',
              borderRadius: '10px', textDecoration: 'none',
              fontSize: '0.88rem', fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.88)'
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(255,255,255,0.15)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#fff'
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            <FiExternalLink size={16} /> Live Demo
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export default function Portfolio() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="portfolio" ref={ref} style={{
      background: '#0a0a0a',
      padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 6vw, 6rem)',
      borderTop: '1px solid rgba(255,255,255,0.05)',
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '3.5rem', textAlign: 'center' }}
        >
          <p style={{
            color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem',
            fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase',
            marginBottom: '0.75rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem',
          }}>
            <span style={{ width: '1.5rem', height: '1px', background: 'rgba(255,255,255,0.2)', display: 'inline-block' }} />
            My work
            <span style={{ width: '1.5rem', height: '1px', background: 'rgba(255,255,255,0.2)', display: 'inline-block' }} />
          </p>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800,
            letterSpacing: '-0.03em', color: '#fff', lineHeight: 1.1,
            marginBottom: '1rem',
          }}>
            Portfolio
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.95rem', maxWidth: '420px', margin: '0 auto' }}>
            Real-world projects built with modern technologies.
          </p>
        </motion.div>

        <div className="portfolio-grid">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        .portfolio-grid {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
      `}</style>
    </section>
  )
}
