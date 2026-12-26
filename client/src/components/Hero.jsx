import { useEffect, useState } from 'react'

const HERO_ITEMS = [
  {
    index: '01',
    category: 'Skyline Residence',
    title: 'Elevated Living Above the City',
    location: 'Manhattan, New York',
    image: 'https://i.pinimg.com/736x/c2/0e/c5/c20ec5f6f761cf8aa9dbbe9a05b9081a.jpg',
    position: '72% 35%',
  },
  {
    index: '02',
    category: 'Private Study',
    title: 'Tailored Spaces for Quiet Focus',
    location: 'Mayfair, London',
    image: 'https://i.pinimg.com/736x/ba/07/4b/ba074bf20e916723432ce1bb3df949ec.jpg',
    position: '60% 8%',
  },
  {
    index: '03',
    category: 'Harborfront Landmark',
    title: 'Timeless Architecture Meets the Horizon',
    location: 'Tokyo Bay, Japan',
    image: 'https://i.pinimg.com/736x/fd/70/37/fd7037f0a4ad678624595ae0593934ef.jpg',
    position: '52% 8%',
  },
  {
    index: '04',
    category: 'Bespoke Interiors',
    title: 'Crafted in Natural Stone & Warm Timber',
    location: 'Zurich, Switzerland',
    image: 'https://i.pinimg.com/736x/5c/d8/28/5cd828273b11cb116ecdabf6f613f08f.jpg',
    position: '45% 8%',
  },
  {
    index: '05',
    category: 'Panoramic Villa',
    title: 'Where Morning Light Greets the Peaks',
    location: 'Lake Como, Italy',
    image: 'https://i.pinimg.com/736x/17/74/41/1774416b0b0545ff82dd609027aaf40d.jpg',
    position: '45% 25%',
  },
]

const DEFAULT_ACTIVE_INDEX = Math.floor(HERO_ITEMS.length / 2)
const CENTER_AUTOPLAY_MS = 6500
const DEFAULT_AUTOPLAY_MS = 4000

const HERO_STYLES = `
  .hero-section {
    width: 100%;
    overflow: hidden;
    background: #0b0d11;
  }

  .container-fluid {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: clamp(500px, 100svh, 720px);
    background: #0b0d11;
  }

  @media (min-width: 1024px) {
    .container-fluid {
      flex-direction: row;
    }
  }

  .hero-item {
    position: relative;
    flex: 1 1 12%;
    background-size: cover;
    background-repeat: no-repeat;
    overflow: hidden;
    cursor: pointer;
    filter: saturate(82%) brightness(0.74);
    transition: flex-basis 0.8s cubic-bezier(0.22, 1, 0.36, 1),
      flex-grow 0.8s cubic-bezier(0.22, 1, 0.36, 1),
      filter 0.65s cubic-bezier(0.22, 1, 0.36, 1);
    outline: none;
  }

  .hero-item::before {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(
      circle at center,
      rgba(10, 12, 16, 0.56) 0%,
      rgba(10, 12, 16, 0.34) 55%,
      rgba(10, 12, 16, 0.5) 100%
    );
    transition: opacity 0.6s ease;
  }

  .hero-item:not(:last-child) {
    border-bottom: 1px solid rgba(255, 255, 255, 0.14);
  }

  @media (min-width: 1024px) {
    .hero-item:not(:last-child) {
      border-right: 1px solid rgba(255, 255, 255, 0.14);
      border-bottom: none;
    }
  }

  .hero-item[data-active='true'] {
    flex: 3.5 1 44%;
    filter: saturate(108%) brightness(1);
  }

  @media (min-width: 1024px) {
    .hero-item[data-active='true'] {
      flex: 4.5 1 54%;
    }
  }

  .hero-index-badge {
    position: absolute;
    z-index: 1;
    top: 90px;
    left: 24px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.6875rem;
    font-weight: 500;
    letter-spacing: 0.22em;
    color: rgba(255, 255, 255, 0.62);
    transition: color 0.4s ease, opacity 0.4s ease;
    pointer-events: none;
  }

  @media (min-width: 768px) {
    .hero-index-badge {
      top: 94px;
      left: 32px;
    }
  }

  .hero-item[data-active='true'] .hero-index-badge {
    color: rgba(255, 255, 255, 0.92);
  }

  .hero-content {
    position: absolute;
    z-index: 1;
    top: 50%;
    left: 50%;
    width: calc(100% - 48px);
    max-width: 520px;
    padding: 0 12px;
    text-align: center;
    color: #ffffff;
    opacity: 0;
    transform: translate3d(-50%, calc(-50% + 16px), 0);
    transition: opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1),
      transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
    pointer-events: none;
  }

  .hero-item[data-active='true'] .hero-content {
    opacity: 1;
    transform: translate3d(-50%, -50%, 0);
    transition-delay: 0.12s;
  }

  .hero-category {
    display: inline-block;
    margin-bottom: 10px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.6875rem;
    font-weight: 500;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.78);
  }

  .hero-title {
    margin: 0 0 14px;
    font-family: var(--heading, 'Cormorant Garamond', Georgia, serif);
    font-size: clamp(1.65rem, 2.6vw, 2.5rem);
    font-weight: 500;
    line-height: 1.15;
    letter-spacing: 0.01em;
    color: #ffffff;
    text-wrap: balance;
    text-shadow: 0 2px 20px rgba(0, 0, 0, 0.35);
  }

  .hero-location {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.75rem;
    font-weight: 400;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: rgba(248, 250, 252, 0.82);
  }

  .hero-location::before,
  .hero-location::after {
    content: "";
    display: inline-block;
    width: 20px;
    height: 1px;
    background: rgba(255, 255, 255, 0.55);
  }

  @media (prefers-reduced-motion: reduce) {
    .hero-item,
    .hero-item::before,
    .hero-index-badge,
    .hero-content {
      transition: none;
    }
  }
`

function Hero() {
  const [activeIndex, setActiveIndex] = useState(DEFAULT_ACTIVE_INDEX)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    const delay =
      activeIndex === DEFAULT_ACTIVE_INDEX
        ? CENTER_AUTOPLAY_MS
        : DEFAULT_AUTOPLAY_MS

    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_ITEMS.length)
    }, delay)

    return () => window.clearTimeout(timer)
  }, [activeIndex, isPaused])

  return (
    <section id="home" className="hero-section" aria-label="Featured estates">
      <style>{HERO_STYLES}</style>
      <div
        className="container-fluid"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => {
          setIsPaused(false)
          setActiveIndex(DEFAULT_ACTIVE_INDEX)
        }}
      >
        {HERO_ITEMS.map((item, index) => (
          <div
            key={item.index}
            className="hero-item"
            data-active={activeIndex === index}
            tabIndex={0}
            onMouseEnter={() => setActiveIndex(index)}
            onFocus={() => {
              setIsPaused(true)
              setActiveIndex(index)
            }}
            onBlur={() => setIsPaused(false)}
            style={{
              backgroundImage: `url("${item.image}")`,
              backgroundPosition: item.position,
            }}
          >
            <span className="hero-index-badge">{item.index}</span>
            <div className="hero-content">
              <span className="hero-category">{item.category}</span>
              <h2 className="hero-title">{item.title}</h2>
              <span className="hero-location">{item.location}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Hero
