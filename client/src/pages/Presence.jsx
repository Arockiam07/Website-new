import { motion } from 'framer-motion'
import clientImg1 from '../assets/Client/IMG1.PNG'
import clientImg2 from '../assets/Client/IMG2.JPG'
import clientImg3 from '../assets/Client/IMG3.PNG'
import clientImg4 from '../assets/Client/IMG4.WEBP'
import PresenceMap from '../components/Presence'

const PRESENCE_PAGE_STYLES = `
  .presence-page {
    flex: 1 1 auto;
    width: 100%;
    background: #ffffff;
    padding-top: 76px;
    text-align: left;
    overflow-x: clip;
  }

  .presence-page-header {
    border-bottom: 1px solid rgba(15, 23, 42, 0.08);
    background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
  }

  .presence-page-header-inner {
    width: 100%;
    max-width: 1040px;
    margin: 0 auto;
    padding: 28px 20px 24px;
  }

  @media (min-width: 768px) {
    .presence-page-header-inner {
      padding: 36px 32px 28px;
    }
  }

  @media (min-width: 1024px) {
    .presence-page-header-inner {
      padding: 40px 48px 32px;
    }
  }

  .presence-page-eyebrow {
    display: inline-block;
    margin-bottom: 6px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.65rem;
    font-weight: 600;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #64748b;
  }

  .presence-page-title {
    margin: 0;
    font-family: var(--heading, 'Cormorant Garamond', Georgia, serif);
    font-size: clamp(1.85rem, 3.2vw, 2.65rem);
    font-weight: 600;
    line-height: 1.08;
    letter-spacing: -0.01em;
    color: #0a0a0a;
  }

  .presence-page-subtitle {
    margin: 10px 0 0;
    max-width: 580px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.92rem;
    line-height: 1.6;
    color: #475569;
  }

  .presence-directory-rule {
    width: 22px;
    height: 1px;
    background: #b08d57;
    flex-shrink: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    .presence-client-logo {
      transition: none;
    }

    .presence-marquee-track {
      animation: none;
    }
  }

  /* Clients Logo Marquee Section */
  .presence-clients-band {
    padding: 56px 0 72px;
    background: #f8fafc;
    border-top: 1px solid rgba(15, 23, 42, 0.08);
    overflow: hidden;
  }

  @media (min-width: 1024px) {
    .presence-clients-band {
      padding: 68px 0 84px;
    }
  }

  .presence-clients-eyebrow {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-bottom: 32px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #8c6d3f;
    text-align: center;
  }

  .presence-marquee-viewport {
    position: relative;
    width: 100%;
    max-width: 1360px;
    margin: 0 auto;
    overflow: hidden;
    -webkit-mask-image: linear-gradient(
      to right,
      transparent 0%,
      #000000 10%,
      #000000 90%,
      transparent 100%
    );
    mask-image: linear-gradient(
      to right,
      transparent 0%,
      #000000 10%,
      #000000 90%,
      transparent 100%
    );
  }

  .presence-marquee-track {
    display: flex;
    align-items: center;
    width: max-content;
    gap: 64px;
    padding: 10px 0;
    animation: presence-marquee-scroll 34s linear infinite;
    will-change: transform;
  }

  @media (min-width: 768px) {
    .presence-marquee-track {
      gap: 84px;
    }
  }

  .presence-marquee-viewport:hover .presence-marquee-track {
    animation-play-state: paused;
  }

  @keyframes presence-marquee-scroll {
    0% {
      transform: translate3d(0, 0, 0);
    }
    100% {
      transform: translate3d(-50%, 0, 0);
    }
  }

  .presence-client-logo {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    opacity: 0.88;
    transition: opacity 0.25s ease, transform 0.25s ease;
    user-select: none;
  }

  .presence-client-logo:hover {
    opacity: 1;
    transform: scale(1.04);
  }

  .presence-client-img {
    height: 60px;
    width: auto;
    max-width: 200px;
    object-fit: contain;
    display: block;
  }

  @media (min-width: 768px) {
    .presence-client-img {
      height: 76px;
      max-width: 240px;
    }
  }
`

const CLIENT_LOGOS = [
  { src: clientImg1, alt: 'Client partner 1' },
  { src: clientImg2, alt: 'Client partner 2' },
  { src: clientImg3, alt: 'Client partner 3' },
  { src: clientImg4, alt: 'Client partner 4' },
]

const MARQUEE_HALF_TRACK = [...CLIENT_LOGOS, ...CLIENT_LOGOS]

function Presence() {
  return (
    <main className="presence-page">
      <style>{PRESENCE_PAGE_STYLES}</style>

      <motion.header
        className="presence-page-header"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="presence-page-header-inner">
          <span className="presence-page-eyebrow">Our Presence</span>
          <h1 className="presence-page-title">
            Serving Across South India.
          </h1>
          <p className="presence-page-subtitle">
            Explore our regional footprint across six South Indian states and union territories—select any region on the map to discover its iconic landmarks.
          </p>
        </div>
      </motion.header>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        <PresenceMap />
      </motion.div>

      <section
        className="presence-clients-band"
        aria-label="Our Clients"
      >
        <div className="presence-clients-eyebrow">
          <span className="presence-directory-rule" aria-hidden="true" />
          <span>Our Clients</span>
          <span className="presence-directory-rule" aria-hidden="true" />
        </div>

        <div className="presence-marquee-viewport">
          <div className="presence-marquee-track">
            {[...MARQUEE_HALF_TRACK, ...MARQUEE_HALF_TRACK].map((client, index) => (
              <div
                key={`${client.alt}-${index}`}
                className="presence-client-logo"
                aria-hidden={index >= MARQUEE_HALF_TRACK.length}
              >
                <img
                  src={client.src}
                  alt={index >= MARQUEE_HALF_TRACK.length ? '' : client.alt}
                  className="presence-client-img"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default Presence
