import { motion } from 'framer-motion'

const TERMS_PAGE_STYLES = `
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

const TERMS_SECTIONS = [
  {
    id: 'acceptance',
    number: '01',
    title: 'Acceptance of Terms',
    paragraphs: [
      'By accessing or using the Arockiam Developers website, you agree to comply with and be bound by these Terms & Conditions. If you do not agree with any part of these terms, please refrain from using this website.',
    ],
  },
  {
    id: 'scope-of-services',
    number: '02',
    title: 'Scope of Services',
    paragraphs: [
      'Arockiam Developers provides real estate consultancy, property sourcing, buying, selling, leasing, land & plot development coordination, retail/corporate property advisory, and construction coordination services across South India.',
      'Specific project engagements, brokerage mandates, joint ventures, or construction contracts are governed by separate written agreements executed between the relevant parties.',
    ],
  },
  {
    id: 'property-information',
    number: '03',
    title: 'Property Information & Due Diligence',
    paragraphs: [
      'All property descriptions, dimensions, pricing, visuals, and availability details displayed on this website are provided in good faith for general informational purposes only and are subject to change without notice.',
    ],
    points: [
      'Prospective buyers, tenants, and investors are advised to conduct independent legal, title, regulatory, and technical verification prior to entering into any transaction.',
      'Approvals, zoning, and statutory clearances depend on the respective local authorities and project scope.',
    ],
  },
  {
    id: 'no-binding-offer',
    number: '04',
    title: 'No Binding Offer or Advisory Guarantee',
    paragraphs: [
      'Nothing on this website constitutes a legally binding offer, solicitation, or financial/legal advice. Submitting an enquiry form or contacting our team initiates a consultation discussion and does not create a contractual obligation.',
    ],
  },
  {
    id: 'user-conduct',
    number: '05',
    title: 'Client & Partner Responsibilities',
    paragraphs: [
      'When submitting enquiries, partnership proposals, or property requirements, you agree to provide accurate and truthful information and to use our website solely for lawful real estate and business purposes.',
    ],
  },
  {
    id: 'intellectual-property',
    number: '06',
    title: 'Intellectual Property',
    paragraphs: [
      'All trademarks, logos, editorial copy, layouts, and visual materials on this website belong to Arockiam Developers or their respective licensors and may not be reproduced, distributed, or reused commercially without prior written consent.',
    ],
  },
  {
    id: 'limitation-liability',
    number: '07',
    title: 'Limitation of Liability',
    paragraphs: [
      'To the fullest extent permitted by applicable law, Arockiam Developers shall not be liable for any indirect, incidental, or consequential damages arising from the use of this website or reliance on general property information published herein.',
    ],
  },
  {
    id: 'governing-law',
    number: '08',
    title: 'Governing Law & Updates',
    paragraphs: [
      'These Terms & Conditions are governed by the laws of India. We reserve the right to update these terms periodically; continued use of the website constitutes acceptance of the revised terms.',
      'For questions regarding these terms, please contact info@arockiamdevelopers.com or visit our Contact Us page.',
    ],
  },
]

function TermsAndConditions({ onNavigate }) {
  return (
    <main className="legal-page">
      <style>{TERMS_PAGE_STYLES}</style>

      <motion.header
        className="legal-header"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="legal-header-inner">
          <span className="legal-eyebrow">Legal &amp; Governance</span>
          <h1 className="legal-title">Terms &amp; Conditions</h1>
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
          <aside className="legal-toc" aria-label="Terms & Conditions Sections">
            <h2 className="legal-toc-title">Contents</h2>
            <ol className="legal-toc-list">
              {TERMS_SECTIONS.map((sec) => (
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
            {TERMS_SECTIONS.map((sec) => (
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
                {sec.id === 'governing-law' && onNavigate && (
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

export default TermsAndConditions
