import { useEffect, useRef, useState } from 'react'
import footerLogo from '../assets/fotterlogo.png'

const CURRENT_YEAR = new Date().getFullYear()

const NAVIGATION_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Properties', href: '/properties' },
  { label: 'Presence', href: '/presence' },
  { label: 'Partner Us', href: '/partner' },
  { label: 'Contact Us', href: '/contact' },
]

const ZONE_LINKS = [
  { label: 'Tamil Nadu', href: '/properties' },
  { label: 'Karnataka', href: '/properties' },
  { label: 'Kerala', href: '/properties' },
  { label: 'Andhra Pradesh', href: '/properties' },
  { label: 'Telangana', href: '/properties' },
  { label: 'Puducherry', href: '/properties' },
]

const FOOTER_STYLES = `
  .aurelia-footer {
    margin-top: auto;
    width: 100%;
    background: #0b0d11;
    color: #94a3b8;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    text-align: left;
  }

  .aurelia-footer-inner {
    width: 100%;
    max-width: 1440px;
    margin: 0 auto;
    padding: 56px 20px 32px;
  }

  @media (min-width: 768px) {
    .aurelia-footer-inner {
      padding: 68px 32px 36px;
    }
  }

  @media (min-width: 1024px) {
    .aurelia-footer-inner {
      padding: 80px 48px 40px;
    }
  }

  .aurelia-footer-reveal {
    opacity: 0;
    transform: translate3d(0, 18px, 0);
    transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
      transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .aurelia-footer[data-visible='true'] .aurelia-footer-reveal {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }

  .aurelia-footer-top {
    display: flex;
    flex-direction: column;
    gap: 32px;
    padding-bottom: 48px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }

  @media (min-width: 1024px) {
    .aurelia-footer-top {
      flex-direction: row;
      align-items: flex-end;
      justify-content: space-between;
      gap: 48px;
      padding-bottom: 56px;
    }
  }

  .aurelia-footer-brand-block {
    max-width: 440px;
  }

  .aurelia-footer-brand {
    display: inline-flex;
    align-items: center;
    text-decoration: none;
    padding: 0;
    background: transparent;
    margin-bottom: 18px;
    outline: none;
  }

  .aurelia-footer-logo {
    height: 48px;
    width: auto;
    max-width: 220px;
    object-fit: contain;
    display: block;
  }

  .aurelia-footer-brand:focus-visible {
    box-shadow: 0 0 0 2px #ffffff;
    border-radius: 10px;
  }

  .aurelia-footer-tagline {
    margin: 0;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.9rem;
    line-height: 1.65;
    color: #94a3b8;
  }

  .aurelia-footer-newsletter {
    width: 100%;
    max-width: 420px;
  }

  .aurelia-footer-newsletter-label {
    display: block;
    margin-bottom: 12px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.6875rem;
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.86);
  }

  .aurelia-footer-form {
    display: flex;
    align-items: center;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-radius: 12px;
    padding: 5px;
    transition: border-color 0.25s ease, background-color 0.25s ease;
  }

  .aurelia-footer-form:focus-within {
    border-color: rgba(255, 255, 255, 0.42);
    background: rgba(255, 255, 255, 0.08);
  }

  .aurelia-footer-input {
    flex: 1 1 auto;
    min-width: 0;
    border: none;
    background: transparent;
    padding: 10px 14px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.875rem;
    color: #ffffff;
    outline: none;
  }

  .aurelia-footer-input::placeholder {
    color: #64748b;
  }

  .aurelia-footer-submit {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    height: 40px;
    padding: 0 18px;
    border: none;
    border-radius: 8px;
    background: #ffffff;
    color: #0b0d11;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.6875rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    cursor: pointer;
    transition: background-color 0.2s ease, transform 0.2s ease;
    outline: none;
  }

  .aurelia-footer-submit:hover {
    background: #e2e8f0;
    transform: translateY(-1px);
  }

  .aurelia-footer-submit:active {
    transform: translateY(0);
  }

  .aurelia-footer-submit:focus-visible {
    box-shadow: 0 0 0 2px #0b0d11, 0 0 0 4px #ffffff;
  }

  .aurelia-footer-status {
    margin: 10px 0 0;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.78rem;
    color: #cbd5e1;
  }

  .aurelia-footer-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 32px 24px;
    padding: 40px 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }

  .aurelia-footer-col--wide {
    grid-column: 1 / -1;
  }

  @media (min-width: 640px) {
    .aurelia-footer-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 40px 32px;
      padding: 48px 0;
    }

    .aurelia-footer-col--wide {
      grid-column: auto;
    }
  }

  @media (min-width: 1024px) {
    .aurelia-footer-grid {
      grid-template-columns: 1fr 1fr 1.25fr 1fr;
      gap: 48px;
      padding: 56px 0;
    }
  }

  .aurelia-footer-heading {
    margin: 0 0 18px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.6875rem;
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.56);
  }

  .aurelia-footer-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .aurelia-footer-link {
    position: relative;
    display: inline-block;
    width: fit-content;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.875rem;
    font-weight: 400;
    color: #cbd5e1;
    text-decoration: none;
    transition: color 0.2s ease;
    outline: none;
  }

  .aurelia-footer-link::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: -2px;
    height: 1px;
    background: #ffffff;
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .aurelia-footer-link:hover {
    color: #ffffff;
  }

  .aurelia-footer-link:hover::after {
    transform: scaleX(1);
  }

  .aurelia-footer-link:focus-visible {
    color: #ffffff;
    box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.5);
    border-radius: 3px;
  }

  .aurelia-footer-address {
    margin: 0;
    font-style: normal;
    display: flex;
    flex-direction: column;
    gap: 12px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.875rem;
    line-height: 1.6;
    color: #94a3b8;
  }

  .aurelia-footer-socials {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }

  .aurelia-social-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 10px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(255, 255, 255, 0.03);
    color: #cbd5e1;
    text-decoration: none;
    transition: color 0.22s ease,
      border-color 0.22s ease,
      background-color 0.22s ease,
      transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
    outline: none;
  }

  .aurelia-social-btn:hover {
    color: #ffffff;
    border-color: rgba(255, 255, 255, 0.42);
    background: rgba(255, 255, 255, 0.09);
    transform: translateY(-2px);
  }

  .aurelia-social-btn:focus-visible {
    box-shadow: 0 0 0 2px #ffffff;
  }

  .aurelia-social-icon {
    width: 16px;
    height: 16px;
  }

  .aurelia-footer-bottom {
    padding-top: 28px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    align-items: flex-start;
    justify-content: space-between;
  }

  @media (min-width: 768px) {
    .aurelia-footer-bottom {
      flex-direction: row;
      align-items: center;
    }
  }

  .aurelia-footer-copyright {
    margin: 0;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.8125rem;
    color: #64748b;
  }

  .aurelia-footer-legal {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 20px;
  }

  .aurelia-footer-legal-link {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.8125rem;
    color: #64748b;
    text-decoration: none;
    transition: color 0.2s ease;
    outline: none;
  }

  .aurelia-footer-legal-link:hover {
    color: #cbd5e1;
  }

  .aurelia-footer-legal-link:focus-visible {
    color: #ffffff;
    text-decoration: underline;
  }

  .aurelia-back-top {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    padding: 0;
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-radius: 9999px;
    background: transparent;
    color: #cbd5e1;
    cursor: pointer;
    transition: color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
    outline: none;
  }

  .aurelia-back-top:hover {
    color: #ffffff;
    border-color: rgba(255, 255, 255, 0.4);
    transform: translateY(-1px);
  }

  .aurelia-back-top:focus-visible {
    box-shadow: 0 0 0 2px #ffffff;
  }

  @media (prefers-reduced-motion: reduce) {
    .aurelia-footer-reveal,
    .aurelia-footer-form,
    .aurelia-footer-submit,
    .aurelia-footer-link,
    .aurelia-footer-link::after,
    .aurelia-social-btn,
    .aurelia-back-top {
      transition: none;
    }

    .aurelia-footer-reveal {
      opacity: 1;
      transform: none;
    }
  }
`

