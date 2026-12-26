import { motion } from 'framer-motion'
import Contact from '../components/Contact'

const CONTACTS_PAGE_STYLES = `
  .contacts-page {
    flex: 1 1 auto;
    width: 100%;
    background: #ffffff;
    padding-top: 76px;
    text-align: left;
    overflow-x: clip;
  }

  .contacts-header {
    border-bottom: 1px solid rgba(15, 23, 42, 0.08);
    background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
  }

  .contacts-header-inner {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 32px 20px 28px;
  }

  @media (min-width: 768px) {
    .contacts-header-inner {
      padding: 48px 32px 36px;
    }
  }

  @media (min-width: 1024px) {
    .contacts-header-inner {
      padding: 56px 48px 40px;
    }
  }

  .contacts-eyebrow {
    display: inline-block;
    margin-bottom: 6px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.65rem;
    font-weight: 600;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #64748b;
  }

  .contacts-title {
    margin: 0 0 8px;
    font-family: var(--heading, 'Cormorant Garamond', Georgia, serif);
    font-size: clamp(2rem, 3.6vw, 3rem);
    font-weight: 600;
    line-height: 1.1;
    color: #0a0a0a;
  }

  .contacts-subtitle {
    margin: 0;
    max-width: 540px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.9375rem;
    line-height: 1.6;
    color: #475569;
  }
`

function Contacts() {
  return (
    <main className="contacts-page">
      <style>{CONTACTS_PAGE_STYLES}</style>

      <motion.header
        className="contacts-header"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="contacts-header-inner">
          <span className="contacts-eyebrow">Arockiam Developers</span>
          <h1 className="contacts-title">Contact Us</h1>
          <p className="contacts-subtitle">
            Connect directly with our team by phone, email, or message.
          </p>
        </div>
      </motion.header>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        <Contact />
      </motion.div>
    </main>
  )
}

export default Contacts
