import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { ArrowUpRight, CheckIcon, CopyIcon, SendIcon } from './Icons'

export function Contact({ profile, contact }) {
  const [ref, visible] = useReveal()
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    projectType: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | sent | error
  const [statusMessage, setStatusMessage] = useState('')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please share your name.'
    if (!form.email.trim()) {
      next.email = 'Please enter an email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!form.message.trim() || form.message.trim().length < 12) {
      next.message = 'Tell me a little about the project (at least 12 characters).'
    }
    return next
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setStatus('submitting')
    setStatusMessage('')

    try {
      if (contact.formEndpoint) {
        const res = await fetch(contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        })
        if (!res.ok) throw new Error('Network response was not ok')
        setStatus('sent')
        setStatusMessage(
          `Thanks, ${form.name.trim()}. Your message has been sent and I will reply to ${form.email.trim()} shortly.`,
        )
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, 450))
        setStatus('sent')
        setStatusMessage(
          `Thanks, ${form.name.trim()}. This form is currently in preview mode—connect a Formspree or backend endpoint in portfolioData.js, or email directly below.`,
        )
      }
      setForm({ name: '', email: '', projectType: '', message: '' })
    } catch {
      setStatus('error')
      setStatusMessage(
        `Something went wrong sending your message. Please email ${profile.email} directly.`,
      )
    }
  }

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    form.projectType ? `Project inquiry — ${form.projectType}` : 'Portfolio inquiry',
  )}`

  return (
    <section id="contact" className="section">
      <div className="container">
        <div
          ref={ref}
          className={`contact-grid reveal ${visible ? 'is-visible' : ''}`}
        >
          <div>
            <span className="eyebrow">{contact.eyebrow}</span>
            <h2 className="section-heading">
              {contact.headingLead}{' '}
              <span className="brand-accent-text">{contact.headingAccent}</span>
            </h2>
            <p className="contact-copy">{contact.description}</p>

            <div className="email-card">
              <a href={`mailto:${profile.email}`} className="email-value">
                {profile.email}
              </a>
              <button
                type="button"
                className={`copy-btn ${copied ? 'is-copied' : ''}`}
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="socials-list">
              {profile.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="social-row"
                >
                  <div className="social-row-left">
                    <span className="social-label">{social.label}</span>
                    <span className="social-handle">{social.handle}</span>
                  </div>
                  <ArrowUpRight size={17} />
                </a>
              ))}
            </div>
          </div>

          <div className="contact-form-card">
            {status === 'sent' ? (
              <div className="form-status" role="status">
                <h3>Inquiry received</h3>
                <p>{statusMessage}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.5rem' }}>
                  <a href={mailtoHref} className="btn btn-primary">
                    Open Email App
                    <ArrowUpRight size={15} />
                  </a>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setStatus('idle')}
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form className="form-grid" onSubmit={handleSubmit} noValidate>
                <div className="form-row-2">
                  <div className="field">
                    <label htmlFor="contact-name">Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && <span className="field-error">{errors.name}</span>}
                  </div>

                  <div className="field">
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && <span className="field-error">{errors.email}</span>}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="contact-type">Project or Inquiry Type</label>
                  <input
                    id="contact-type"
                    name="projectType"
                    type="text"
                    placeholder="Web app, redesign, backend API, role..."
                    value={form.projectType}
                    onChange={handleChange}
                  />
                </div>

                <div className="field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Share a quick overview, timeline, and goals..."
                    value={form.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message && <span className="field-error">{errors.message}</span>}
                </div>

                {status === 'error' && (
                  <span className="field-error" role="alert">
                    {statusMessage}
                  </span>
                )}

                <div className="form-submit-row">
                  <span className="form-note">Replies within 24 hours</span>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={status === 'submitting'}
                  >
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                    <SendIcon size={15} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
