import React, { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { FiSend, FiUser, FiMail, FiPhone, FiMessageSquare, FiX, FiGithub, FiLinkedin, FiExternalLink } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'
import axios from 'axios'

const contactOptions = [
  {
    id: 'email',
    icon: <FiMail size={24} />,
    label: 'Email',
    value: 'adityachavan0704@gmail.com',
    href: 'mailto:adityachavan0704@gmail.com',
    desc: 'Drop me a direct email — I reply within 24 hrs',
    cta: 'Send Email',
  },
  {
    id: 'github',
    icon: <FiGithub size={24} />,
    label: 'GitHub',
    value: 'adityachavan0704-web',
    href: 'https://github.com/adityachavan0704-web',
    desc: 'Check out my open-source projects and code',
    cta: 'View Profile',
  },
  {
    id: 'linkedin',
    icon: <FiLinkedin size={24} />,
    label: 'LinkedIn',
    value: 'aditya-chavan-451830384',
    href: 'https://www.linkedin.com/in/aditya-chavan-451830384/',
    desc: 'Connect with me professionally on LinkedIn',
    cta: 'Connect',
  },
  {
    id: 'leetcode',
    icon: <SiLeetcode size={24} />,
    label: 'LeetCode',
    value: 'Aditya_0703',
    href: 'https://leetcode.com/u/Aditya_0703/',
    desc: 'See my DSA solutions and problem-solving journey',
    cta: 'View Profile',
  },
]

function ContactModal({ onClose }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await axios.post('/api/contact', form)
      setSubmitted(true)
      setForm({ name: '', email: '', phone: '', message: '' })
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '0.85rem 1rem 0.85rem 2.75rem',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '10px',
    color: '#fff',
    fontSize: '0.92rem',
    outline: 'none',
    transition: 'border-color 0.2s ease, background 0.2s ease',
    fontFamily: "'Inter', sans-serif",
  }

  const fields = [
    { name: 'name', label: 'Name', type: 'text', icon: <FiUser size={16} />, placeholder: 'Your name' },
    { name: 'email', label: 'Email', type: 'email', icon: <FiMail size={16} />, placeholder: 'your@email.com' },
    { name: 'phone', label: 'Phone (optional)', type: 'tel', icon: <FiPhone size={16} />, placeholder: '+91 XXXXX XXXXX' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 9000,
        background: 'rgba(0,0,0,0.85)',
        backdropFilter: 'blur(12px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '1rem',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.95 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#0a0a0a',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '20px',
          padding: 'clamp(1.5rem, 4vw, 2.5rem)',
          width: '100%', maxWidth: '520px',
          maxHeight: '90vh', overflowY: 'auto',
          position: 'relative',
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position: 'absolute', top: '1.25rem', right: '1.25rem',
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px', width: '36px', height: '36px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'rgba(255,255,255,0.5)', cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.12)' }}
          onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; e.currentTarget.style.background = 'rgba(255,255,255,0.06)' }}
        >
          <FiX size={16} />
        </button>

        <h3 style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: '1.5rem', fontWeight: 800, color: '#fff',
          letterSpacing: '-0.02em', marginBottom: '0.4rem',
        }}>
          Send a Message
        </h3>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.88rem', marginBottom: '1.75rem' }}>
          Fill out the form and I'll get back to you as soon as possible.
        </p>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ textAlign: 'center', padding: '2.5rem 1rem' }}
          >
            <div style={{
              width: '64px', height: '64px', borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 1.25rem', fontSize: '1.75rem', color: '#fff',
            }}>✓</div>
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.3rem', fontWeight: 700, color: '#fff', marginBottom: '0.6rem' }}>
              Message Sent!
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Thanks for reaching out. I'll reply soon.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              style={{
                padding: '0.6rem 1.4rem', border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: '8px', background: 'transparent',
                color: 'rgba(255,255,255,0.6)', cursor: 'pointer', fontSize: '0.88rem',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)' }}
            >
              Send another
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {fields.map((field) => (
                <div key={field.name}>
                  <label style={{
                    display: 'block', color: 'rgba(255,255,255,0.45)',
                    fontSize: '0.78rem', fontWeight: 500, letterSpacing: '0.05em', marginBottom: '0.4rem',
                  }}>{field.label}</label>
                  <div style={{ position: 'relative' }}>
                    <span style={{
                      position: 'absolute', left: '0.9rem', top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'rgba(255,255,255,0.25)', pointerEvents: 'none',
                    }}>{field.icon}</span>
                    <input
                      id={`modal-${field.name}`}
                      type={field.type}
                      name={field.name}
                      value={form[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      required={field.name !== 'phone'}
                      style={inputStyle}
                      onFocus={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.3)'; e.target.style.background = 'rgba(255,255,255,0.06)' }}
                      onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.background = 'rgba(255,255,255,0.04)' }}
                    />
                  </div>
                </div>
              ))}

              <div>
                <label style={{
                  display: 'block', color: 'rgba(255,255,255,0.45)',
                  fontSize: '0.78rem', fontWeight: 500, letterSpacing: '0.05em', marginBottom: '0.4rem',
                }}>Message</label>
                <div style={{ position: 'relative' }}>
                  <span style={{
                    position: 'absolute', left: '0.9rem', top: '0.9rem',
                    color: 'rgba(255,255,255,0.25)', pointerEvents: 'none',
                  }}><FiMessageSquare size={16} /></span>
                  <textarea
                    id="modal-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or how I can help..."
                    required
                    rows={4}
                    style={{
                      ...inputStyle,
                      padding: '0.85rem 1rem 0.85rem 2.75rem',
                      resize: 'vertical', minHeight: '110px',
                    }}
                    onFocus={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.3)'; e.target.style.background = 'rgba(255,255,255,0.06)' }}
                    onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.background = 'rgba(255,255,255,0.04)' }}
                  />
                </div>
              </div>

              {error && (
                <p style={{
                  color: '#ff6b6b', fontSize: '0.85rem',
                  background: 'rgba(255,107,107,0.08)',
                  border: '1px solid rgba(255,107,107,0.2)',
                  borderRadius: '8px', padding: '0.6rem 1rem',
                }}>{error}</p>
              )}

              <motion.button
                type="submit"
                id="contact-submit"
                disabled={loading}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  width: '100%', padding: '0.9rem',
                  background: loading ? 'rgba(255,255,255,0.6)' : '#fff',
                  color: '#000', border: 'none',
                  borderRadius: '10px', fontWeight: 700,
                  fontSize: '0.95rem', cursor: loading ? 'not-allowed' : 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem',
                  transition: 'background 0.2s ease',
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {loading ? (
                  <>
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      style={{ display: 'inline-block', width: '16px', height: '16px', border: '2px solid #000', borderTopColor: 'transparent', borderRadius: '50%' }}
                    />
                    Sending...
                  </>
                ) : (
                  <><FiSend size={16} /> Send Message</>
                )}
              </motion.button>
            </div>
          </form>
        )}
      </motion.div>
    </motion.div>
  )
}

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <section id="contact" ref={ref} style={{
        background: '#000000',
        padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 6vw, 6rem)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Subtle background glow */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '60rem', height: '30rem',
          background: 'radial-gradient(ellipse, rgba(255,255,255,0.015) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative', zIndex: 1 }}>

          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            style={{ textAlign: 'center', marginBottom: '1rem' }}
          >
            <p style={{
              color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem',
              fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase',
              marginBottom: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem',
            }}>
              <span style={{ width: '1.5rem', height: '1px', background: 'rgba(255,255,255,0.2)', display: 'inline-block' }} />
              Let's talk
              <span style={{ width: '1.5rem', height: '1px', background: 'rgba(255,255,255,0.2)', display: 'inline-block' }} />
            </p>
            <h2 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(2rem, 4vw, 3.2rem)', fontWeight: 800,
              letterSpacing: '-0.03em', color: '#fff', lineHeight: 1.1,
              marginBottom: '1rem',
            }}>
              Get In Touch
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '1rem', lineHeight: 1.7, maxWidth: '480px', margin: '0 auto 2.5rem' }}>
              Have a project, opportunity, or just want to say hi? I'm always open to a good conversation.
            </p>
          </motion.div>

          {/* Famous Quote */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            style={{
              textAlign: 'center',
              maxWidth: '640px', margin: '0 auto 4rem',
              padding: '2rem 2.5rem',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '16px',
              background: 'rgba(255,255,255,0.02)',
              position: 'relative',
            }}
          >
            {/* Large quote mark */}
            <span style={{
              position: 'absolute', top: '-0.5rem', left: '1.5rem',
              fontSize: '4rem', color: 'rgba(255,255,255,0.08)',
              fontFamily: 'Georgia, serif', lineHeight: 1,
              userSelect: 'none',
            }}>"</span>
            <p style={{
              color: 'rgba(255,255,255,0.65)',
              fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)',
              fontStyle: 'italic', lineHeight: 1.8,
              marginBottom: '1rem',
            }}>
              The secret of getting ahead is getting started.
            </p>
            <p style={{
              color: 'rgba(255,255,255,0.3)',
              fontSize: '0.8rem', fontWeight: 600,
              letterSpacing: '0.1em', textTransform: 'uppercase',
            }}>
              — Mark Twain
            </p>
          </motion.div>

          {/* Contact Option Cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1rem',
            maxWidth: '780px', margin: '0 auto 3rem',
          }}
            className="contact-cards-grid"
          >
            {contactOptions.map((opt, i) => (
              <motion.a
                key={opt.id}
                href={opt.href}
                target={opt.id !== 'email' ? '_blank' : undefined}
                rel="noopener noreferrer"
                id={`contact-${opt.id}`}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.25 + i * 0.08 }}
                whileHover={{ y: -4, borderColor: 'rgba(255,255,255,0.18)' }}
                style={{
                  display: 'block',
                  background: '#080808',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: '14px',
                  padding: '1.5rem',
                  textDecoration: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                }}
              >
                <div style={{
                  width: '44px', height: '44px',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '10px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'rgba(255,255,255,0.65)',
                  background: 'rgba(255,255,255,0.03)',
                  marginBottom: '1rem',
                }}>
                  {opt.icon}
                </div>
                <p style={{
                  color: '#fff', fontWeight: 700, fontSize: '0.95rem',
                  fontFamily: "'Space Grotesk', sans-serif",
                  marginBottom: '0.25rem',
                }}>{opt.label}</p>
                <p style={{
                  color: 'rgba(255,255,255,0.35)', fontSize: '0.8rem',
                  lineHeight: 1.5, marginBottom: '1rem',
                }}>{opt.desc}</p>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
                  color: 'rgba(255,255,255,0.55)', fontSize: '0.8rem', fontWeight: 500,
                }}>
                  {opt.cta} <FiExternalLink size={12} />
                </span>
              </motion.a>
            ))}
          </div>

          {/* Contact Me Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            style={{ textAlign: 'center' }}
          >
            <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
              Or send me a message directly
            </p>
            <motion.button
              id="btn-contact-me"
              onClick={() => setModalOpen(true)}
              whileHover={{ y: -3, boxShadow: '0 12px 40px rgba(255,255,255,0.1)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: '0.85rem 2.5rem',
                background: '#fff', color: '#000',
                border: 'none', borderRadius: '12px',
                fontWeight: 700, fontSize: '0.95rem',
                cursor: 'pointer', letterSpacing: '0.01em',
                fontFamily: "'Inter', sans-serif",
                display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                transition: 'all 0.25s ease',
              }}
            >
              <FiSend size={16} />
              Contact Me
            </motion.button>
          </motion.div>
        </div>

        <style>{`
          @media (max-width: 600px) {
            .contact-cards-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      <AnimatePresence>
        {modalOpen && <ContactModal onClose={() => setModalOpen(false)} />}
      </AnimatePresence>
    </>
  )
}
