import React, { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiSend, FiUser, FiMail, FiPhone, FiMessageSquare } from 'react-icons/fi'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
      setForm({ name: '', email: '', phone: '', message: '' })
    }, 1500)
  }

  const inputStyle = {
    width: '100%',
    padding: '0.85rem 1rem 0.85rem 2.75rem',
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.09)',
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
    { name: 'phone', label: 'Phone Number', type: 'tel', icon: <FiPhone size={16} />, placeholder: '+91 XXXXX XXXXX' },
  ]

  return (
    <section id="contact" ref={ref} style={{
      background: '#0d0d0d',
      padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 6vw, 6rem)',
      borderTop: '1px solid rgba(255,255,255,0.05)',
    }}>
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '3rem', textAlign: 'center' }}
        >
          <p style={{
            color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem',
            fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase',
            marginBottom: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem',
          }}>
            <span style={{ width: '1.5rem', height: '1px', background: 'rgba(255,255,255,0.2)', display: 'inline-block' }} />
            Get in touch
            <span style={{ width: '1.5rem', height: '1px', background: 'rgba(255,255,255,0.2)', display: 'inline-block' }} />
          </p>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800,
            letterSpacing: '-0.03em', color: '#fff', lineHeight: 1.1,
            marginBottom: '1rem',
          }}>
            Contact Me
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.95rem', lineHeight: 1.7 }}>
            Have a project in mind or want to connect? Fill out the form and I'll get back to you soon.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          style={{
            background: '#111',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: '20px',
            padding: 'clamp(1.5rem, 4vw, 2.5rem)',
          }}
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ textAlign: 'center', padding: '3rem 1rem' }}
            >
              <div style={{
                width: '64px', height: '64px', borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 1.5rem', fontSize: '1.75rem',
              }}>
                ✓
              </div>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.4rem', fontWeight: 700, color: '#fff', marginBottom: '0.75rem' }}>
                Message Sent!
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.95rem' }}>
                Thanks for reaching out. I'll get back to you as soon as possible.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                style={{
                  marginTop: '1.5rem', padding: '0.65rem 1.5rem',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '8px', background: 'transparent',
                  color: 'rgba(255,255,255,0.6)', cursor: 'pointer', fontSize: '0.88rem',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)' }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)' }}
              >
                Send another message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {fields.map((field, i) => (
                  <motion.div
                    key={field.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                  >
                    <label style={{
                      display: 'block', color: 'rgba(255,255,255,0.45)',
                      fontSize: '0.8rem', fontWeight: 500,
                      letterSpacing: '0.05em', marginBottom: '0.4rem',
                    }}>
                      {field.label}
                    </label>
                    <div style={{ position: 'relative' }}>
                      <span style={{
                        position: 'absolute', left: '0.9rem', top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'rgba(255,255,255,0.25)', pointerEvents: 'none',
                      }}>
                        {field.icon}
                      </span>
                      <input
                        id={`contact-${field.name}`}
                        type={field.type}
                        name={field.name}
                        value={form[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        required
                        style={inputStyle}
                        onFocus={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.25)'; e.target.style.background = 'rgba(255,255,255,0.05)' }}
                        onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.09)'; e.target.style.background = 'rgba(255,255,255,0.03)' }}
                      />
                    </div>
                  </motion.div>
                ))}

                {/* Message */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.44 }}
                >
                  <label style={{
                    display: 'block', color: 'rgba(255,255,255,0.45)',
                    fontSize: '0.8rem', fontWeight: 500,
                    letterSpacing: '0.05em', marginBottom: '0.4rem',
                  }}>
                    Message
                  </label>
                  <div style={{ position: 'relative' }}>
                    <span style={{
                      position: 'absolute', left: '0.9rem', top: '0.9rem',
                      color: 'rgba(255,255,255,0.25)', pointerEvents: 'none',
                    }}>
                      <FiMessageSquare size={16} />
                    </span>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project or how I can help..."
                      required
                      rows={5}
                      style={{
                        ...inputStyle,
                        padding: '0.85rem 1rem 0.85rem 2.75rem',
                        resize: 'vertical', minHeight: '120px',
                      }}
                      onFocus={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.25)'; e.target.style.background = 'rgba(255,255,255,0.05)' }}
                      onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.09)'; e.target.style.background = 'rgba(255,255,255,0.03)' }}
                    />
                  </div>
                </motion.div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  id="contact-submit"
                  disabled={loading}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.52 }}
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
                    <>
                      <FiSend size={16} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
