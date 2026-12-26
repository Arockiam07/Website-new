import { motion } from 'framer-motion'
import Partner from '../components/Partner'

const PARTNERS_PAGE_STYLES = `
  .partners-page {
    flex: 1 1 auto;
    width: 100%;
    background: #ffffff;
    padding-top: 76px;
    text-align: left;
    overflow-x: clip;
  }

  .partners-header {
    border-bottom: 1px solid rgba(15, 23, 42, 0.08);
    background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
  }

  .partners-header-inner {
    width: 100%;
    max-width: 1280px;
    margin: 0 auto;
    padding: 36px 20px 30px;
  }

  @media (min-width: 768px) {
    .partners-header-inner {
      padding: 52px 32px 40px;
    }
  }

  @media (min-width: 1024px) {
    .partners-header-inner {
      padding: 64px 48px 46px;
    }
  }

  .partners-eyebrow {
    display: inline-block;
    margin-bottom: 6px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.65rem;
    font-weight: 600;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #64748b;
  }

  .partners-title {
    margin: 0;
    font-family: var(--heading, 'Cormorant Garamond', Georgia, serif);
    font-size: clamp(2rem, 3.6vw, 3rem);
    font-weight: 600;
    line-height: 1.1;
    color: #0a0a0a;
  }
`

function Partners({ onNavigate }) {
  return (
    <main className="partners-page">
      <style>{PARTNERS_PAGE_STYLES}</style>

      <motion.header
        className="partners-header"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="partners-header-inner">
          <span className="partners-eyebrow">Partner With Us</span>
          <h1 className="partners-title">
            Strategic Real Estate Partnerships Across South India.
          </h1>
        </div>
      </motion.header>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        <Partner
          onContactClick={() => {
            if (onNavigate) onNavigate('/contact')
          }}
        />
      </motion.div>
    </main>
  )
}

export default Partners
