import { motion } from 'framer-motion'

const PARTNER_EASE = [0.22, 1, 0.36, 1]
const VIEWPORT_OPTS = { once: true, amount: 0.18 }

const PARTNER_STYLES = `
  .partner-root {
    width: 100%;
    background: #ffffff;
    text-align: left;
  }

  .partner-container {
    width: 100%;
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 20px;
    box-sizing: border-box;
  }

  @media (min-width: 768px) {
    .partner-container {
      padding: 0 32px;
    }
  }

  @media (min-width: 1024px) {
    .partner-container {
      padding: 0 48px;
    }
  }

  /* 1. Overview Band */
  .partner-intro-band {
    padding: 48px 0 56px;
    border-bottom: 1px solid rgba(15, 23, 42, 0.08);
  }

  @media (min-width: 1024px) {
    .partner-intro-band {
      padding: 64px 0 72px;
    }
  }

  .partner-intro-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 24px;
    align-items: start;
  }

  @media (min-width: 1024px) {
    .partner-intro-grid {
      grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
      gap: 64px;
    }
  }

  .partner-eyebrow {
    display: inline-block;
    margin-bottom: 10px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #8c6d3f;
  }

  .partner-heading {
    margin: 0;
    font-family: var(--heading, 'Cormorant Garamond', Georgia, serif);
    font-size: clamp(1.85rem, 3vw, 2.5rem);
    font-weight: 600;
    line-height: 1.12;
    color: #0a0a0a;
  }

  .partner-lead {
    margin: 0;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 1rem;
    line-height: 1.75;
    color: #334155;
  }

  /* 2. Partnership Categories Grid */
  .partner-categories-band {
    padding: 56px 0 64px;
    background: #f8fafc;
    border-bottom: 1px solid rgba(15, 23, 42, 0.08);
  }

  @media (min-width: 1024px) {
    .partner-categories-band {
      padding: 72px 0 84px;
    }
  }

  .partner-section-head {
    max-width: 640px;
    margin-bottom: 36px;
  }

  .partner-cards-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 20px;
  }

  @media (min-width: 768px) {
    .partner-cards-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 24px;
    }
  }

  .partner-card {
    background: #ffffff;
    border: 1px solid rgba(15, 23, 42, 0.08);
    border-radius: 14px;
    padding: 28px 26px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
      box-shadow 0.25s ease, border-color 0.25s ease;
  }

  .partner-card:hover {
    transform: translateY(-2px);
    border-color: rgba(15, 23, 42, 0.16);
    box-shadow: 0 12px 30px -10px rgba(15, 23, 42, 0.08);
  }

  .partner-card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
  }

  .partner-card-head-left {
    display: flex;
    align-items: center;
    gap: 14px;
    min-width: 0;
  }

  .partner-icon-box {
    width: 42px;
    height: 42px;
    border-radius: 10px;
    background: #f8fafc;
    border: 1px solid rgba(15, 23, 42, 0.08);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #8c6d3f;
    flex-shrink: 0;
  }

  .partner-card-num {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    color: #94a3b8;
  }

  .partner-card-title {
    margin: 0;
    font-family: var(--heading, 'Cormorant Garamond', Georgia, serif);
    font-size: 1.48rem;
    font-weight: 600;
    line-height: 1.18;
    color: #0a0a0a;
  }

  .partner-card-desc {
    margin: 0;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.92rem;
    line-height: 1.68;
    color: #475569;
  }

  .partner-card-points {
    list-style: none;
    margin: 4px 0 0;
    padding: 14px 0 0;
    border-top: 1px solid rgba(15, 23, 42, 0.07);
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .partner-card-point {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.84rem;
    color: #334155;
  }

  .partner-point-dot {
    width: 5px;
    height: 5px;
    border-radius: 999px;
    background: #8c6d3f;
    flex-shrink: 0;
  }

  /* 3. Benefits Band */
  .partner-benefits-band {
    padding: 56px 0 64px;
    background: #ffffff;
  }

  @media (min-width: 1024px) {
    .partner-benefits-band {
      padding: 72px 0 84px;
    }
  }

  .partner-benefits-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 24px;
    border-top: 1px solid rgba(15, 23, 42, 0.1);
    padding-top: 28px;
  }

  @media (min-width: 768px) {
    .partner-benefits-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 32px;
    }
  }

  @media (min-width: 1024px) {
    .partner-benefits-grid {
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 28px;
    }
  }

  .partner-benefit-item {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .partner-benefit-num {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.18em;
    color: #8c6d3f;
  }

  .partner-benefit-title {
    margin: 0;
    font-family: var(--heading, 'Cormorant Garamond', Georgia, serif);
    font-size: 1.35rem;
    font-weight: 600;
    line-height: 1.2;
    color: #0a0a0a;
  }

  .partner-benefit-desc {
    margin: 0;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.88rem;
    line-height: 1.65;
    color: #475569;
  }

  /* 4. CTA Band */
  .partner-cta-band {
    padding: 0 0 72px;
  }

  @media (min-width: 1024px) {
    .partner-cta-band {
      padding: 0 0 96px;
    }
  }

  .partner-cta-box {
    background: linear-gradient(135deg, #c7a258 0%, #9c7737 52%, #b79047 100%);
    color: #ffffff;
    border: 1px solid rgba(140, 109, 63, 0.35);
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.28),
      0 18px 40px -14px rgba(140, 109, 63, 0.35);
    border-radius: 16px;
    padding: 36px 24px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    align-items: flex-start;
    justify-content: space-between;
  }

  @media (min-width: 768px) {
    .partner-cta-box {
      padding: 44px 48px;
      flex-direction: row;
      align-items: center;
    }
  }

  .partner-cta-title {
    margin: 0 0 8px;
    font-family: var(--heading, 'Cormorant Garamond', Georgia, serif);
    font-size: clamp(1.75rem, 2.8vw, 2.25rem);
    font-weight: 600;
    line-height: 1.15;
    color: #ffffff;
    text-shadow: 0 1px 2px rgba(60, 42, 12, 0.22);
  }

  .partner-cta-text {
    margin: 0;
    max-width: 560px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.94rem;
    line-height: 1.65;
    color: rgba(255, 255, 255, 0.92);
  }

  .partner-cta-btn {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 13px 26px;
    border-radius: 999px;
    border: 1px solid rgba(15, 23, 42, 0.12);
    background: #ffffff;
    color: #0f172a;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.84rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    cursor: pointer;
    flex-shrink: 0;
    box-shadow: 0 6px 18px rgba(60, 42, 12, 0.16);
    transition: transform 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
  }

  .partner-cta-btn:hover {
    transform: translateY(-1px);
    background: #f8fafc;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.22);
  }

  .partner-cta-btn:focus-visible {
    outline: 2px solid #ffffff;
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    .partner-card,
    .partner-cta-btn {
      transition: none;
    }
  }
`

