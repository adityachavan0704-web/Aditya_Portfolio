import React from 'react'
import { FiGithub, FiLinkedin, FiArrowUp } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'

const socials = [
  { icon: <FiGithub size={18} />, href: 'https://github.com/adityachavan0704-web', label: 'GitHub' },
  { icon: <FiLinkedin size={18} />, href: 'https://www.linkedin.com/in/aditya-chavan-451830384/', label: 'LinkedIn' },
  { icon: <SiLeetcode size={18} />, href: 'https://leetcode.com/u/Aditya_0703/', label: 'LeetCode' },
]

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer style={{
      background: '#060606',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      padding: '2.5rem clamp(1.5rem, 6vw, 6rem)',
    }}>
      <div style={{
        maxWidth: '1100px', margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: '1.25rem',
      }}>
        {/* Left – brand */}
        <div>
          <p style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700, fontSize: '1.1rem', color: 'rgba(255,255,255,0.7)',
            letterSpacing: '-0.02em', marginBottom: '0.25rem',
          }}>
            AC<span style={{ color: 'rgba(255,255,255,0.2)' }}>.</span>
          </p>
          <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.8rem' }}>
            © 2025 Aditya Chavan. All rights reserved.
          </p>
        </div>

        {/* Center – social icons */}
        <div style={{ display: 'flex', gap: '0.6rem' }}>
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              style={{
                width: '38px', height: '38px',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '8px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'rgba(255,255,255,0.4)', textDecoration: 'none',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.background = 'transparent' }}
            >
              {s.icon}
            </a>
          ))}
        </div>

        {/* Right – back to top */}
        <button
          id="back-to-top"
          onClick={scrollTop}
          aria-label="Back to top"
          style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.5rem 1rem',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px', background: 'transparent',
            color: 'rgba(255,255,255,0.45)', fontSize: '0.8rem',
            cursor: 'pointer', fontFamily: "'Inter', sans-serif",
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)' }}
          onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.45)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = 'transparent' }}
        >
          <FiArrowUp size={14} />
          Back to Top
        </button>
      </div>
    </footer>
  )
}
