import { useEffect, useState } from 'react'
import logo from '../assets/logo.png'
import logoWhite from '../assets/logoWhite .png'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about-us' },
  { label: 'Services', href: '#services' },
  // { label: 'Properties', href: '#properties' },
  { label: 'Presence', href: '#our-presence' },
  { label: 'Partner Us', href: '#partner' },
  { label: 'Contact Us', href: '#contact' },
]

const NAVBAR_STYLES = `
  .aurelia-nav-header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 50;
    width: 100%;
    text-align: left;
    background: linear-gradient(
      180deg,
      rgba(10, 12, 16, 0.62) 0%,
      rgba(10, 12, 16, 0.24) 70%,
      rgba(10, 12, 16, 0) 100%
    );
    border-bottom: none;
    transition: background 0.35s cubic-bezier(0.22, 1, 0.36, 1),
      border-color 0.35s ease,
      box-shadow 0.35s ease;
  }

  .aurelia-nav-header[data-scrolled='true'],
  .aurelia-nav-header[data-menu-open='true'],
  .aurelia-nav-header[data-solid='true'] {
    background: rgba(255, 255, 255, 0.96);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    border-bottom: 1px solid rgba(15, 23, 42, 0.08);
    box-shadow: 0 4px 24px rgba(15, 23, 42, 0.06);
  }

  .aurelia-nav-container {
    width: 100%;
    max-width: 1440px;
    margin: 0 auto;
    padding: 0 20px;
    height: 76px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    box-sizing: border-box;
  }

  @media (min-width: 768px) {
    .aurelia-nav-container {
      padding: 0 32px;
    }
  }

  @media (min-width: 1024px) {
    .aurelia-nav-container {
      padding: 0 48px;
    }
  }

  .aurelia-brand {
    display: inline-flex;
    align-items: center;
    text-decoration: none;
    padding: 2px 0;
    background: transparent;
    border-radius: 6px;
    outline: none;
  }

  .aurelia-brand-logo {
    height: 42px;
    width: auto;
    max-width: 190px;
    object-fit: contain;
    display: block;
    transition: opacity 0.25s ease;
  }

  @media (min-width: 768px) {
    .aurelia-brand-logo {
      height: 48px;
      max-width: 220px;
    }
  }

  .aurelia-brand:focus-visible {
    box-shadow: 0 0 0 2px currentColor;
  }

  .aurelia-desktop-nav {
    display: none;
    align-items: center;
  }

  @media (min-width: 768px) {
    .aurelia-desktop-nav {
      display: flex;
    }
  }

  .aurelia-nav-list {
    display: flex;
    align-items: center;
    list-style: none;
    margin: 0;
    padding: 0;
    gap: 4px;
  }

  @media (min-width: 1024px) {
    .aurelia-nav-list {
      gap: 12px;
    }
  }

  .aurelia-nav-link {
    position: relative;
    display: inline-flex;
    align-items: center;
    white-space: nowrap;
    padding: 8px 10px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.78);
    text-decoration: none;
    border-radius: 6px;
    transition: color 0.25s ease;
    outline: none;
  }

  @media (min-width: 1024px) {
    .aurelia-nav-link {
      padding: 8px 12px;
    }
  }

  .aurelia-nav-list li:last-child .aurelia-nav-link {
    padding-right: 0;
  }

  .aurelia-nav-link::after {
    content: '';
    position: absolute;
    left: 10px;
    right: 10px;
    bottom: 2px;
    height: 1.5px;
    background: #ffffff;
    transform: scaleX(0);
    transform-origin: center;
    transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1),
      background-color 0.3s ease;
  }

  @media (min-width: 1024px) {
    .aurelia-nav-link::after {
      left: 12px;
      right: 12px;
    }
  }

  .aurelia-nav-list li:last-child .aurelia-nav-link::after {
    right: 0;
  }

  .aurelia-nav-link:hover,
  .aurelia-nav-link[data-active='true'] {
    color: #ffffff;
  }

  .aurelia-nav-link:hover::after,
  .aurelia-nav-link[data-active='true']::after {
    transform: scaleX(1);
  }

  .aurelia-nav-link[data-active='true'] {
    font-weight: 600;
  }

  .aurelia-nav-header[data-scrolled='true'] .aurelia-nav-link,
  .aurelia-nav-header[data-menu-open='true'] .aurelia-nav-link,
  .aurelia-nav-header[data-solid='true'] .aurelia-nav-link {
    color: #475569;
  }

  .aurelia-nav-header[data-scrolled='true'] .aurelia-nav-link:hover,
  .aurelia-nav-header[data-scrolled='true'] .aurelia-nav-link[data-active='true'],
  .aurelia-nav-header[data-menu-open='true'] .aurelia-nav-link:hover,
  .aurelia-nav-header[data-menu-open='true'] .aurelia-nav-link[data-active='true'],
  .aurelia-nav-header[data-solid='true'] .aurelia-nav-link:hover,
  .aurelia-nav-header[data-solid='true'] .aurelia-nav-link[data-active='true'] {
    color: #0a0a0a;
  }

  .aurelia-nav-header[data-scrolled='true'] .aurelia-nav-link::after,
  .aurelia-nav-header[data-menu-open='true'] .aurelia-nav-link::after,
  .aurelia-nav-header[data-solid='true'] .aurelia-nav-link::after {
    background: #0a0a0a;
  }

  .aurelia-nav-link:focus-visible {
    box-shadow: 0 0 0 2px currentColor;
  }

  .aurelia-menu-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    padding: 0;
    border: none;
    border-radius: 8px;
    background: transparent;
    color: #ffffff;
    cursor: pointer;
    transition: background-color 0.2s ease, color 0.25s ease;
    outline: none;
  }

  .aurelia-menu-button:hover {
    background: rgba(255, 255, 255, 0.12);
  }

  .aurelia-nav-header[data-scrolled='true'] .aurelia-menu-button,
  .aurelia-nav-header[data-menu-open='true'] .aurelia-menu-button,
  .aurelia-nav-header[data-solid='true'] .aurelia-menu-button {
    color: #0a0a0a;
  }

  .aurelia-nav-header[data-scrolled='true'] .aurelia-menu-button:hover,
  .aurelia-nav-header[data-menu-open='true'] .aurelia-menu-button:hover,
  .aurelia-nav-header[data-solid='true'] .aurelia-menu-button:hover {
    background: rgba(15, 23, 42, 0.05);
  }

  .aurelia-menu-button:focus-visible {
    box-shadow: 0 0 0 2px currentColor;
  }

  @media (min-width: 768px) {
    .aurelia-menu-button {
      display: none;
    }
  }

  .aurelia-hamburger {
    position: relative;
    width: 20px;
    height: 14px;
  }

  .aurelia-hamburger-line {
    position: absolute;
    left: 0;
    width: 100%;
    height: 1.75px;
    border-radius: 9999px;
    background-color: currentColor;
    transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
      opacity 0.2s ease,
      top 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .aurelia-hamburger-line:nth-child(1) {
    top: 0;
  }

  .aurelia-hamburger-line:nth-child(2) {
    top: 6px;
  }

  .aurelia-hamburger-line:nth-child(3) {
    top: 12px;
  }

  .aurelia-menu-button[aria-expanded='true'] .aurelia-hamburger-line:nth-child(1) {
    top: 6px;
    transform: rotate(45deg);
  }

  .aurelia-menu-button[aria-expanded='true'] .aurelia-hamburger-line:nth-child(2) {
    opacity: 0;
    transform: scaleX(0.4);
  }

  .aurelia-menu-button[aria-expanded='true'] .aurelia-hamburger-line:nth-child(3) {
    top: 6px;
    transform: rotate(-45deg);
  }

  .aurelia-mobile-drawer {
    display: grid;
    grid-template-rows: 0fr;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition: grid-template-rows 0.28s cubic-bezier(0.22, 1, 0.36, 1),
      opacity 0.22s ease,
      visibility 0.28s ease;
    border-top: none;
  }

  .aurelia-mobile-drawer[data-open='true'] {
    grid-template-rows: 1fr;
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    border-top: 1px solid rgba(15, 23, 42, 0.08);
  }

  @media (min-width: 768px) {
    .aurelia-mobile-drawer {
      display: none;
    }
  }

  .aurelia-mobile-drawer-inner {
    overflow: hidden;
  }

  .aurelia-mobile-list {
    list-style: none;
    margin: 0;
    padding: 12px 20px 20px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .aurelia-mobile-link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 44px;
    padding: 10px 14px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.8125rem;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #475569;
    text-decoration: none;
    border-radius: 10px;
    transition: background-color 0.2s ease, color 0.2s ease;
    outline: none;
  }

  .aurelia-mobile-link:hover,
  .aurelia-mobile-link[data-active='true'] {
    color: #0a0a0a;
    background: rgba(15, 23, 42, 0.05);
  }

  .aurelia-mobile-link[data-active='true'] {
    font-weight: 600;
  }

  .aurelia-mobile-link:focus-visible {
    box-shadow: 0 0 0 2px #0a0a0a;
  }

  .aurelia-mobile-dot {
    width: 6px;
    height: 6px;
    border-radius: 9999px;
    background: currentColor;
    opacity: 0.7;
  }

  @media (prefers-reduced-motion: reduce) {
    .aurelia-nav-header,
    .aurelia-brand-title,
    .aurelia-brand-subtitle,
    .aurelia-nav-link,
    .aurelia-nav-link::after,
    .aurelia-menu-button,
    .aurelia-hamburger-line,
    .aurelia-mobile-drawer,
    .aurelia-mobile-link {
      transition: none;
    }
  }
`