function Footer({ onNavigate }) {
  const footerRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  useEffect(() => {
    const node = footerRef.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const handleSubscribe = (event) => {
    event.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="aurelia-footer"
      data-visible={isVisible}
      aria-label="Site footer"
    >
      <style>{FOOTER_STYLES}</style>
      <div className="aurelia-footer-inner">
        <div className="aurelia-footer-top aurelia-footer-reveal">
          <div className="aurelia-footer-brand-block">
            <a href="#home" className="aurelia-footer-brand">
              <img
                src={footerLogo}
                alt="Arockiam Developers"
                className="aurelia-footer-logo"
              />
            </a>
            <p className="aurelia-footer-tagline">
              DEVELOPING DREAMS. DELIVERING VALUE.
            </p>
          </div>

          <div className="aurelia-footer-newsletter">
            <label
              htmlFor="footer-briefing-email"
              className="aurelia-footer-newsletter-label"
            >
              Private Portfolio Briefing
            </label>
            <form className="aurelia-footer-form" onSubmit={handleSubscribe}>
              <input
                id="footer-briefing-email"
                type="email"
                required
                className="aurelia-footer-input"
                placeholder="Enter your email address"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  if (subscribed) setSubscribed(false)
                }}
              />
              <button type="submit" className="aurelia-footer-submit">
                <span>Join</span>
              </button>
            </form>
            {subscribed && (
              <p className="aurelia-footer-status" role="status">
                Thank you. You are subscribed to our private portfolio updates.
              </p>
            )}
          </div>
        </div>

        <div className="aurelia-footer-grid aurelia-footer-reveal">
          <div>
            <h3 className="aurelia-footer-heading">Navigation</h3>
            <ul className="aurelia-footer-list">
              {NAVIGATION_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="aurelia-footer-link"
                    onClick={(event) => {
                      if (onNavigate) {
                        event.preventDefault()
                        onNavigate(item.href)
                      }
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="aurelia-footer-heading">Zones</h3>
            <ul className="aurelia-footer-list">
              {ZONE_LINKS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="aurelia-footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="aurelia-footer-col--wide">
            <h3 className="aurelia-footer-heading">Private Concierge</h3>
            <address className="aurelia-footer-address">
              <a
                href="mailto:info@arockiamdevelopers.com"
                className="aurelia-footer-link"
              >
                info@arockiamdevelopers.com
              </a>
              <a href="tel:+12125550194" className="aurelia-footer-link">
                +91 819 00 66 555.
              </a>
              <span>7/40 Karumari Amman Nagar Kolacherry Kundrathur Chennai - 600 069</span>
            </address>
          </div>

          <div className="aurelia-footer-col--wide">
            <h3 className="aurelia-footer-heading">Connect</h3>
            <div className="aurelia-footer-socials">
              <a
                href="#"
                target="_blank"
                rel="noreferrer"
                className="aurelia-social-btn"
                aria-label="Instagram"
              >
                <svg
                  className="aurelia-social-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="aurelia-social-btn"
                aria-label="LinkedIn"
              >
                <svg
                  className="aurelia-social-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="aurelia-social-btn"
                aria-label="X"
              >
                <svg
                  className="aurelia-social-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 4l16 16" />
                  <path d="M20 4L4 20" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="aurelia-social-btn"
                aria-label="YouTube"
              >
                <svg
                  className="aurelia-social-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="5" width="20" height="14" rx="4" />
                  <polygon points="10 9 16 12 10 15 10 9" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="aurelia-footer-bottom aurelia-footer-reveal">
          <p className="aurelia-footer-copyright">
            &copy; {CURRENT_YEAR} Arockiam Developers. All rights reserved.
            {/* {' '}&middot;{' '}
            Developed by{' '}
            <a
              href="https://www.lykeboxz.in"
              target="_blank"
              rel="noreferrer"
              className="aurelia-footer-legal-link"
              style={{ color: '#ffffff' }}
            >
              Lykeboxz
            </a> */}
          </p>

          <div className="aurelia-footer-legal">
            <a
              href="/privacy-policy"
              className="aurelia-footer-legal-link"
              onClick={(event) => {
                if (onNavigate) {
                  event.preventDefault()
                  onNavigate('/privacy-policy')
                }
              }}
            >
              Privacy Policy
            </a>
            <a
              href="/terms-and-conditions"
              className="aurelia-footer-legal-link"
              onClick={(event) => {
                if (onNavigate) {
                  event.preventDefault()
                  onNavigate('/terms-and-conditions')
                }
              }}
            >
              Terms &amp; Conditions
            </a>
            <button
              type="button"
              className="aurelia-back-top"
              aria-label="Back to top"
              onClick={scrollToTop}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.85"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="12" y1="19" x2="12" y2="5" />
                <polyline points="6 11 12 5 18 11" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
