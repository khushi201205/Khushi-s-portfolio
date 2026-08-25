import { useState } from 'react'
import { Mail, MapPin, Clock } from 'lucide-react'
import { useReveal } from '../hooks/useReveal.js'
import { profile } from '../data.js'

const initialValues = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const info = useReveal()
  const formReveal = useReveal()

  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null) // { message, type: 'success' | 'error' }

  function validate(v) {
    const next = {}
    if (v.name.trim().length < 2) next.name = 'Please enter your name'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) next.email = 'Enter a valid email address'
    if (v.subject.trim().length < 3) next.subject = 'Give this a short subject'
    if (v.message.trim().length < 10) next.message = 'Message should be at least 10 characters'
    return next
  }

  function handleChange(e) {
    const { name, value } = e.target
    const newValues = { ...values, [name]: value }
    setValues(newValues)
    if (errors[name]) {
      setErrors(validate(newValues))
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus({ message: 'Please fix the highlighted fields', type: 'error' })
      return
    }

    // No backend wired up yet — swap this for a real request
    // (e.g. Formspree, EmailJS, or your own API endpoint).
    setStatus({ message: 'Message sent — thanks for reaching out! ✓', type: 'success' })
    setValues(initialValues)
    setTimeout(() => setStatus(null), 4000)
  }

  return (
    <section id="contact">
      <div className="wrap">
        <div className="eyebrow">
          <span className="tab">contact.jsx</span>
          <span className="rule"></span>
        </div>
        <h2 className="section-title">Let's Build Something Amazing Together 🚀</h2>
        <p className="section-sub">
          Recruiter, fellow developer, or just curious about a project — I'd love to hear from you.
          My inbox is always open.
        </p>

        <div className="contact-grid">
          <div ref={info.ref} className={`contact-info reveal ${info.inView ? 'in' : ''}`}>
            <p>
              Whether you have a role in mind, a collaboration idea, or a question about one of my
              projects, drop a message below and I'll get back to you as soon as I can.
            </p>

            <div className="contact-detail">
              <div className="icon">
                <Mail size={18} />
              </div>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
            <div className="contact-detail">
              <div className="icon">
                <MapPin size={18} />
              </div>
              <span>{profile.location}</span>
            </div>
            <div className="contact-detail">
              <div className="icon">
                <Clock size={18} />
              </div>
              <span>Usually replies within 24–48 hours</span>
            </div>
          </div>

          <form
            ref={formReveal.ref}
            className={`glass reveal ${formReveal.inView ? 'in' : ''}`}
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="form-row">
              <div className={`field ${errors.name ? 'invalid' : ''}`}>
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your full name"
                  autoComplete="name"
                  value={values.name}
                  onChange={handleChange}
                />
                <span className="err">{errors.name || ''}</span>
              </div>
              <div className={`field ${errors.email ? 'invalid' : ''}`}>
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={values.email}
                  onChange={handleChange}
                />
                <span className="err">{errors.email || ''}</span>
              </div>
            </div>

            <div className={`field ${errors.subject ? 'invalid' : ''}`}>
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="What's this about?"
                value={values.subject}
                onChange={handleChange}
              />
              <span className="err">{errors.subject || ''}</span>
            </div>

            <div className={`field ${errors.message ? 'invalid' : ''}`}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell me a bit about the opportunity or idea..."
                value={values.message}
                onChange={handleChange}
              />
              <span className="err">{errors.message || ''}</span>
            </div>

            <div className="submit-row">
              <button type="submit" className="btn btn-primary">
                Send Message
              </button>
              <span
                className={`form-status ${status ? 'show' : ''}`}
                style={{ color: status?.type === 'error' ? '#e2836f' : 'var(--teal)' }}
              >
                {status?.message}
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