function Navbar({ currentPath = '/', onNavigate }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('#home')
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24)
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    const mediaQuery = window.matchMedia('(min-width: 768px)')
    const handleViewportChange = (event) => {
      if (event.matches) {
        setIsMenuOpen(false)
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('keydown', handleKeyDown)
    mediaQuery.addEventListener('change', handleViewportChange)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('keydown', handleKeyDown)
      mediaQuery.removeEventListener('change', handleViewportChange)
    }
  }, [])

  const handleLinkClick = (event, href) => {
    setIsMenuOpen(false)

    if (href === '#properties') {
      event.preventDefault()
      setActiveLink('#properties')
      if (onNavigate) onNavigate('/properties')
      return
    }

    if (href === '#home') {
      event.preventDefault()
      setActiveLink('#home')
      if (onNavigate) onNavigate('/')
      return
    }

    if (href === '#about-us') {
      event.preventDefault()
      setActiveLink('#about-us')
      if (onNavigate) onNavigate('/about')
      return
    }

    if (href === '#services') {
      event.preventDefault()
      setActiveLink('#services')
      if (onNavigate) onNavigate('/services')
      return
    }

    if (href === '#our-presence') {
      event.preventDefault()
      setActiveLink('#our-presence')
      if (onNavigate) onNavigate('/presence')
      return
    }

    if (href === '#partner') {
      event.preventDefault()
      setActiveLink('#partner')
      if (onNavigate) onNavigate('/partner')
      return
    }

    if (href === '#contact') {
      event.preventDefault()
      setActiveLink('#contact')
      if (onNavigate) onNavigate('/contact')
      return
    }

    setActiveLink(href)
    if (currentPath !== '/' && onNavigate) {
      event.preventDefault()
      onNavigate('/')
    }
  }

  const isSolid = currentPath !== '/'
  const useDarkLogo = isScrolled || isMenuOpen || isSolid
  const resolvedActive = currentPath.startsWith('/properties')
    ? '#properties'
    : currentPath === '/about'
      ? '#about-us'
      : currentPath === '/presence'
        ? '#our-presence'
        : currentPath === '/services'
        ? '#services'
        : currentPath === '/partner'
          ? '#partner'
          : currentPath === '/contact'
            ? '#contact'
            : activeLink

  return (
    <>
      <style>{NAVBAR_STYLES}</style>
      <header
        className="aurelia-nav-header"
        data-scrolled={isScrolled}
        data-menu-open={isMenuOpen}
        data-solid={isSolid}
      >
        <div className="aurelia-nav-container">
          <a
            href="/"
            className="aurelia-brand"
            onClick={(event) => handleLinkClick(event, '#home')}
          >
            <img
              src={useDarkLogo ? logo : logoWhite}
              alt="Arockiam Developers"
              className="aurelia-brand-logo"
            />
          </a>

          <nav className="aurelia-desktop-nav" aria-label="Primary navigation">
            <ul className="aurelia-nav-list">
              {NAV_LINKS.map(({ label, href }) => {
                const isActive = resolvedActive === href
                const linkHref =
                  href === '#properties'
                    ? '/properties'
                    : href === '#about-us'
                      ? '/about'
                      : href === '#our-presence'
                        ? '/presence'
                        : href === '#services'
                        ? '/services'
                        : href === '#partner'
                          ? '/partner'
                          : href === '#contact'
                            ? '/contact'
                          : href === '#home'
                            ? '/'
                            : href
                return (
                  <li key={href}>
                    <a
                      href={linkHref}
                      className="aurelia-nav-link"
                      data-active={isActive}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(event) => handleLinkClick(event, href)}
                    >
                      {label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <button
            type="button"
            className="aurelia-menu-button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <span className="aurelia-hamburger" aria-hidden="true">
              <span className="aurelia-hamburger-line" />
              <span className="aurelia-hamburger-line" />
              <span className="aurelia-hamburger-line" />
            </span>
          </button>
        </div>

        <div
          id="mobile-navigation"
          className="aurelia-mobile-drawer"
          data-open={isMenuOpen}
          aria-hidden={!isMenuOpen}
        >
          <div className="aurelia-mobile-drawer-inner">
            <nav aria-label="Mobile navigation">
              <ul className="aurelia-mobile-list">
                {NAV_LINKS.map(({ label, href }) => {
                  const isActive = resolvedActive === href
                  const linkHref =
                    href === '#properties'
                      ? '/properties'
                      : href === '#about-us' || href === '#our-presence'
                        ? '/about'
                        : href === '#services'
                          ? '/services'
                          : href === '#partner' || href === '#contact'
                            ? '/contact'
                            : href === '#home'
                              ? '/'
                              : href
                  return (
                    <li key={href}>
                      <a
                        href={linkHref}
                        className="aurelia-mobile-link"
                        data-active={isActive}
                        aria-current={isActive ? 'page' : undefined}
                        tabIndex={isMenuOpen ? 0 : -1}
                        onClick={(event) => handleLinkClick(event, href)}
                      >
                        <span>{label}</span>
                        {isActive && <span className="aurelia-mobile-dot" aria-hidden="true" />}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </div>
        </div>
      </header>
    </>
  )
}

export default Navbar
