import React from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiExternalLink, FiEye } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'
import profileImg from '../assets/profile.png'

const socialLinks = [
  { icon: <FiGithub size={22} />, href: 'https://github.com/adityachavan0704-web', label: 'GitHub' },
  { icon: <FiLinkedin size={22} />, href: 'https://www.linkedin.com/in/aditya-chavan-451830384/', label: 'LinkedIn' },
  { icon: <SiLeetcode size={22} />, href: 'https://leetcode.com/u/Aditya_0703/', label: 'LeetCode' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }
  })
}

export default function Hero() {
  const handleScroll = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '70px',
      }}
    >
      {/* LEFT SIDE – text content */}
      <div style={{
        background: '#0a0a0a',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 'clamp(2rem, 6vw, 6rem)',
        position: 'relative',
        zIndex: 2,
      }}>
        {/* Subtle grid lines */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          {/* Greeting */}
          <motion.p
            custom={0} variants={fadeUp} initial="hidden" animate="visible"
            style={{
              color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem',
              fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase',
              marginBottom: '1rem',
              display: 'flex', alignItems: 'center', gap: '0.75rem',
            }}
          >
            <span style={{ width: '2rem', height: '1px', background: 'rgba(255,255,255,0.25)', display: 'inline-block' }} />
            Hi, I am
          </motion.p>

          {/* Name */}
          <motion.h1
            custom={1} variants={fadeUp} initial="hidden" animate="visible"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(2.8rem, 5vw, 5rem)',
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              color: '#fff',
              marginBottom: '0.75rem',
            }}
          >
            Aditya<br />
            <span style={{
              color: '#fff',
            }}>Chavan</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            custom={2} variants={fadeUp} initial="hidden" animate="visible"
            style={{
              color: 'rgba(255,255,255,0.55)', fontSize: 'clamp(0.85rem, 1.4vw, 1rem)',
              fontWeight: 400, lineHeight: 1.5, marginBottom: '1.5rem',
              letterSpacing: '0.01em',
            }}
          >
            Aspiring Software Developer &nbsp;|&nbsp; Frontend Developer &nbsp;|&nbsp; Problem Solver
          </motion.p>

          {/* Divider */}
          <motion.div
            custom={2.5} variants={fadeUp} initial="hidden" animate="visible"
            style={{ width: '3rem', height: '2px', background: 'rgba(255,255,255,0.2)', marginBottom: '1.5rem' }}
          />

          {/* Description */}
          <motion.p
            custom={3} variants={fadeUp} initial="hidden" animate="visible"
            style={{
              color: 'rgba(255,255,255,0.45)', fontSize: '0.95rem',
              lineHeight: 1.8, marginBottom: '2.5rem', maxWidth: '460px',
            }}
          >
            I enjoy building web applications, solving coding problems, and learning new technologies.
          </motion.p>

          {/* Social Icons */}
          <motion.div
            custom={4} variants={fadeUp} initial="hidden" animate="visible"
            style={{ display: 'flex', gap: '0.75rem', marginBottom: '2.5rem' }}
          >
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                style={{
                  width: '44px', height: '44px',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: '10px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'rgba(255,255,255,0.6)',
                  textDecoration: 'none',
                  transition: 'all 0.25s ease',
                  background: 'rgba(255,255,255,0.03)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.1)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'
                  e.currentTarget.style.color = '#fff'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'
                  e.currentTarget.style.color = 'rgba(255,255,255,0.6)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                {s.icon}
              </a>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            custom={5} variants={fadeUp} initial="hidden" animate="visible"
            style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}
          >
            <button
              id="btn-view-projects"
              onClick={() => handleScroll('#portfolio')}
              style={{
                padding: '0.75rem 1.75rem',
                background: '#fff', color: '#000',
                border: 'none', borderRadius: '10px',
                fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer',
                transition: 'all 0.25s ease',
                letterSpacing: '0.01em',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.85)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              View Projects
            </button>
            <button
              id="btn-contact"
              onClick={() => handleScroll('#contact')}
              style={{
                padding: '0.75rem 1.75rem',
                background: 'transparent', color: '#fff',
                border: '1px solid rgba(255,255,255,0.2)', borderRadius: '10px',
                fontWeight: 500, fontSize: '0.9rem', cursor: 'pointer',
                transition: 'all 0.25s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              Contact Me
            </button>
            <a
              id="btn-resume"
              href="/Aditya_Chavan_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '0.75rem 1.75rem',
                background: 'transparent', color: 'rgba(255,255,255,0.6)',
                border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px',
                fontWeight: 500, fontSize: '0.9rem', cursor: 'pointer',
                transition: 'all 0.25s ease', textDecoration: 'none',
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.transform = 'translateY(-2px)' }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              <FiEye size={16} />
              View Resume
            </a>
          </motion.div>
        </div>
      </div>

      {/* RIGHT SIDE – dark photo panel */}
      <div style={{
        background: '#111111',
        position: 'relative',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        overflow: 'hidden',
      }}>
        {/* Angled divider on left edge */}
        <div style={{
          position: 'absolute',
          top: 0, left: '-60px',
          width: '120px', height: '100%',
          background: '#0a0a0a',
          transform: 'skewX(-4deg)',
          zIndex: 2,
        }} />

        {/* Subtle radial glow behind person */}
        <div style={{
          position: 'absolute',
          bottom: 0, left: '50%',
          transform: 'translateX(-50%)',
          width: '70%', height: '70%',
          background: 'radial-gradient(ellipse at bottom, rgba(255,255,255,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 1,
        }} />

        {/* Dot grid pattern */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          pointerEvents: 'none',
          zIndex: 1,
        }} />

        {/* Profile photo */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'relative', zIndex: 3,
            width: '78%',
            maxWidth: '420px',
            marginBottom: 0,
            marginTop: '-8%',
          }}
        >
          <img
            src={profileImg}
            alt="Aditya Chavan"
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              filter: 'drop-shadow(0 -20px 60px rgba(255,255,255,0.06))',
            }}
          />
        </motion.div>

        {/* Name tag bottom-right */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 1, ease: 'easeOut' }}
          style={{
            position: 'absolute', bottom: '2.5rem', right: '2rem', zIndex: 4,
            textAlign: 'right',
          }}
        >
          <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Software Developer</p>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.85rem', fontWeight: 600, fontFamily: "'Space Grotesk', sans-serif" }}>Aditya Chavan</p>
        </motion.div>
      </div>

      {/* Responsive: stack on mobile */}
      <style>{`
        @media (max-width: 768px) {
          #hero { grid-template-columns: 1fr !important; }
          #hero > div:last-child { min-height: 55vw; }
          #hero > div:last-child > div:nth-child(1) { display: none !important; }
        }
      `}</style>
    </section>
  )
}
