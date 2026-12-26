import { motion } from 'framer-motion'

const ABOUT_EASE = [0.22, 1, 0.36, 1]
const ABOUT_VIEWPORT = { once: true, amount: 0.14 }

const ABOUT_STYLES = `
  .about-wrapper {
    width: 100%;
    text-align: left;
  }

  .about-container {
    width: 100%;
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 20px;
  }

  @media (min-width: 768px) {
    .about-container {
      padding: 0 32px;
    }
  }

  @media (min-width: 1024px) {
    .about-container {
      padding: 0 48px;
    }
  }

  .about-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.65rem;
    font-weight: 600;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #64748b;
  }

  .about-eyebrow-rule {
    width: 22px;
    height: 1px;
    background: #b08d57;
    flex-shrink: 0;
  }

  .about-heading {
    margin: 0;
    font-family: var(--heading, 'Cormorant Garamond', Georgia, serif);
    font-size: clamp(1.9rem, 3.2vw, 2.75rem);
    font-weight: 600;
    line-height: 1.12;
    color: #0a0a0a;
  }

  /* 1. Story & Media Split */
  .about-story-band {
    padding: 48px 0 64px;
  }

  @media (min-width: 1024px) {
    .about-story-band {
      padding: 72px 0 88px;
    }
  }

  .about-story-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 36px;
    align-items: start;
  }

  @media (min-width: 1024px) {
    .about-story-grid {
      grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
      gap: 64px;
    }
  }

  .about-story-col {
    display: flex;
    flex-direction: column;
    gap: 20px;
    min-width: 0;
  }

  .about-lead {
    margin: 4px 0 0;
    padding-left: 18px;
    border-left: 2px solid #b08d57;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 1.05rem;
    font-weight: 500;
    line-height: 1.72;
    color: #0f172a;
  }

  .about-paragraph {
    margin: 0;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.9375rem;
    line-height: 1.8;
    color: #475569;
  }

  .about-commitment {
    margin: 8px 0 0;
    padding-top: 20px;
    border-top: 1px solid rgba(15, 23, 42, 0.1);
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.76rem;
    font-weight: 600;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: #0a0a0a;
  }

  .about-diamond {
    width: 7px;
    height: 7px;
    background: #b08d57;
    transform: rotate(45deg);
    flex-shrink: 0;
  }

  /* Media + Compact Architectural Strip */
  .about-media-col {
    display: flex;
    flex-direction: column;
    gap: 20px;
    min-width: 0;
  }

  @media (min-width: 1024px) {
    .about-media-col {
      position: sticky;
      top: 104px;
    }
  }

  .about-video-frame {
    width: 100%;
    border-radius: 16px;
    overflow: hidden;
    background: #0b0d11;
    box-shadow: 0 24px 48px -22px rgba(15, 23, 42, 0.24);
  }

  .about-video {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    object-position: center top;
    display: block;
  }

  .about-meta-strip {
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
    padding: 20px 22px;
    border-radius: 14px;
    background: #f8fafc;
    border: 1px solid rgba(15, 23, 42, 0.08);
  }

  @media (min-width: 640px) {
    .about-meta-strip {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 18px 24px;
    }
  }

  .about-meta-item {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  .about-meta-item--full {
    grid-column: 1 / -1;
    padding-top: 14px;
    border-top: 1px solid rgba(15, 23, 42, 0.08);
  }

  .about-meta-label {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.625rem;
    font-weight: 600;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #8c6d3f;
  }

  .about-meta-value {
    margin: 0;
    font-family: var(--heading, 'Cormorant Garamond', Georgia, serif);
    font-size: 1.35rem;
    font-weight: 600;
    line-height: 1.2;
    color: #0a0a0a;
  }

  .about-meta-desc {
    margin: 0;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.85rem;
    line-height: 1.6;
    color: #475569;
  }

  /* 2. Full-Width Obsidian Band: Vision & Mission */
  .about-vm-band {
    background: #0b0d11;
    color: #ffffff;
    padding: 64px 0;
  }

  @media (min-width: 1024px) {
    .about-vm-band {
      padding: 88px 0;
    }
  }

  .about-vm-band .about-eyebrow {
    color: rgba(255, 255, 255, 0.64);
  }

  .about-vm-band .about-heading {
    color: #ffffff;
    margin-top: 8px;
  }

  .about-vm-grid {
    margin-top: 36px;
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  .about-vm-col {
    display: grid;
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 32px 0;
    border-top: 1px solid rgba(255, 255, 255, 0.12);
    align-items: start;
  }

  .about-vm-col:last-child {
    padding-bottom: 0;
  }

  @media (min-width: 900px) {
    .about-vm-col {
      grid-template-columns: minmax(0, 0.36fr) minmax(0, 0.64fr);
      gap: 56px;
      padding: 40px 0;
    }

    .about-vm-col:last-child {
      padding-bottom: 4px;
    }
  }

  .about-vm-left {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .about-vm-right {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .about-vm-head {
    display: flex;
    align-items: baseline;
    gap: 14px;
  }

  .about-vm-num {
    font-family: var(--heading, 'Cormorant Garamond', Georgia, serif);
    font-size: 2rem;
    font-weight: 600;
    line-height: 1;
    color: #b08d57;
  }

  .about-vm-title {
    margin: 0;
    font-family: var(--heading, 'Cormorant Garamond', Georgia, serif);
    font-size: clamp(1.6rem, 2.5vw, 2.1rem);
    font-weight: 600;
    line-height: 1.15;
    color: #ffffff;
  }

  .about-vm-text {
    margin: 0;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.96rem;
    font-weight: 500;
    line-height: 1.75;
    color: #f1f5f9;
  }

  .about-vm-secondary {
    margin: 0;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.92rem;
    line-height: 1.75;
    color: #cbd5e1;
  }

  .about-vm-list-heading {
    margin: 0 0 4px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #b08d57;
  }

  .about-vm-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: 1fr;
    gap: 18px 28px;
  }

  @media (min-width: 640px) {
    .about-vm-list {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  .about-vm-list-item {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding-left: 14px;
    border-left: 2px solid rgba(176, 141, 87, 0.5);
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.87rem;
    line-height: 1.6;
    color: #cbd5e1;
  }

  .about-vm-item-label {
    color: #ffffff;
    font-size: 0.9rem;
    font-weight: 600;
  }

  /* 3. Core Values: Hairline Architectural Grid */
  .about-values-band {
    padding: 64px 0;
    background: #ffffff;
    border-bottom: 1px solid rgba(15, 23, 42, 0.08);
  }

  @media (min-width: 1024px) {
    .about-values-band {
      padding: 88px 0;
    }
  }

  .about-values-head {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 36px;
  }

  .about-values-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 24px;
  }

  @media (min-width: 640px) {
    .about-values-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 28px 32px;
    }
  }

  @media (min-width: 1024px) {
    .about-values-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 36px 40px;
    }
  }

  .about-value-item {
    padding-top: 18px;
    border-top: 1px solid rgba(15, 23, 42, 0.14);
    display: flex;
    flex-direction: column;
    gap: 8px;
    transition: border-color 0.25s ease;
  }

  .about-value-item:hover {
    border-top-color: #b08d57;
  }

  .about-value-head {
    display: flex;
    align-items: baseline;
    gap: 10px;
  }

  .about-value-num {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.6875rem;
    font-weight: 600;
    letter-spacing: 0.18em;
    color: #8c6d3f;
  }

  .about-value-title {
    margin: 0;
    font-family: var(--heading, 'Cormorant Garamond', Georgia, serif);
    font-size: 1.45rem;
    font-weight: 600;
    line-height: 1.2;
    color: #0a0a0a;
  }

  .about-value-desc {
    margin: 2px 0 0;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.92rem;
    line-height: 1.65;
    color: #475569;
  }

  /* 4. Our Presence: Editorial Directory */
  .about-presence-band {
    padding: 64px 0 80px;
    background: #f8fafc;
    scroll-margin-top: 84px;
  }

  @media (min-width: 1024px) {
    .about-presence-band {
      padding: 88px 0 104px;
    }
  }

  .about-presence-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 32px;
    align-items: start;
  }

  @media (min-width: 1024px) {
    .about-presence-grid {
      grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
      gap: 64px;
    }
  }

  .about-presence-copy {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .about-presence-text {
    margin: 0;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.95rem;
    line-height: 1.75;
    color: #475569;
  }

  .about-states-list {
    list-style: none;
    margin: 0;
    padding: 0;
    border-top: 1px solid rgba(15, 23, 42, 0.1);
  }

  .about-state-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 18px 4px;
    border-bottom: 1px solid rgba(15, 23, 42, 0.1);
    transition: padding-left 0.22s ease, border-color 0.22s ease;
  }

  .about-state-row:hover {
    padding-left: 10px;
    border-bottom-color: #0a0a0a;
  }

  .about-state-left {
    display: flex;
    align-items: baseline;
    gap: 18px;
  }

  .about-state-num {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    color: #8c6d3f;
  }

  .about-state-name {
    font-family: var(--heading, 'Cormorant Garamond', Georgia, serif);
    font-size: 1.5rem;
    font-weight: 600;
    color: #0a0a0a;
  }

  .about-state-region {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.6875rem;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #64748b;
  }

  @media (prefers-reduced-motion: reduce) {
    .about-value-item,
    .about-state-row {
      transition: none;
    }
  }
`