function PartnerIcon({ type }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }

  switch (type) {
    case 'land':
      return (
        <svg {...common}>
          <path d="M3 20h18" />
          <path d="M5 20V9l7-5 7 5v11" />
          <path d="M9 20v-6h6v6" />
        </svg>
      )
    case 'channel':
      return (
        <svg {...common}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      )
    case 'development':
      return (
        <svg {...common}>
          <path d="M3 21h18" />
          <path d="M5 21V7l7-4v18" />
          <path d="M12 11h7v10" />
          <path d="M8 10h1" />
          <path d="M8 14h1" />
          <path d="M15 15h1" />
        </svg>
      )
    case 'corporate':
    default:
      return (
        <svg {...common}>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          <path d="M3 13h18" />
        </svg>
      )
  }
}

const DEFAULT_PARTNER_TYPES = [
  {
    number: '01',
    icon: 'land',
    title: 'Landowners & Joint Ventures',
    description:
      'Strategic collaboration with landowners seeking structured development, plotting, or sale of residential and commercial land parcels.',
    points: [
      'Transparent feasibility & valuation discussions',
      'Joint development & revenue-sharing models',
      'End-to-end buyer and investor positioning',
    ],
  },
  {
    number: '02',
    icon: 'channel',
    title: 'Channel Partners & Associates',
    description:
      'Coordinated real estate brokerage and referral partnerships across Tamil Nadu, Karnataka, Kerala, Andhra Pradesh, Telangana, and Puducherry.',
    points: [
      'Verified residential & commercial inventory access',
      'Structured client site-visit coordination',
      'Clear and timely commission frameworks',
    ],
  },
  {
    number: '03',
    icon: 'development',
    title: 'Builders, Architects & Contractors',
    description:
      'Collaborative execution with qualified project professionals, structural engineers, and construction firms for turnkey developments.',
    points: [
      'Residential & commercial project coordination',
      'Quality-focused planning & execution support',
      'Long-term regional project pipeline',
    ],
  },
  {
    number: '04',
    icon: 'corporate',
    title: 'Corporate & Retail Expansion',
    description:
      'Dedicated location advisory for retail brands, hospitality operators, and businesses expanding across South Indian growth corridors.',
    points: [
      'High-street & showroom site identification',
      'Commercial leasing & owner negotiations',
      'Multi-city South India market coverage',
    ],
  },
]

