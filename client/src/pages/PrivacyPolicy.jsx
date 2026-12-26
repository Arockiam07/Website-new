import { motion } from 'framer-motion'

const LEGAL_PAGE_STYLES = `
  .legal-page {
    flex: 1 1 auto;
    width: 100%;
    background: #ffffff;
    padding-top: 76px;
    text-align: left;
    overflow-x: clip;
  }

  .legal-header {
    border-bottom: 1px solid rgba(15, 23, 42, 0.08);
    background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
  }

  .legal-header-inner {
    width: 100%;
    max-width: 1120px;
    margin: 0 auto;
    padding: 36px 20px 30px;
  }

  @media (min-width: 768px) {
    .legal-header-inner {
      padding: 52px 32px 40px;
    }
  }

  @media (min-width: 1024px) {
    .legal-header-inner {
      padding: 64px 48px 46px;
    }
  }

  .legal-eyebrow {
    display: inline-block;
    margin-bottom: 6px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.65rem;
    font-weight: 600;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #8c6d3f;
  }

  .legal-title {
    margin: 0;
    font-family: var(--heading, 'Cormorant Garamond', Georgia, serif);
    font-size: clamp(2rem, 3.6vw, 3rem);
    font-weight: 600;
    line-height: 1.1;
    color: #0a0a0a;
  }

  .legal-meta {
    margin: 12px 0 0;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.85rem;
    color: #64748b;
  }

  .legal-body {
    width: 100%;
    max-width: 1120px;
    margin: 0 auto;
    padding: 40px 20px 80px;
  }

  @media (min-width: 768px) {
    .legal-body {
      padding: 52px 32px 96px;
    }
  }

  @media (min-width: 1024px) {
    .legal-body {
      padding: 64px 48px 112px;
    }
  }

  .legal-layout {
    display: grid;
    grid-template-columns: 1fr;
    gap: 36px;
    align-items: start;
  }

  @media (min-width: 960px) {
    .legal-layout {
      grid-template-columns: minmax(0, 0.32fr) minmax(0, 0.68fr);
      gap: 56px;
    }
  }

  .legal-toc {
    padding: 22px;
    border-radius: 14px;
    background: #f8fafc;
    border: 1px solid rgba(15, 23, 42, 0.08);
  }

  @media (min-width: 960px) {
    .legal-toc {
      position: sticky;
      top: 100px;
    }
  }

  .legal-toc-title {
    margin: 0 0 12px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #64748b;
  }

  .legal-toc-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 9px;
  }

  .legal-toc-link {
    display: flex;
    align-items: baseline;
    gap: 10px;
    text-decoration: none;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.84rem;
    color: #475569;
    transition: color 0.2s ease;
  }

  .legal-toc-link:hover {
    color: #0a0a0a;
  }

  .legal-toc-num {
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    color: #8c6d3f;
    flex-shrink: 0;
  }

  .legal-sections {
    display: flex;
    flex-direction: column;
    gap: 32px;
  }

  .legal-section {
    padding-bottom: 28px;
    border-bottom: 1px solid rgba(15, 23, 42, 0.08);
    scroll-margin-top: 96px;
  }

  .legal-section:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  .legal-section-num {
    display: inline-block;
    margin-bottom: 6px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.18em;
    color: #8c6d3f;
  }

  .legal-section-heading {
    margin: 0 0 12px;
    font-family: var(--heading, 'Cormorant Garamond', Georgia, serif);
    font-size: clamp(1.45rem, 2.2vw, 1.85rem);
    font-weight: 600;
    line-height: 1.2;
    color: #0a0a0a;
  }

  .legal-text {
    margin: 0 0 12px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.94rem;
    line-height: 1.75;
    color: #475569;
  }

  .legal-text:last-child {
    margin-bottom: 0;
  }

  .legal-list {
    margin: 10px 0 0;
    padding-left: 18px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.92rem;
    line-height: 1.68;
    color: #475569;
  }

  .legal-contact-link {
    color: #0f172a;
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`

