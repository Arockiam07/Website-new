import { motion } from 'framer-motion'
import { useId, useRef, useState } from 'react'

const EMAIL_LINKS = [
  {
    label: 'General Enquiry',
    email: 'info@arockiamdevelopers.com',
  },
  {
    label: 'Sales & Business',
    email: 'sales@arockiamdevelopers.com',
  },
  {
    label: 'Founder / Director',
    email: 'nixon.arockiam@arockiamdevelopers.com',
  },
]

const PHONE_DISPLAY = '819 00 66 555'
const PHONE_HREF = 'tel:8190066555'

const CONTACT_STYLES = `
  .contact-section {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 36px 20px 72px;
    text-align: left;
  }

  @media (min-width: 768px) {
    .contact-section {
      padding: 48px 32px 88px;
    }
  }

  @media (min-width: 1024px) {
    .contact-section {
      padding: 56px 48px 104px;
    }
  }

  .contact-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 28px;
    align-items: start;
  }

  @media (min-width: 1024px) {
    .contact-grid {
      grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
      gap: 48px;
    }
  }

  .contact-details-col {
    display: flex;
    flex-direction: column;
    gap: 16px;
    min-width: 0;
  }

  .contact-card {
    padding: 24px;
    border-radius: 16px;
    background: #f8fafc;
    border: 1px solid rgba(15, 23, 42, 0.08);
    display: flex;
    flex-direction: column;
    gap: 12px;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }

  .contact-card:hover {
    border-color: rgba(15, 23, 42, 0.16);
    box-shadow: 0 12px 28px -16px rgba(15, 23, 42, 0.12);
  }

  .contact-card-head {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .contact-card-icon {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    background: #ffffff;
    border: 1px solid rgba(15, 23, 42, 0.08);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: #0a0a0a;
    flex-shrink: 0;
  }

  .contact-card-label {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #64748b;
  }

  .contact-phone-link {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 1.35rem;
    font-weight: 600;
    font-variant-numeric: lining-nums tabular-nums;
    letter-spacing: 0.02em;
    line-height: 1.25;
    color: #0a0a0a;
    text-decoration: none;
    width: fit-content;
    transition: opacity 0.2s ease;
    outline: none;
  }

  .contact-phone-link:hover {
    opacity: 0.72;
  }

  .contact-phone-link:focus-visible {
    box-shadow: 0 0 0 2px #0a0a0a;
    border-radius: 4px;
  }

  .contact-email-list {
    list-style: none;
    margin: 4px 0 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .contact-email-item {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  .contact-email-role {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.65rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #64748b;
  }

  .contact-email-link {
    display: inline-block;
    width: fit-content;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.96rem;
    font-weight: 500;
    color: #0f172a;
    text-decoration: none;
    word-break: break-word;
    transition: color 0.2s ease;
    outline: none;
  }

  .contact-email-link:hover {
    color: #475569;
    text-decoration: underline;
    text-underline-offset: 4px;
  }

  .contact-email-link:focus-visible {
    box-shadow: 0 0 0 2px #0a0a0a;
    border-radius: 4px;
  }

  .contact-address-text {
    margin: 4px 0 0;
    font-style: normal;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.96rem;
    font-weight: 500;
    line-height: 1.65;
    color: #0f172a;
  }

  /* Minimalist Form */
  .contact-form-card {
    background: #ffffff;
    border: 1px solid rgba(15, 23, 42, 0.1);
    border-radius: 18px;
    padding: 24px 20px;
    box-shadow: 0 18px 40px -20px rgba(15, 23, 42, 0.1);
    min-width: 0;
  }

  @media (min-width: 640px) {
    .contact-form-card {
      padding: 32px;
    }
  }

  @media (min-width: 1024px) {
    .contact-form-card {
      padding: 36px 40px;
    }
  }

  .contact-form-title {
    margin: 0 0 22px;
    font-family: var(--heading, 'Cormorant Garamond', Georgia, serif);
    font-size: clamp(1.55rem, 2.5vw, 2rem);
    font-weight: 600;
    line-height: 1.15;
    color: #0a0a0a;
  }

  .contact-form {
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  .contact-form-row {
    display: grid;
    grid-template-columns: 1fr;
    gap: 18px;
  }

  @media (min-width: 640px) {
    .contact-form-row {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 16px;
    }
  }

  .contact-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
  }

  .contact-label {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #0f172a;
  }

  .contact-required {
    color: #b91c1c;
  }

  .contact-input,
  .contact-select,
  .contact-textarea {
    width: 100%;
    min-width: 0;
    font: inherit;
    font-size: max(1rem, 0.9375rem);
    color: #0f172a;
    background: #ffffff;
    border: 1px solid rgba(15, 23, 42, 0.18);
    border-radius: 10px;
    padding: 12px 14px;
    min-height: 48px;
    box-sizing: border-box;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
    outline: none;
  }

  .contact-select {
    appearance: none;
    -webkit-appearance: none;
    padding-right: 40px;
    cursor: pointer;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 14px center;
  }

  .contact-select[data-empty='true'] {
    color: #94a3b8;
  }

  .contact-textarea {
    min-height: 132px;
    resize: vertical;
    line-height: 1.55;
  }

  .contact-input::placeholder,
  .contact-textarea::placeholder {
    color: #94a3b8;
  }

  .contact-input:focus-visible,
  .contact-select:focus-visible,
  .contact-textarea:focus-visible {
    border-color: #0a0a0a;
    box-shadow: 0 0 0 3px rgba(15, 23, 42, 0.08);
  }

  .contact-input[data-invalid='true'],
  .contact-textarea[data-invalid='true'],
  .contact-input:user-invalid,
  .contact-textarea:user-invalid {
    border-color: #b91c1c;
    background-color: #fef2f2;
  }

  .contact-error-msg {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.8rem;
    color: #b91c1c;
  }

  .contact-submit-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 48px;
    padding: 0 28px;
    border: none;
    border-radius: 10px;
    background: #0a0a0a;
    color: #ffffff;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    cursor: pointer;
    transition: background-color 0.2s ease, transform 0.2s ease;
    outline: none;
    width: 100%;
  }

  @media (min-width: 640px) {
    .contact-submit-btn {
      width: fit-content;
    }
  }

  .contact-submit-btn:hover:not(:disabled) {
    background: #1e293b;
    transform: translateY(-1px);
  }

  .contact-submit-btn:focus-visible {
    box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px #0a0a0a;
  }

  .contact-submit-btn:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }

  .contact-success-banner {
    padding: 14px 16px;
    border-radius: 10px;
    background: #f0fdf4;
    border: 1px solid #bbf7d0;
    color: #166534;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.875rem;
    line-height: 1.5;
  }

  @media (prefers-reduced-motion: reduce) {
    .contact-card,
    .contact-phone-link,
    .contact-email-link,
    .contact-input,
    .contact-select,
    .contact-textarea,
    .contact-submit-btn {
      transition: none;
    }
  }
`