function About({
  eyebrow = 'About Us',
  heading = 'About Arockiam Developers',
  lead = '',
  paragraphs = [],
  tagline = '',
  videoSrc = '',
  profileItems = [],
  visionMission = [],
  pillarsTitle = 'Our Core Values',
  pillars = [],
  presence = null,
}) {
  return (
    <div className="about-wrapper">
      <style>{ABOUT_STYLES}</style>

      {/* 1. About Us Editorial Split */}
      <motion.section
        className="about-story-band"
        aria-label="About Arockiam Developers"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={ABOUT_VIEWPORT}
        transition={{ duration: 0.5, ease: ABOUT_EASE }}
      >
        <div className="about-container">
          <div className="about-story-grid">
            <div className="about-story-col">
              {eyebrow && (
                <span className="about-eyebrow">
                  <span className="about-eyebrow-rule" aria-hidden="true" />
                  {eyebrow}
                </span>
              )}
              {heading && <h2 className="about-heading">{heading}</h2>}
              {lead && <p className="about-lead">{lead}</p>}
              {paragraphs.map((text, index) => (
                <p key={index} className="about-paragraph">
                  {text}
                </p>
              ))}
              {tagline && (
                <p className="about-commitment">
                  <span className="about-diamond" aria-hidden="true" />
                  <span>{tagline}</span>
                </p>
              )}
            </div>

            {(videoSrc || profileItems.length > 0) && (
              <aside className="about-media-col" aria-label="Company overview">
                {videoSrc && (
                  <div className="about-video-frame">
                    <video
                      src={videoSrc}
                      className="about-video"
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                  </div>
                )}

                {profileItems.length > 0 && (
                  <div className="about-meta-strip">
                    {profileItems.map((item) => (
                      <div
                        key={item.label}
                        className={`about-meta-item${item.fullWidth ? ' about-meta-item--full' : ''}`}
                      >
                        <span className="about-meta-label">{item.label}</span>
                        {item.value && <h3 className="about-meta-value">{item.value}</h3>}
                        {item.description && (
                          <p className="about-meta-desc">{item.description}</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </aside>
            )}
          </div>
        </div>
      </motion.section>

      {/* 2. Obsidian Architectural Band: Vision & Mission */}
      {visionMission.length > 0 && (
        <motion.section
          className="about-vm-band"
          aria-label="Vision and Mission"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={ABOUT_VIEWPORT}
          transition={{ duration: 0.5, ease: ABOUT_EASE }}
        >
          <div className="about-container">
            <span className="about-eyebrow">
              <span className="about-eyebrow-rule" aria-hidden="true" />
              Purpose &amp; Direction
            </span>
            <h2 className="about-heading">Our Vision &amp; Mission</h2>

            <div className="about-vm-grid">
              {visionMission.map((item, index) => (
                <article key={item.title} className="about-vm-col">
                  <div className="about-vm-left">
                    <div className="about-vm-head">
                      <span className="about-vm-num">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="about-vm-title">{item.title}</h3>
                    </div>
                    {item.points?.length > 0 && (
                      <p className="about-vm-text">{item.description}</p>
                    )}
                  </div>

                  <div className="about-vm-right">
                    {!item.points?.length && (
                      <p className="about-vm-text">{item.description}</p>
                    )}
                    {item.secondary && (
                      <p className="about-vm-secondary">{item.secondary}</p>
                    )}
                    {item.listHeading && (
                      <p className="about-vm-list-heading">{item.listHeading}</p>
                    )}
                    {item.points?.length > 0 && (
                      <ul className="about-vm-list">
                        {item.points.map((pt) => (
                          <li key={pt.label} className="about-vm-list-item">
                            <strong className="about-vm-item-label">
                              {pt.label}
                            </strong>
                            <span>{pt.text}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* 3. Core Values Hairline Grid */}
      {pillars.length > 0 && (
        <motion.section
          className="about-values-band"
          aria-label="Core Values"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={ABOUT_VIEWPORT}
          transition={{ duration: 0.5, ease: ABOUT_EASE }}
        >
          <div className="about-container">
            <div className="about-values-head">
              <span className="about-eyebrow">
                <span className="about-eyebrow-rule" aria-hidden="true" />
                Principles
              </span>
              <h2 className="about-heading">{pillarsTitle}</h2>
            </div>

            <div className="about-values-grid">
              {pillars.map((pillar, index) => (
                <article key={pillar.title} className="about-value-item">
                  <div className="about-value-head">
                    <span className="about-value-num">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="about-value-title">{pillar.title}</h3>
                  </div>
                  {pillar.description && (
                    <p className="about-value-desc">{pillar.description}</p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* 4. South India Presence Directory */}
      {presence && (
        <motion.section
          id="our-presence"
          className="about-presence-band"
          aria-label="Our Presence"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={ABOUT_VIEWPORT}
          transition={{ duration: 0.5, ease: ABOUT_EASE }}
        >
          <div className="about-container">
            <div className="about-presence-grid">
              <div className="about-presence-copy">
                <span className="about-eyebrow">
                  <span className="about-eyebrow-rule" aria-hidden="true" />
                  South India
                </span>
                <h2 className="about-heading">{presence.title}</h2>
                {presence.intro && (
                  <p className="about-presence-text">{presence.intro}</p>
                )}
                {presence.outro && (
                  <p className="about-presence-text">{presence.outro}</p>
                )}
              </div>

              {presence.states?.length > 0 && (
                <ol className="about-states-list">
                  {presence.states.map((state, index) => (
                    <li key={state} className="about-state-row">
                      <div className="about-state-left">
                        <span className="about-state-num">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="about-state-name">{state}</span>
                      </div>
                      <span className="about-state-region">
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#b08d57"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                        South India
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        </motion.section>
      )}
    </div>
  )
}

export default About
// end