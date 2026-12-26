import { motion } from 'framer-motion'

const SERVICE_STYLES = `
  .service-section {
    width: 100%;
    text-align: left;
    background: #ffffff;
  }

  .service-container {
    width: 100%;
    max-width: 1400px;
    margin: 0 auto;
    padding: 32px 16px 56px;
  }

  @media (min-width: 768px) {
    .service-container {
      padding: 40px 32px 64px;
    }
  }

  @media (min-width: 1024px) {
    .service-container {
      padding: 48px 40px 76px;
    }
  }

  .service-section-head {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 16px;
  }

  @media (min-width: 768px) {
    .service-section-head {
      flex-direction: row;
      align-items: flex-end;
      justify-content: space-between;
      gap: 24px;
      margin-bottom: 20px;
    }
  }

  .service-eyebrow {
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

  .service-eyebrow-rule {
    width: 22px;
    height: 1px;
    background: #b08d57;
    flex-shrink: 0;
  }

  .service-heading {
    margin: 4px 0 0;
    font-family: var(--heading, 'Cormorant Garamond', Georgia, serif);
    font-size: clamp(1.5rem, 1.25rem + 1.1vw, 2.05rem);
    font-weight: 600;
    line-height: 1.15;
    color: #0a0a0a;
  }

  .service-intro {
    margin: 0;
    max-width: 400px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.85rem;
    line-height: 1.55;
    color: #475569;
  }

  /* 1-col mobile, 2-col tablet, 3-col balanced 3x2 grid on desktop */
  .service-grid {
    display: grid;
    grid-template-columns: 1fr;
    row-gap: 54px;
    column-gap: 20px;
    align-items: stretch;
    padding-top: 48px;
  }

  @media (min-width: 640px) {
    .service-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      row-gap: 58px;
      column-gap: 22px;
    }
  }

  @media (min-width: 1024px) {
    .service-grid {
      grid-template-columns: repeat(4, minmax(0, 1fr));
      row-gap: 60px;
      column-gap: 18px;
      padding-top: 52px;
    }
  }

  .service-card {
    position: relative;
    display: flex;
    flex-direction: column;
    background: linear-gradient(180deg, #ffffff 0%, #fcfcfd 100%);
    border: 1px solid rgba(15, 23, 42, 0.08);
    border-radius: 18px;
    padding: 0 18px 18px;
    box-shadow:
      0 14px 30px -14px rgba(15, 23, 42, 0.12),
      0 4px 10px -4px rgba(15, 23, 42, 0.05);
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
      box-shadow 0.35s cubic-bezier(0.22, 1, 0.36, 1),
      border-color 0.25s ease;
    will-change: transform;
  }

  .service-card:hover {
    z-index: 1;
    transform: translate3d(0, -6px, 0);
    border-color: rgba(176, 141, 87, 0.45);
    box-shadow:
      0 26px 52px -18px rgba(15, 23, 42, 0.2),
      0 10px 22px -8px rgba(176, 141, 87, 0.18);
  }

  /* 3D Floating Pedestal Emblem */
  .service-pedestal-wrap {
    display: flex;
    justify-content: center;
    margin-top: -40px;
    margin-bottom: 14px;
    perspective: 700px;
  }

  .service-pedestal {
    position: relative;
    width: 84px;
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 18px 18px 24px 24px;
    background: linear-gradient(165deg, #ffffff 0%, #f8fafc 60%, #eef2f6 100%);
    border: 1px solid rgba(255, 255, 255, 0.9);
    box-shadow:
      0 18px 32px -10px rgba(15, 23, 42, 0.22),
      0 6px 12px -4px rgba(176, 141, 87, 0.2),
      inset 0 2px 4px rgba(255, 255, 255, 1),
      inset 0 -5px 10px rgba(15, 23, 42, 0.06);
    transform: rotateX(8deg);
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
      box-shadow 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .service-pedestal::before {
    content: '';
    position: absolute;
    top: -4px;
    left: -5px;
    right: -5px;
    height: 10px;
    border-radius: 999px;
    background: linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%);
    border: 1px solid rgba(15, 23, 42, 0.06);
    box-shadow: 0 3px 8px -2px rgba(15, 23, 42, 0.12);
    z-index: -1;
  }

  .service-card:hover .service-pedestal {
    transform: rotateX(0deg) translateY(-4px) scale(1.04);
    box-shadow:
      0 24px 38px -10px rgba(15, 23, 42, 0.26),
      0 8px 16px -4px rgba(176, 141, 87, 0.28),
      inset 0 2px 4px rgba(255, 255, 255, 1),
      inset 0 -4px 8px rgba(176, 141, 87, 0.12);
  }

  .service-pedestal-svg {
    width: 48px;
    height: 48px;
    display: block;
    filter: drop-shadow(0 4px 6px rgba(15, 23, 42, 0.12));
  }

  .service-card-body {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    gap: 12px;
  }

  .service-card-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 4px;
  }

  .service-card-index {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.6rem;
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #8c6d3f;
  }

  .service-card-title {
    margin: 0;
    font-family: var(--heading, 'Cormorant Garamond', Georgia, serif);
    font-size: 1.32rem;
    font-weight: 600;
    line-height: 1.18;
    color: #0a0a0a;
  }

  .service-card-desc {
    margin: 2px 0 0;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.8rem;
    line-height: 1.5;
    color: #475569;
  }

  .service-card-divider {
    height: 1px;
    background: rgba(15, 23, 42, 0.08);
    border: 0;
    margin: 0;
  }

  .service-card-list {
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 7px;
  }

  .service-card-list-item {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.8125rem;
    line-height: 1.42;
    color: #1e293b;
  }

  .service-card-bullet {
    width: 4px;
    height: 4px;
    margin-top: 7px;
    border-radius: 50%;
    background: #b08d57;
    flex-shrink: 0;
  }

  .service-card-footer {
    margin-top: auto;
    padding-top: 10px;
    border-top: 1px solid rgba(15, 23, 42, 0.06);
    display: flex;
    justify-content: center;
  }

  .service-card-cta {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-height: 40px;
    padding: 6px 2px;
    border: none;
    background: transparent;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #0a0a0a;
    cursor: pointer;
    transition: color 0.2s ease, gap 0.2s ease;
    -webkit-tap-highlight-color: transparent;
  }

  .service-card-cta::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 6px;
    height: 1.5px;
    background: #b08d57;
    transform: scaleX(0);
    transform-origin: left center;
    transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .service-card-cta:hover {
    color: #8c6d3f;
    gap: 10px;
  }

  .service-card-cta:hover::after {
    transform: scaleX(1);
  }

  .service-card-cta:focus-visible {
    outline: 2px solid #b08d57;
    outline-offset: 2px;
  }

  /* Simple, refined closing band */
  .service-closing-band {
    background: #f8fafc;
    border-top: 1px solid rgba(15, 23, 42, 0.08);
    padding: 36px 20px;
  }

  @media (min-width: 768px) {
    .service-closing-band {
      padding: 44px 32px;
    }
  }

  @media (min-width: 1024px) {
    .service-closing-band {
      padding: 48px 40px;
    }
  }

  .service-closing-inner {
    width: 100%;
    max-width: 1320px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  @media (min-width: 768px) {
    .service-closing-inner {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      gap: 40px;
    }
  }

  .service-closing-copy {
    display: flex;
    flex-direction: column;
    gap: 6px;
    max-width: 560px;
  }

  .service-closing-title {
    margin: 0;
    font-family: var(--heading, 'Cormorant Garamond', Georgia, serif);
    font-size: clamp(1.6rem, 1.3rem + 1.2vw, 2.2rem);
    font-weight: 600;
    line-height: 1.15;
    color: #0a0a0a;
  }

  .service-closing-text {
    margin: 0;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.9375rem;
    line-height: 1.65;
    color: #475569;
  }

  .service-closing-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }

  .service-btn-primary,
  .service-btn-secondary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 46px;
    padding: 12px 24px;
    border-radius: 999px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
    transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease,
      transform 0.15s ease;
    -webkit-tap-highlight-color: transparent;
  }

  .service-btn-primary {
    border: 1px solid #0b0d11;
    background: #0b0d11;
    color: #ffffff;
  }

  .service-btn-primary:hover {
    background: #1e293b;
    border-color: #1e293b;
  }

  .service-btn-secondary {
    border: 1px solid rgba(15, 23, 42, 0.2);
    background: #ffffff;
    color: #0a0a0a;
  }

  .service-btn-secondary:hover {
    border-color: #0a0a0a;
    background: #f1f5f9;
  }

  .service-btn-primary:active,
  .service-btn-secondary:active {
    transform: scale(0.98);
  }

  @media (prefers-reduced-motion: reduce) {
    .service-card,
    .service-pedestal,
    .service-card-cta,
    .service-btn-primary,
    .service-btn-secondary {
      transition: none;
    }
  }
`