const SUBJECT_OPTIONS = [
  'Commercial Real Estate Consultancy',
  'Residential Real Estate Consultancy',
  'Land & Plot Development',
  'Construction & Property Development',
  'Retail & Corporate Property Consultancy',
  'Property Management & Leasing',
]

const INITIAL_VALUES = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
}

function validateField(name, value) {
  const trimmed = value.trim()
  if (name === 'name' && !trimmed) return 'Please enter your name.'
  if (name === 'email') {
    if (!trimmed) return 'Please enter your email address.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Enter a valid email address.'
    }
  }
  if (name === 'phone' && trimmed && !/^[+\d\s().-]{7,20}$/.test(trimmed)) {
    return 'Enter a valid phone number.'
  }
  if (name === 'message' && trimmed.length < 5) {
    return 'Please enter a brief message.'
  }
  return ''
}

function Contact() {
  const formHeadingId = useId()
  const formRef = useRef(null)
  const [values, setValues] = useState(INITIAL_VALUES)
  const [touched, setTouched] = useState({})
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submittedName, setSubmittedName] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (submittedName) setSubmittedName('')
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
    }
  }

  const handleBlur = (event) => {
    const { name, value } = event.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}
    for (const key of Object.keys(INITIAL_VALUES)) {
      const err = validateField(key, values[key])
      if (err) nextErrors[key] = err
    }

    setTouched({ name: true, email: true, phone: true, subject: true, message: true })
    setErrors(nextErrors)

    const firstInvalid = Object.keys(nextErrors)[0]
    if (firstInvalid) {
      formRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    setIsSubmitting(true)
    const senderName = values.name.trim()
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmittedName(senderName)
      setValues(INITIAL_VALUES)
      setTouched({})
      setErrors({})
    }, 300)
  }

  return (
    <motion.section
      className="contact-section"
      aria-label="Contact information and form"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <style>{CONTACT_STYLES}</style>

      <div className="contact-grid">
        <div className="contact-details-col">
          <div className="contact-card">
            <div className="contact-card-head">
              <span className="contact-card-icon" aria-hidden="true">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <span className="contact-card-label">Phone</span>
            </div>
            <a href={PHONE_HREF} className="contact-phone-link">
              {PHONE_DISPLAY}
            </a>
          </div>

          <div className="contact-card">
            <div className="contact-card-head">
              <span className="contact-card-icon" aria-hidden="true">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </span>
              <span className="contact-card-label">Mail</span>
            </div>
            <ul className="contact-email-list">
              {EMAIL_LINKS.map(({ label, email }) => (
                <li key={email} className="contact-email-item">
                  <span className="contact-email-role">{label}</span>
                  <a href={`mailto:${email}`} className="contact-email-link">
                    {email}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="contact-card">
            <div className="contact-card-head">
              <span className="contact-card-icon" aria-hidden="true">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <span className="contact-card-label">Address</span>
            </div>
            <address className="contact-address-text">
              7/40 Karumari Amman Nagar, Kolacherry, Kundrathur, Chennai - 600 069
            </address>
          </div>
        </div>

        <div className="contact-form-card">
          <h2 id={formHeadingId} className="contact-form-title">
            Send a Message
          </h2>

          <form
            ref={formRef}
            className="contact-form"
            aria-labelledby={formHeadingId}
            noValidate
            onSubmit={handleSubmit}
          >
            {submittedName && (
              <div className="contact-success-banner" role="status" aria-live="polite">
                Thank you, <strong>{submittedName}</strong>. Your message has been
                received.
              </div>
            )}

            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name" className="contact-label">
                  Name <span className="contact-required" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  enterKeyHint="next"
                  placeholder="Your name"
                  className="contact-input"
                  value={values.name}
                  data-invalid={Boolean(touched.name && errors.name)}
                  aria-invalid={Boolean(touched.name && errors.name)}
                  aria-describedby={touched.name && errors.name ? 'contact-name-err' : undefined}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {touched.name && errors.name && (
                  <span id="contact-name-err" className="contact-error-msg">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="contact-field">
                <label htmlFor="contact-phone" className="contact-label">
                  Phone
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  enterKeyHint="next"
                  placeholder="Your phone number"
                  className="contact-input"
                  value={values.phone}
                  data-invalid={Boolean(touched.phone && errors.phone)}
                  aria-invalid={Boolean(touched.phone && errors.phone)}
                  aria-describedby={touched.phone && errors.phone ? 'contact-phone-err' : undefined}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {touched.phone && errors.phone && (
                  <span id="contact-phone-err" className="contact-error-msg">
                    {errors.phone}
                  </span>
                )}
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email" className="contact-label">
                Email <span className="contact-required" aria-hidden="true">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                placeholder="you@example.com"
                className="contact-input"
                value={values.email}
                data-invalid={Boolean(touched.email && errors.email)}
                aria-invalid={Boolean(touched.email && errors.email)}
                aria-describedby={touched.email && errors.email ? 'contact-email-err' : undefined}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.email && errors.email && (
                <span id="contact-email-err" className="contact-error-msg">
                  {errors.email}
                </span>
              )}
            </div>

            <div className="contact-field">
              <label htmlFor="contact-subject" className="contact-label">
                Subject
              </label>
              <select
                id="contact-subject"
                name="subject"
                className="contact-select"
                value={values.subject}
                data-empty={!values.subject}
                onChange={handleChange}
                onBlur={handleBlur}
              >
                <option value="">Select a service</option>
                {SUBJECT_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message" className="contact-label">
                Message <span className="contact-required" aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                enterKeyHint="done"
                placeholder="How can we assist you?"
                className="contact-textarea"
                value={values.message}
                data-invalid={Boolean(touched.message && errors.message)}
                aria-invalid={Boolean(touched.message && errors.message)}
                aria-describedby={
                  touched.message && errors.message ? 'contact-message-err' : undefined
                }
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.message && errors.message && (
                <span id="contact-message-err" className="contact-error-msg">
                  {errors.message}
                </span>
              )}
            </div>

            <button
              type="submit"
              className="contact-submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </motion.section>
  )
}

export default Contact