const PRIVACY_SECTIONS = [
  {
    id: 'information-collected',
    number: '01',
    title: 'Information We Collect',
    paragraphs: [
      'Arockiam Developers respects your privacy and is committed to protecting the personal information you share when exploring our real estate consultancy, property listings, and advisory services across South India.',
    ],
    points: [
      'Contact details you submit through enquiry forms, including your name, email address, phone number, and preferred location.',
      'Property requirements such as residential, commercial, land, plot, leasing, or partnership preferences.',
      'Communication records when you contact us via email, phone, WhatsApp, or consultation requests.',
      'Basic technical information such as browser type and device viewport used to ensure responsive site performance.',
    ],
  },
  {
    id: 'how-we-use',
    number: '02',
    title: 'How We Use Your Information',
    paragraphs: [
      'We use your information strictly to deliver reliable, transparent, and tailored real estate services:',
    ],
    points: [
      'Responding to property enquiries, consultation requests, and partnership proposals.',
      'Shortlisting relevant residential, commercial, or land opportunities across Tamil Nadu, Karnataka, Kerala, Andhra Pradesh, Telangana, and Puducherry.',
      'Coordinating site visits, owner-buyer introductions, and transaction documentation.',
      'Sharing portfolio updates or briefings when you choose to subscribe.',
    ],
  },
  {
    id: 'information-sharing',
    number: '03',
    title: 'Information Sharing & Confidentiality',
    paragraphs: [
      'We do not sell, rent, or trade your personal information to third parties.',
      'Where required to fulfil your specific request—such as arranging a property inspection, joint venture discussion, or construction feasibility review—relevant details may be shared solely with verified property owners, developers, or qualified project partners on a need-to-know basis.',
    ],
  },
  {
    id: 'data-security',
    number: '04',
    title: 'Data Security & Retention',
    paragraphs: [
      'We implement reasonable administrative and technical safeguards to protect your personal data against unauthorized access, disclosure, or misuse.',
      'Information is retained only for as long as necessary to address your enquiries, support ongoing client or partner relationships, or satisfy applicable legal obligations.',
    ],
  },
  {
    id: 'cookies-preferences',
    number: '05',
    title: 'Cookies & Browser Preferences',
    paragraphs: [
      'Our website may use minimal, essential browser storage to support smooth navigation, form states, and user-experience preferences. We do not use intrusive third-party advertising trackers.',
    ],
  },
  {
    id: 'your-rights',
    number: '06',
    title: 'Your Rights & Choices',
    paragraphs: [
      'You may request access to, correction of, or deletion of the personal information you have shared with us at any time, or opt out of receiving portfolio updates.',
    ],
  },
  {
    id: 'privacy-contact',
    number: '07',
    title: 'Contact Us',
    paragraphs: [
      'If you have any questions regarding this Privacy Policy or how your information is handled, please reach out to Arockiam Developers at info@arockiamdevelopers.com or visit our Contact Us page.',
    ],
  },
]

function PrivacyPolicy({ onNavigate }) {
  return (
    <main className="legal-page">
      <style>{LEGAL_PAGE_STYLES}</style>

      <motion.header
        className="legal-header"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="legal-header-inner">
          <span className="legal-eyebrow">Legal &amp; Governance</span>
          <h1 className="legal-title">Privacy Policy</h1>
          <p className="legal-meta">
            Arockiam Developers &bull; Effective Date: December 2026
          </p>
        </div>
      </motion.header>

      <motion.div
        className="legal-body"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="legal-layout">
          <aside className="legal-toc" aria-label="Privacy Policy Sections">
            <h2 className="legal-toc-title">Contents</h2>
            <ol className="legal-toc-list">
              {PRIVACY_SECTIONS.map((sec) => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`} className="legal-toc-link">
                    <span className="legal-toc-num">{sec.number}</span>
                    <span>{sec.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </aside>

          <div className="legal-sections">
            {PRIVACY_SECTIONS.map((sec) => (
              <section key={sec.id} id={sec.id} className="legal-section">
                <span className="legal-section-num">{sec.number}</span>
                <h2 className="legal-section-heading">{sec.title}</h2>
                {sec.paragraphs.map((p) => (
                  <p key={p} className="legal-text">
                    {p}
                  </p>
                ))}
                {sec.points && (
                  <ul className="legal-list">
                    {sec.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                )}
                {sec.id === 'privacy-contact' && onNavigate && (
                  <p className="legal-text" style={{ marginTop: '14px' }}>
                    <a
                      href="/contact"
                      className="legal-contact-link"
                      onClick={(e) => {
                        e.preventDefault()
                        onNavigate('/contact')
                      }}
                    >
                      Go to Contact Us &rarr;
                    </a>
                  </p>
                )}
              </section>
            ))}
          </div>
        </div>
      </motion.div>
    </main>
  )
}

export default PrivacyPolicy