function Service3DIcon({ type }) {
  if (type === 'residential') {
    return (
      <svg className="service-pedestal-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="res-roof" x1="8" y1="14" x2="56" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#d4b47e" />
            <stop offset="100%" stopColor="#9c7a45" />
          </linearGradient>
          <linearGradient id="res-front" x1="16" y1="28" x2="36" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e2e8f0" />
          </linearGradient>
          <linearGradient id="res-side" x1="36" y1="26" x2="50" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
        </defs>
        <path d="M14 28L34 15L50 26V49L34 54L14 48V28Z" fill="url(#res-front)" />
        <path d="M34 15L50 26V49L34 54V15Z" fill="url(#res-side)" />
        <path d="M10 29L34 12L54 27L50 30L34 18L14 32L10 29Z" fill="url(#res-roof)" />
        <rect x="21" y="34" width="7" height="15" rx="1" fill="#0f172a" />
        <rect x="39" y="31" width="6" height="7" rx="1" fill="#b08d57" fillOpacity="0.85" />
      </svg>
    )
  }

  if (type === 'commercial') {
    return (
      <svg className="service-pedestal-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="com-left" x1="16" y1="12" x2="34" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="com-right" x1="34" y1="16" x2="50" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#d4b47e" />
            <stop offset="100%" stopColor="#8c6d3f" />
          </linearGradient>
        </defs>
        <path d="M16 18L34 11V53L16 48V18Z" fill="url(#com-left)" />
        <path d="M34 11L48 18V49L34 53V11Z" fill="url(#com-right)" />
        <path d="M21 23L29 20V25L21 28V23Z" fill="#e2e8f0" fillOpacity="0.85" />
        <path d="M21 32L29 29V34L21 37V32Z" fill="#e2e8f0" fillOpacity="0.7" />
        <path d="M38 22L44 25V30L38 27V22Z" fill="#ffffff" fillOpacity="0.85" />
        <path d="M38 31L44 34V39L38 36V31Z" fill="#ffffff" fillOpacity="0.7" />
      </svg>
    )
  }

  if (type === 'plots') {
    return (
      <svg className="service-pedestal-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="plot-top" x1="12" y1="22" x2="52" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#e7d3ad" />
            <stop offset="100%" stopColor="#b08d57" />
          </linearGradient>
          <linearGradient id="plot-edge" x1="12" y1="36" x2="52" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8c6d3f" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>
        <path d="M10 34L32 22L54 34L32 46L10 34Z" fill="url(#plot-top)" />
        <path d="M10 34L32 46V52L10 40V34Z" fill="#9c7a45" />
        <path d="M54 34L32 46V52L54 40V34Z" fill="url(#plot-edge)" />
        <path d="M21 28L43 40M43 28L21 40" stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.8" />
        <path d="M32 13C28.7 13 26 15.7 26 19C26 23.5 32 29 32 29C32 29 38 23.5 38 19C38 15.7 35.3 13 32 13Z" fill="#0f172a" />
        <circle cx="32" cy="19" r="2.5" fill="#d4b47e" />
      </svg>
    )
  }

  if (type === 'construction') {
    return (
      <svg className="service-pedestal-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="con-crane" x1="12" y1="12" x2="52" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#d4b47e" />
            <stop offset="100%" stopColor="#8c6d3f" />
          </linearGradient>
        </defs>
        <rect x="14" y="34" width="22" height="18" rx="2" fill="#0f172a" />
        <rect x="34" y="26" width="16" height="26" rx="2" fill="url(#con-crane)" />
        <path d="M18 16H48M22 16V34M22 22L30 16" stroke="#8c6d3f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M40 32H45M40 38H45M40 44H45" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  }

  if (type === 'advisory') {
    return (
      <svg className="service-pedestal-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="adv-ring" x1="16" y1="12" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#d4b47e" />
            <stop offset="100%" stopColor="#8c6d3f" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="30" r="18" fill="#0f172a" />
        <circle cx="32" cy="30" r="12" fill="url(#adv-ring)" />
        <path d="M32 18L35 27L44 30L35 33L32 42L29 33L20 30L29 27L32 18Z" fill="#ffffff" />
      </svg>
    )
  }

  return (
    <svg className="service-pedestal-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="con-card" x1="14" y1="14" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d4b47e" />
          <stop offset="100%" stopColor="#8c6d3f" />
        </linearGradient>
      </defs>
      <rect x="14" y="18" width="30" height="32" rx="5" fill="#0f172a" />
      <rect x="20" y="14" width="30" height="32" rx="5" fill="url(#con-card)" />
      <path d="M27 24H43M27 30H43M27 36H37" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="44" cy="42" r="8" fill="#ffffff" />
      <path d="M40.5 42L43 44.5L47.5 39.5" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const DEFAULT_SERVICES = [
  {
    id: 'residential-property-consultancy',
    iconType: 'residential',
    number: '01',
    title: 'Residential Property Consultancy',
    description:
      'Assistance with identifying and evaluating residential plots, apartments, villas, independent houses and other housing opportunities.',
    points: [
      'Residential property sourcing',
      'Buying and selling assistance',
      'Plot and land opportunities',
      'Site visit coordination',
      'Requirement-based property shortlisting',
    ],
  },
  {
    id: 'commercial-property-consultancy',
    iconType: 'commercial',
    number: '02',
    title: 'Commercial Property Consultancy',
    description:
      'Property sourcing and coordination for businesses, investors and owners seeking commercial real estate.',
    points: [
      'Retail shops and showrooms',
      'Office spaces and business premises',
      'Commercial buildings and land',
      'High-street and suitable location sourcing',
      'Commercial property buying, selling and leasing support',
    ],
  },
  {
    id: 'land-plot-solutions',
    iconType: 'plots',
    number: '03',
    title: 'Land & Plot Solutions',
    description:
      'Support for clients exploring land and plot opportunities for residential, commercial or investment purposes.',
    points: [
      'Land and plot sourcing',
      'Owner and buyer coordination',
      'Site inspection coordination',
      'Initial information collection',
      'Transaction process coordination',
    ],
  },
  {
    id: 'buying-selling-leasing',
    iconType: 'consultancy',
    number: '04',
    title: 'Buying, Selling & Leasing',
    description:
      'Coordination between property owners, buyers, landlords and tenants to help move property enquiries forward.',
    points: [
      'Buyer and seller enquiries',
      'Residential and commercial leasing',
      'Rental property sourcing',
      'Negotiation coordination',
      'Documentation checklist coordination',
    ],
  },
  {
    id: 'construction-development',
    iconType: 'construction',
    number: '05',
    title: 'Construction & Development',
    description:
      'Construction and development services may be offered directly or through qualified project professionals and partners, depending on project scope and applicable approvals.',
    points: [
      'Residential construction coordination',
      'Commercial construction coordination',
      'Project planning and execution coordination',
      'Renovation and redevelopment opportunities',
      'Development feasibility discussions',
    ],
  },
  {
    id: 'property-retail-location-advisory',
    iconType: 'advisory',
    number: '06',
    title: 'Property & Retail Location Advisory',
    description:
      'Location-focused support for businesses seeking suitable premises and property owners looking to reach prospective occupiers.',
    points: [
      'Retail site identification',
      'Location and frontage requirement mapping',
      'Property owner coordination',
      'Site comparison and visit planning',
      'Lease discussion coordination',
    ],
  },
]

function Service({
  eyebrow = 'What We Offer',
  heading = 'Our Core Services',
  intro = 'End-to-end real estate solutions across residential, commercial, land, and strategic advisory.',
  services = DEFAULT_SERVICES,
  onConsult,
  onExploreProperties,
}) {
  return (
    <section className="service-section" aria-labelledby="core-services-heading">
      <style>{SERVICE_STYLES}</style>

      <div className="service-container">
        <motion.div
          className="service-section-head"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <span className="service-eyebrow">
              <span className="service-eyebrow-rule" aria-hidden="true" />
              {eyebrow}
            </span>
            <h2 id="core-services-heading" className="service-heading">
              {heading}
            </h2>
          </div>
          {intro && <p className="service-intro">{intro}</p>}
        </motion.div>

        <div className="service-grid">
          {services.map((service, index) => (
            <motion.article
              key={service.id}
              className="service-card"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.08 + index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileTap={{ scale: 0.99 }}
            >
              <div className="service-pedestal-wrap">
                <div className="service-pedestal">
                  <Service3DIcon type={service.iconType || 'residential'} />
                </div>
              </div>

              <div className="service-card-body">
                <header className="service-card-header">
                  <span className="service-card-index">{service.number}</span>
                  <h3 className="service-card-title">{service.title}</h3>
                  {service.description && (
                    <p className="service-card-desc">{service.description}</p>
                  )}
                </header>

                <hr className="service-card-divider" />

                <ul className="service-card-list">
                  {service.points.map((point) => (
                    <li key={point} className="service-card-list-item">
                      <span className="service-card-bullet" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {onConsult && (
                  <footer className="service-card-footer">
                    <button
                      type="button"
                      className="service-card-cta"
                      onClick={() => onConsult(service)}
                    >
                      <span>Enquire Now</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M3.5 8h9m0 0L9 4.5M12.5 8L9 11.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </footer>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {(onConsult || onExploreProperties) && (
        <motion.div
          className="service-closing-band"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="service-closing-inner">
            <div className="service-closing-copy">
              <h2 className="service-closing-title">
                Ready to discuss your property goals?
              </h2>
              <p className="service-closing-text">
                Connect with our team for tailored residential, commercial, and land
                advisory across South India.
              </p>
            </div>

            <div className="service-closing-actions">
              {onConsult && (
                <button
                  type="button"
                  className="service-btn-primary"
                  onClick={() => onConsult(null)}
                >
                  Contact Us
                </button>
              )}
              {onExploreProperties && (
                <button
                  type="button"
                  className="service-btn-secondary"
                  onClick={onExploreProperties}
                >
                  View Properties
                </button>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </section>
  )
}

export default Service
