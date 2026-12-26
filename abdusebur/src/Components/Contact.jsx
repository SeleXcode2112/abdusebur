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
    company: '', // Honeypot field for spam bots
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | sent | error
  const [statusMessage, setStatusMessage] = useState('')
  const [lastPayload, setLastPayload] = useState(null)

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

    // Silently ignore automated bot submissions filling the honeypot field
    if (form.company.trim()) {
      setStatus('sent')
      setStatusMessage('Thank you! Your message has been received.')
      return
    }

    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    const cleanName = form.name.trim()
    const cleanEmail = form.email.trim()
    const cleanType = form.projectType.trim() || 'General Inquiry'
    const cleanMessage = form.message.trim()

    setStatus('submitting')
    setStatusMessage('')
    setLastPayload({
      name: cleanName,
      email: cleanEmail,
      projectType: cleanType,
      message: cleanMessage,
    })

    try {
      if (!contact.formEndpoint) {
        throw new Error('Contact endpoint is not configured.')
      }

      const res = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          projectType: cleanType,
          message: cleanMessage,
          _replyto: cleanEmail,
          _subject: `Portfolio Inquiry — ${cleanType} (${cleanName})`,
          _template: 'table',
        }),
      })

      const data = await res.json().catch(() => null)
      const isFormSubmitFailure =
        data && (data.success === false || data.success === 'false')

      if (!res.ok || isFormSubmitFailure) {
        throw new Error(data?.message || 'Unable to send message right now.')
      }

      setStatus('sent')
      setStatusMessage(
        `Thanks, ${cleanName}! Your message has been sent to ${profile.email}. I will reply to ${cleanEmail} shortly.`,
      )
      setForm({ name: '', email: '', projectType: '', message: '', company: '' })
    } catch (err) {
      setStatus('error')
      const detail = err?.message ? ` (${err.message})` : ''
      setStatusMessage(
        `Could not send automatically right now${detail}. You can email ${profile.email} directly using the button below.`,
      )
    }
  }

  const mailtoSubject = lastPayload?.projectType
    ? `Project inquiry — ${lastPayload.projectType}`
    : form.projectType
      ? `Project inquiry — ${form.projectType}`
      : 'Portfolio inquiry'

  const mailtoBody = lastPayload
    ? `Hi ${profile.brandMark},\n\n${lastPayload.message}\n\n— ${lastPayload.name} (${lastPayload.email})`
    : ''

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(mailtoSubject)}${
    mailtoBody ? `&body=${encodeURIComponent(mailtoBody)}` : ''
  }`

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
              {profile.socials.map((social) => {
                const isExternal = social.url.startsWith('http')
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noreferrer' : undefined}
                    className="social-row"
                  >
                    <div className="social-row-left">
                      <span className="social-label">{social.label}</span>
                      <span className="social-handle">{social.handle}</span>
                    </div>
                    <ArrowUpRight size={17} />
                  </a>
                )
              })}
            </div>
          </div>

          <div className="contact-form-card">
            {status === 'sent' ? (
              <div className="form-status" role="status">
                <h3>Message sent</h3>
                <p>{statusMessage}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.5rem' }}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setStatus('idle')}
                  >
                    Send Another Message
                  </button>
                  <a href={mailtoHref} className="btn btn-secondary">
                    Open Email App
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            ) : (
              <form className="form-grid" onSubmit={handleSubmit} noValidate>
                {/* Hidden honeypot input to reduce bot spam */}
                <input
                  type="text"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.company}
                  onChange={handleChange}
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '-9999px',
                    width: '1px',
                    height: '1px',
                    opacity: 0,
                  }}
                />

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
                    placeholder="Web app, construction, coffee, strategy..."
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
                  <div role="alert" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    <span className="field-error">{statusMessage}</span>
                    <a
                      href={mailtoHref}
                      className="btn btn-secondary"
                      style={{ alignSelf: 'flex-start', padding: '0.6rem 1.15rem', fontSize: '0.84rem' }}
                    >
                      Send via Email App
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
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
