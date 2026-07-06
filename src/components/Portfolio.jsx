import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import proj1 from '../assets/proj1.png'
import proj2 from '../assets/proj2.png'
import proj3 from '../assets/proj3.png'
import proj4 from '../assets/proj4.png'

const projects = [
  {
    id: 1,
    title: 'Portfolio Website',
    desc: 'A modern, responsive personal portfolio built with React and Tailwind CSS featuring smooth animations and clean design.',
    tech: ['React', 'Tailwind CSS', 'Framer Motion'],
    img: proj1,
    github: 'https://github.com/adityachavan0704-web',
    live: '#',
  },
  {
    id: 2,
    title: 'Weather App',
    desc: 'A real-time weather application that fetches live data from a weather API with location-based forecasting.',
    tech: ['JavaScript', 'Weather API', 'CSS'],
    img: proj2,
    github: 'https://github.com/adityachavan0704-web',
    live: '#',
  },
  {
    id: 3,
    title: 'Task Manager',
    desc: 'A full-stack task management app with Kanban board, authentication, and real-time updates using MERN stack.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    img: proj3,
    github: 'https://github.com/adityachavan0704-web',
    live: '#',
  },
  {
    id: 4,
    title: 'LeetCode Tracker',
    desc: 'A dashboard to track LeetCode progress with problem counts, difficulty breakdown, and daily streak visualization.',
    tech: ['React', 'Firebase', 'Chart.js'],
    img: proj4,
    github: 'https://github.com/adityachavan0704-web',
    live: '#',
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
        borderRadius: '16px',
        overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
        transition: 'all 0.3s ease',
      }}
      whileHover={{
        y: -6,
        borderColor: 'rgba(255,255,255,0.15)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
      }}
    >
      {/* Image */}
      <div style={{
        width: '100%', height: '200px',
        overflow: 'hidden', position: 'relative',
        background: '#0d0d0d',
      }}>
        <img
          src={project.img}
          alt={project.title}
          loading="lazy"
          style={{
            width: '100%', height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease',
            filter: 'brightness(0.85)',
          }}
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
        />
        {/* Number overlay */}
        <div style={{
          position: 'absolute', top: '1rem', left: '1rem',
          background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '8px', padding: '0.25rem 0.6rem',
          color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', fontWeight: 600,
          letterSpacing: '0.05em',
        }}>
          0{project.id}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: '1.1rem', fontWeight: 700, color: '#fff',
          marginBottom: '0.6rem',
        }}>
          {project.title}
        </h3>
        <p style={{
          color: 'rgba(255,255,255,0.45)', fontSize: '0.88rem',
          lineHeight: 1.7, marginBottom: '1.25rem', flex: 1,
        }}>
          {project.desc}
        </p>

        {/* Tech stack */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
          {project.tech.map((t) => (
            <span key={t} style={{
              padding: '0.25rem 0.65rem',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '6px',
              color: 'rgba(255,255,255,0.5)', fontSize: '0.76rem',
              background: 'rgba(255,255,255,0.02)',
            }}>
              {t}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: '0.6rem' }}>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            id={`proj-github-${project.id}`}
            style={{
              flex: 1, padding: '0.6rem',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '8px', textDecoration: 'none',
              color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', fontWeight: 500,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem',
              transition: 'all 0.2s ease',
              background: 'rgba(255,255,255,0.02)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.28)'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.06)' }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; e.currentTarget.style.background = 'rgba(255,255,255,0.02)' }}
          >
            <FiGithub size={15} /> GitHub
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            id={`proj-live-${project.id}`}
            style={{
              flex: 1, padding: '0.6rem',
              background: '#fff', color: '#000',
              borderRadius: '8px', textDecoration: 'none',
              fontSize: '0.85rem', fontWeight: 600,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.85)'; e.currentTarget.style.transform = 'translateY(-1px)' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            <FiExternalLink size={15} /> Live Demo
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
          style={{ marginBottom: '3.5rem' }}
        >
          <p style={{
            color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem',
            fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase',
            marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.75rem',
          }}>
            <span style={{ width: '1.5rem', height: '1px', background: 'rgba(255,255,255,0.2)', display: 'inline-block' }} />
            My work
          </p>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800,
            letterSpacing: '-0.03em', color: '#fff', lineHeight: 1.1,
          }}>
            Portfolio
          </h2>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '1.25rem',
        }}
          className="portfolio-grid"
        >
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .portfolio-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
