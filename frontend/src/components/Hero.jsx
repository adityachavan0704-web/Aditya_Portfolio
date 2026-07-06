import React, { useEffect, useRef } from 'react'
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
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600&display=swap');

        #hero {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          position: relative;
          overflow: hidden;
          padding-top: 70px;
        }

        /* ── LEFT PANEL ── */
        .hero-left {
          background: #e8e8e8;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: clamp(2rem, 6vw, 6rem);
          position: relative;
          z-index: 2;
        }

        /* Subtle line-grid on left */
        .hero-left::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none;
        }

        .hero-greeting {
          color: rgba(0,0,0,0.45);
          font-size: 0.85rem;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-family: 'Inter', sans-serif;
        }

        .hero-greeting-line {
          width: 2rem;
          height: 1px;
          background: rgba(0,0,0,0.25);
          display: inline-block;
        }

        .hero-name {
          font-family: 'Space Grotesk', sans-serif;
          font-size: clamp(3rem, 5.5vw, 5.5rem);
          font-weight: 800;
          line-height: 1.05;
          letter-spacing: -0.03em;
          color: #111;
          margin-bottom: 0.75rem;
        }

        .hero-tagline {
          color: rgba(0,0,0,0.5);
          font-size: clamp(0.85rem, 1.4vw, 1rem);
          font-weight: 400;
          line-height: 1.5;
          margin-bottom: 1.5rem;
          letter-spacing: 0.01em;
          font-family: 'Inter', sans-serif;
        }

        .hero-divider {
          width: 3rem;
          height: 2px;
          background: rgba(0,0,0,0.15);
          margin-bottom: 1.5rem;
        }

        .hero-desc {
          color: rgba(0,0,0,0.5);
          font-size: 0.95rem;
          line-height: 1.8;
          margin-bottom: 2.5rem;
          max-width: 460px;
          font-family: 'Inter', sans-serif;
        }

        .hero-social-link {
          width: 44px;
          height: 44px;
          border: 1px solid rgba(0,0,0,0.15);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(0,0,0,0.55);
          text-decoration: none;
          transition: all 0.25s ease;
          background: rgba(0,0,0,0.04);
        }

        .hero-social-link:hover {
          background: rgba(0,0,0,0.1);
          border-color: rgba(0,0,0,0.3);
          color: #000;
          transform: translateY(-2px);
        }

        .hero-btn-primary {
          padding: 0.75rem 1.75rem;
          background: #111;
          color: #fff;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.25s ease;
          letter-spacing: 0.01em;
          font-family: 'Inter', sans-serif;
        }

        .hero-btn-primary:hover {
          background: #333;
          transform: translateY(-2px);
        }

        .hero-btn-outline {
          padding: 0.75rem 1.75rem;
          background: transparent;
          color: #111;
          border: 1px solid rgba(0,0,0,0.25);
          border-radius: 10px;
          font-weight: 500;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.25s ease;
          font-family: 'Inter', sans-serif;
        }

        .hero-btn-outline:hover {
          border-color: rgba(0,0,0,0.5);
          background: rgba(0,0,0,0.05);
          transform: translateY(-2px);
        }

        .hero-btn-resume {
          padding: 0.75rem 1.75rem;
          background: transparent;
          color: rgba(0,0,0,0.55);
          border: 1px solid rgba(0,0,0,0.15);
          border-radius: 10px;
          font-weight: 500;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.25s ease;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-family: 'Inter', sans-serif;
        }

        .hero-btn-resume:hover {
          border-color: rgba(0,0,0,0.3);
          color: #111;
          transform: translateY(-2px);
        }

        /* ── RIGHT PANEL ── */
        .hero-right {
          background: #111111;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          gap: 1.8rem;
        }

        /* Angled left-edge divider */
        .hero-right-divider {
          position: absolute;
          top: 0;
          left: -60px;
          width: 120px;
          height: 100%;
          background: #e8e8e8;
          transform: skewX(-4deg);
          z-index: 2;
        }

        /* Dot grid */
        .hero-right-dots {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px);
          background-size: 28px 28px;
          pointer-events: none;
          z-index: 1;
        }

        /* Radial glow behind circle */
        .hero-right-glow {
          position: absolute;
          top: 50%;
          left: 55%;
          transform: translate(-50%, -50%);
          width: 380px;
          height: 380px;
          background: radial-gradient(circle, rgba(255,255,255,0.07) 0%, transparent 70%);
          pointer-events: none;
          z-index: 1;
          border-radius: 50%;
        }

        /* ── CIRCULAR PHOTO ── */
        .hero-photo-wrapper {
          position: relative;
          z-index: 3;
          width: clamp(200px, 30vw, 320px);
          height: clamp(200px, 30vw, 320px);
          border-radius: 50%;
          overflow: hidden;
          border: 4px solid rgba(255,255,255,0.15);
          box-shadow:
            0 0 0 8px rgba(255,255,255,0.05),
            0 0 60px rgba(255,255,255,0.08),
            0 30px 80px rgba(0,0,0,0.6);
          flex-shrink: 0;
        }

        /* Spinning ring animation */
        @keyframes spinRing {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }

        .hero-photo-ring {
          position: absolute;
          inset: -6px;
          border-radius: 50%;
          border: 2px solid transparent;
          border-top-color: rgba(255,255,255,0.4);
          border-right-color: rgba(255,255,255,0.15);
          animation: spinRing 6s linear infinite;
          z-index: 4;
          pointer-events: none;
        }

        .hero-photo-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          display: block;
          filter: brightness(1.05) contrast(1.05);
        }

        /* ── NAME + ROLE BELOW PHOTO ── */
        .hero-name-card {
          position: relative;
          z-index: 3;
          text-align: center;
          padding: 0 1rem;
        }

        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        .hero-name-big {
          font-family: 'Space Grotesk', sans-serif;
          font-size: clamp(2rem, 3.5vw, 3.2rem);
          font-weight: 800;
          letter-spacing: -0.02em;
          margin: 0 0 0.35rem;
          /* Shimmer effect */
          background: linear-gradient(
            90deg,
            #ffffff 0%,
            #ffffff 35%,
            #a0c4ff 50%,
            #ffffff 65%,
            #ffffff 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s linear infinite;
          text-shadow: none;
          filter: drop-shadow(0 0 20px rgba(160,196,255,0.35));
        }

        .hero-role-big {
          font-family: 'Inter', sans-serif;
          font-size: clamp(0.8rem, 1.3vw, 1rem);
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.4);
          position: relative;
          display: inline-block;
        }

        .hero-role-big::before,
        .hero-role-big::after {
          content: '—';
          margin: 0 0.5rem;
          opacity: 0.35;
        }

        /* Glowing underline on role */
        @keyframes glowPulse {
          0%, 100% { opacity: 0.35; transform: scaleX(0.7); }
          50%       { opacity: 0.7;  transform: scaleX(1); }
        }

        .hero-role-underline {
          display: block;
          margin: 0.4rem auto 0;
          width: 60px;
          height: 1.5px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent);
          border-radius: 999px;
          animation: glowPulse 3s ease-in-out infinite;
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 768px) {
          #hero { grid-template-columns: 1fr !important; }
          .hero-right { min-height: 65vw; }
          .hero-right-divider { display: none !important; }
        }
      `}</style>

      <section id="hero">
        {/* ─── LEFT: Text Content (light grey) ─── */}
        <div className="hero-left">
          <div style={{ position: 'relative', zIndex: 1 }}>
            {/* Greeting */}
            <motion.p
              custom={0} variants={fadeUp} initial="hidden" animate="visible"
              className="hero-greeting"
            >
              <span className="hero-greeting-line" />
              Hi, I am
            </motion.p>

            {/* Name */}
            <motion.h1
              custom={1} variants={fadeUp} initial="hidden" animate="visible"
              className="hero-name"
            >
              Aditya<br />
              <span>Chavan</span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              custom={2} variants={fadeUp} initial="hidden" animate="visible"
              className="hero-tagline"
            >
              Aspiring Software Developer&nbsp;|&nbsp;Frontend Developer&nbsp;|&nbsp;Problem Solver
            </motion.p>

            {/* Divider */}
            <motion.div
              custom={2.5} variants={fadeUp} initial="hidden" animate="visible"
              className="hero-divider"
            />

            {/* Description */}
            <motion.p
              custom={3} variants={fadeUp} initial="hidden" animate="visible"
              className="hero-desc"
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
                  className="hero-social-link"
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
                className="hero-btn-primary"
              >
                View Projects
              </button>
              <button
                id="btn-contact"
                onClick={() => handleScroll('#contact')}
                className="hero-btn-outline"
              >
                Contact Me
              </button>
              <a
                id="btn-resume"
                href="/Aditya_Chavan_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-btn-resume"
              >
                <FiEye size={16} />
                View Resume
              </a>
            </motion.div>
          </div>
        </div>

        {/* ─── RIGHT: Dark photo panel ─── */}
        <div className="hero-right">
          {/* Angled divider */}
          <div className="hero-right-divider" />

          {/* Glow */}
          <div className="hero-right-glow" />

          {/* Dot grid */}
          <div className="hero-right-dots" />

          {/* Circular profile photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'relative', zIndex: 3, flexShrink: 0 }}
          >
            <div className="hero-photo-wrapper">
              <img
                src={profileImg}
                alt="Aditya Chavan"
                className="hero-photo-img"
              />
            </div>
            {/* Spinning decorative ring */}
            <div className="hero-photo-ring" />
          </motion.div>

          {/* Name + Role BELOW photo */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9, ease: 'easeOut' }}
            className="hero-name-card"
          >
            <h2 className="hero-name-big">Aditya Chavan</h2>
            <p className="hero-role-big">Software Developer</p>
            <span className="hero-role-underline" />
          </motion.div>
        </div>
      </section>
    </>
  )
}
