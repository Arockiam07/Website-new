import { motion } from 'framer-motion'

const HERO2_STYLES = `
  .hero2-root {
    width: 100%;
    background: #ffffff;
    text-align: left;
    overflow-x: clip;
  }

  .hero2-container {
    width: 100%;
    max-width: 1240px;
    margin: 0 auto;
    padding: 0 20px;
  }

  @media (min-width: 768px) {
    .hero2-container {
      padding: 0 32px;
    }
  }

  @media (min-width: 1024px) {
    .hero2-container {
      padding: 0 48px;
    }
  }

  .hero2-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.65rem;
    font-weight: 600;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #8c6d3f;
  }

  .hero2-eyebrow-rule {
    width: 22px;
    height: 1px;
    background: #b08d57;
    flex-shrink: 0;
  }

  /* 1. Welcome Section */
  .hero2-welcome-band {
    padding: 56px 0;
    border-bottom: 1px solid rgba(15, 23, 42, 0.08);
    background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
  }

  @media (min-width: 1024px) {
    .hero2-welcome-band {
      padding: 80px 0;
    }
  }

  .hero2-welcome-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 24px;
    align-items: start;
  }

  @media (min-width: 1024px) {
    .hero2-welcome-grid {
      grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
      gap: 56px;
    }
  }

  .hero2-welcome-heading {
    margin: 10px 0 0;
    font-family: var(--heading, 'Cormorant Garamond', Georgia, serif);
    font-size: clamp(1.9rem, 1.45rem + 1.8vw, 2.85rem);
    font-weight: 600;
    line-height: 1.12;
    color: #0a0a0a;
  }

  .hero2-welcome-copy {
    margin: 0;
    padding-left: 18px;
    border-left: 2px solid #b08d57;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.975rem;
    line-height: 1.8;
    color: #475569;
  }

  /* 2. Closing CTA Band */
  .hero2-cta-band {
    padding: 56px 0;
    background: #ffffff;
  }

  @media (min-width: 1024px) {
    .hero2-cta-band {
      padding: 72px 0;
    }
  }

  .hero2-cta-card {
    display: flex;
    flex-direction: column;
    gap: 24px;
    padding: 32px 24px;
    border-radius: 20px;
    background: #f8fafc;
    border: 1px solid rgba(15, 23, 42, 0.08);
  }

  @media (min-width: 768px) {
    .hero2-cta-card {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      gap: 40px;
      padding: 44px 48px;
    }
  }

  .hero2-cta-copy {
    display: flex;
    flex-direction: column;
    gap: 8px;
    max-width: 600px;
  }

  .hero2-cta-title {
    margin: 0;
    font-family: var(--heading, 'Cormorant Garamond', Georgia, serif);
    font-size: clamp(1.65rem, 1.3rem + 1.3vw, 2.3rem);
    font-weight: 600;
    line-height: 1.15;
    color: #0a0a0a;
  }

  .hero2-cta-text {
    margin: 0;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.9375rem;
    line-height: 1.65;
    color: #475569;
  }

  .hero2-btn-dark {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    min-height: 48px;
    padding: 13px 28px;
    border: 1px solid #0b0d11;
    border-radius: 999px;
    background: #0b0d11;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #ffffff;
    white-space: nowrap;
    cursor: pointer;
    flex-shrink: 0;
    transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.15s ease;
    -webkit-tap-highlight-color: transparent;
  }

  .hero2-btn-dark:hover {
    background: #1e293b;
    border-color: #1e293b;
  }

  .hero2-btn-dark:active {
    transform: scale(0.98);
  }

  .hero2-btn-dark:focus-visible {
    outline: 2px solid #b08d57;
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    .hero2-btn-dark {
      transition: none;
    }
  }
`

function ArrowIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.5 8h9m0 0L9 4.5M12.5 8L9 11.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Hero2({ onNavigate }) {
  return (
    <div className="hero2-root">
      <style>{HERO2_STYLES}</style>

      {/* 1. Welcome Section */}
      <section className="hero2-welcome-band" aria-labelledby="hero2-welcome-heading">
        <div className="hero2-container">
          <motion.div
            className="hero2-welcome-grid"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <span className="hero2-eyebrow">
                <span className="hero2-eyebrow-rule" aria-hidden="true" />
                Welcome
              </span>
              <h2 id="hero2-welcome-heading" className="hero2-welcome-heading">
                Property decisions deserve clarity, care and the right connections.
              </h2>
            </div>

            <p className="hero2-welcome-copy">
              At Arockiam Developers, we help individuals, businesses and property
              owners navigate real estate opportunities with confidence. Our work
              spans residential and commercial property consultancy, land and plot
              transactions, leasing support, construction coordination and
              development opportunities. We focus on understanding each requirement
              and connecting it with practical property solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Home Page Closing Call to Action */}
      <section className="hero2-cta-band" aria-labelledby="hero2-cta-heading">
        <div className="hero2-container">
          <motion.div
            className="hero2-cta-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero2-cta-copy">
              <h2 id="hero2-cta-heading" className="hero2-cta-title">
                Have a property requirement or a development opportunity?
              </h2>
              <p className="hero2-cta-text">
                Tell us what you are looking for. Our team will connect with you to
                understand the requirement and discuss suitable next steps.
              </p>
            </div>

            <button
              type="button"
              className="hero2-btn-dark"
              onClick={() => onNavigate?.('/contact')}
            >
              <span>Start an Enquiry</span>
              <ArrowIcon />
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Hero2