const DEFAULT_BENEFITS = [
  {
    number: '01',
    title: 'Transparent Dealings',
    description:
      'Clear documentation, honest market feedback, and accountable communication at every stage.',
  },
  {
    number: '02',
    title: 'South India Reach',
    description:
      'Active network spanning Tamil Nadu, Karnataka, Kerala, Andhra Pradesh, Telangana, and Puducherry.',
  },
  {
    number: '03',
    title: 'Curated Opportunities',
    description:
      'Focused shortlisting across residential plots, commercial premises, and strategic land assets.',
  },
  {
    number: '04',
    title: 'Long-Term Value',
    description:
      'Partnerships built on mutual trust, repeat collaboration, and sustainable property outcomes.',
  },
]

function Partner({
  eyebrow = 'Strategic Collaborations',
  heading = 'Growing Together Across South India',
  lead = 'Arockiam Developers collaborates with landowners, channel partners, builders, and corporate occupiers to unlock high-potential real estate opportunities across South India. Our partnerships are built on transparency, market discipline, and shared long-term value.',
  categoriesEyebrow = 'Partnership Models',
  categoriesHeading = 'Who Can Partner With Us',
  partnerTypes = DEFAULT_PARTNER_TYPES,
  benefitsEyebrow = 'The Arockiam Advantage',
  benefitsHeading = 'Why Partner With Arockiam Developers',
  benefits = DEFAULT_BENEFITS,
  ctaTitle = 'Ready to explore a partnership?',
  ctaText = 'Connect with our team to discuss joint ventures, channel associations, or commercial expansion requirements.',
  ctaLabel = 'Connect With Us',
  onContactClick,
}) {
  return (
    <div className="partner-root">
      <style>{PARTNER_STYLES}</style>

      {/* 1. Overview */}
      <motion.section
        className="partner-intro-band"
        aria-label="Partnership Overview"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_OPTS}
        transition={{ duration: 0.5, ease: PARTNER_EASE }}
      >
        <div className="partner-container">
          <div className="partner-intro-grid">
            <div>
              <span className="partner-eyebrow">{eyebrow}</span>
              <h2 className="partner-heading">{heading}</h2>
            </div>
            <p className="partner-lead">{lead}</p>
          </div>
        </div>
      </motion.section>

      {/* 2. Partnership Categories */}
      <section className="partner-categories-band" aria-label="Partnership Models">
        <div className="partner-container">
          <motion.div
            className="partner-section-head"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_OPTS}
            transition={{ duration: 0.45, ease: PARTNER_EASE }}
          >
            <span className="partner-eyebrow">{categoriesEyebrow}</span>
            <h2 className="partner-heading">{categoriesHeading}</h2>
          </motion.div>

          <div className="partner-cards-grid">
            {partnerTypes.map((item, index) => (
              <motion.article
                key={item.title}
                className="partner-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_OPTS}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                  ease: PARTNER_EASE,
                }}
              >
                <div className="partner-card-top">
                  <div className="partner-card-head-left">
                    <div className="partner-icon-box">
                      <PartnerIcon type={item.icon} />
                    </div>
                    <h3 className="partner-card-title">{item.title}</h3>
                  </div>
                  <span className="partner-card-num">{item.number}</span>
                </div>
                <p className="partner-card-desc">{item.description}</p>
                {item.points?.length > 0 && (
                  <ul className="partner-card-points">
                    {item.points.map((pt) => (
                      <li key={pt} className="partner-card-point">
                        <span className="partner-point-dot" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Benefits */}
      <section className="partner-benefits-band" aria-label="Partnership Benefits">
        <div className="partner-container">
          <motion.div
            className="partner-section-head"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_OPTS}
            transition={{ duration: 0.45, ease: PARTNER_EASE }}
          >
            <span className="partner-eyebrow">{benefitsEyebrow}</span>
            <h2 className="partner-heading">{benefitsHeading}</h2>
          </motion.div>

          <div className="partner-benefits-grid">
            {benefits.map((item, index) => (
              <motion.div
                key={item.title}
                className="partner-benefit-item"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_OPTS}
                transition={{
                  duration: 0.42,
                  delay: index * 0.07,
                  ease: PARTNER_EASE,
                }}
              >
                <span className="partner-benefit-num">{item.number}</span>
                <h3 className="partner-benefit-title">{item.title}</h3>
                <p className="partner-benefit-desc">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Call to Action */}
      <section className="partner-cta-band" aria-label="Partner Inquiry">
        <div className="partner-container">
          <motion.div
            className="partner-cta-box"
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={VIEWPORT_OPTS}
            transition={{ duration: 0.5, ease: PARTNER_EASE }}
          >
            <div>
              <h2 className="partner-cta-title">{ctaTitle}</h2>
              <p className="partner-cta-text">{ctaText}</p>
            </div>
            <button
              type="button"
              className="partner-cta-btn"
              onClick={onContactClick}
            >
              <span>{ctaLabel}</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Partner
