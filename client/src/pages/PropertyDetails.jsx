import { motion } from 'framer-motion'
import { useState } from 'react'
import { PROPERTIES_DATA } from '../data/properties'

const DETAILS_STYLES = `
  .pd-page {
    flex: 1 1 auto;
    width: 100%;
    overflow-x: clip;
    background: #ffffff;
    padding-top: 76px;
    text-align: left;
  }

  .pd-container {
    width: 100%;
    max-width: 1440px;
    margin: 0 auto;
    padding: 16px 16px 96px;
  }

  @media (min-width: 768px) {
    .pd-container {
      padding: 32px 32px 84px;
    }
  }

  @media (min-width: 1024px) {
    .pd-container {
      padding: 40px 48px 96px;
    }
  }

  .pd-back-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 14px;
    border: 1px solid rgba(15, 23, 42, 0.14);
    border-radius: 10px;
    background: #ffffff;
    color: #0a0a0a;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    cursor: pointer;
    transition: background-color 0.2s ease, border-color 0.2s ease;
    outline: none;
  }

  .pd-back-btn:hover {
    background: #f8fafc;
    border-color: rgba(15, 23, 42, 0.3);
  }

  .pd-back-btn:focus-visible {
    box-shadow: 0 0 0 2px #0a0a0a;
  }

  .pd-layout {
    display: grid;
    grid-template-columns: 1fr;
    gap: 20px;
  }

  @media (max-width: 1023px) {
    .pd-left-col {
      display: contents;
    }

    .pd-gallery {
      order: 1;
    }

    .pd-summary-card {
      order: 2;
    }

    .pd-details-sections {
      order: 3;
      margin-top: 8px;
    }
  }

  @media (min-width: 1024px) {
    .pd-layout {
      grid-template-columns: minmax(0, 1.35fr) minmax(360px, 0.9fr);
      gap: 44px;
      align-items: start;
    }
  }

  /* Gallery */
  .pd-gallery {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .pd-main-media {
    position: relative;
    aspect-ratio: 4 / 3;
    border-radius: 14px;
    overflow: hidden;
    background: #0b0d11;
  }

  @media (min-width: 768px) {
    .pd-main-media {
      aspect-ratio: 16 / 10;
      border-radius: 18px;
    }
  }

  .pd-mobile-wish-btn {
    position: absolute;
    top: 14px;
    right: 14px;
    z-index: 2;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 9999px;
    border: 1px solid rgba(255, 255, 255, 0.28);
    background: rgba(11, 13, 17, 0.52);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    color: #ffffff;
    cursor: pointer;
    transition: background-color 0.2s ease, transform 0.2s ease, color 0.2s ease;
  }

  .pd-mobile-wish-btn[data-saved='true'] {
    background: #ffffff;
    color: #b91c1c;
    border-color: #ffffff;
  }

  @media (min-width: 1024px) {
    .pd-mobile-wish-btn {
      display: none;
    }
  }

  .pd-main-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: opacity 0.35s ease, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .pd-gallery-badges {
    position: absolute;
    top: 16px;
    left: 16px;
    display: flex;
    gap: 8px;
    z-index: 2;
  }

  .pd-badge {
    padding: 6px 13px;
    border-radius: 9999px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.65rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }

  .pd-badge--dark {
    background: #0b0d11;
    color: #ffffff;
  }

  .pd-badge--light {
    background: rgba(255, 255, 255, 0.92);
    color: #0f172a;
    backdrop-filter: blur(8px);
  }

  .pd-gallery-nav {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 2;
    width: 40px;
    height: 40px;
    border-radius: 9999px;
    border: 1px solid rgba(255, 255, 255, 0.28);
    background: rgba(11, 13, 17, 0.56);
    backdrop-filter: blur(10px);
    color: #ffffff;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background-color 0.2s ease, transform 0.2s ease;
  }

  .pd-gallery-nav:hover {
    background: rgba(11, 13, 17, 0.85);
  }

  .pd-gallery-nav--prev {
    left: 14px;
  }

  .pd-gallery-nav--next {
    right: 14px;
  }

  .pd-gallery-counter {
    position: absolute;
    right: 16px;
    bottom: 14px;
    z-index: 2;
    padding: 5px 11px;
    border-radius: 9999px;
    background: rgba(11, 13, 17, 0.66);
    backdrop-filter: blur(8px);
    color: #ffffff;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.72rem;
    font-weight: 500;
    letter-spacing: 0.08em;
  }

  .pd-thumbs {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 10px;
  }

  .pd-thumb-btn {
    position: relative;
    aspect-ratio: 16 / 10;
    padding: 0;
    border-radius: 10px;
    overflow: hidden;
    border: 2px solid transparent;
    background: #f1f5f9;
    cursor: pointer;
    opacity: 0.68;
    transition: opacity 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
    outline: none;
  }

  .pd-thumb-btn:hover {
    opacity: 0.92;
  }

  .pd-thumb-btn[data-active='true'] {
    opacity: 1;
    border-color: #0a0a0a;
  }

  .pd-thumb-btn img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  /* Summary Sidebar Card */
  .pd-summary-card {
    padding: 4px 0 24px;
    border: none;
    border-bottom: 1px solid rgba(15, 23, 42, 0.08);
    border-radius: 0;
    background: transparent;
    box-shadow: none;
  }

  @media (min-width: 768px) {
    .pd-summary-card {
      padding: 26px;
      border: 1px solid rgba(15, 23, 42, 0.1);
      border-radius: 18px;
      background: #ffffff;
      box-shadow: 0 18px 44px -16px rgba(15, 23, 42, 0.1);
    }
  }

  @media (min-width: 1024px) {
    .pd-summary-card {
      position: sticky;
      top: 96px;
      padding: 30px;
    }
  }

  .pd-zone {
    display: inline-block;
    margin-bottom: 8px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.6875rem;
    font-weight: 600;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #64748b;
  }

  .pd-title {
    margin: 0 0 8px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: clamp(1.5rem, 2.2vw, 1.95rem);
    font-weight: 500;
    line-height: 1.22;
    letter-spacing: -0.02em;
    color: #0a0a0a;
  }

  .pd-location {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 18px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.875rem;
    color: #64748b;
  }

  .pd-price {
    margin: 0 0 20px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 1.65rem;
    font-weight: 600;
    letter-spacing: -0.02em;
    color: #0a0a0a;
  }

  .pd-price-period {
    font-size: 0.875rem;
    font-weight: 400;
    color: #64748b;
  }

  .pd-quick-specs {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    padding: 16px 0;
    margin-bottom: 22px;
    border-top: 1px solid rgba(15, 23, 42, 0.08);
    border-bottom: 1px solid rgba(15, 23, 42, 0.08);
  }

  .pd-quick-spec {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .pd-quick-label {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.65rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #64748b;
  }

  .pd-quick-val {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.9375rem;
    font-weight: 600;
    color: #0f172a;
  }

  .pd-actions {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .pd-btn-primary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    height: 48px;
    border: none;
    border-radius: 11px;
    background: #0a0a0a;
    color: #ffffff;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    cursor: pointer;
    transition: background-color 0.2s ease, transform 0.2s ease;
  }

  .pd-btn-primary:hover {
    background: #1e293b;
    transform: translateY(-1px);
  }

  .pd-btn-secondary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    height: 46px;
    border: 1px solid rgba(15, 23, 42, 0.18);
    border-radius: 11px;
    background: #ffffff;
    color: #0a0a0a;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    text-decoration: none;
    cursor: pointer;
    transition: background-color 0.2s ease, border-color 0.2s ease;
  }

  .pd-btn-secondary:hover {
    background: #f8fafc;
    border-color: #0a0a0a;
  }

  .pd-btn-row {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .pd-btn-wishlist[data-saved='true'] {
    border-color: #b91c1c;
    color: #b91c1c;
    background: #fef2f2;
  }

  .pd-inline-panel {
    margin-top: 16px;
    padding: 16px;
    border-radius: 12px;
    background: #f8fafc;
    border: 1px solid rgba(15, 23, 42, 0.08);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .pd-inline-input {
    width: 100%;
    height: 42px;
    padding: 0 12px;
    border: 1px solid rgba(15, 23, 42, 0.14);
    border-radius: 8px;
    background: #ffffff;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.85rem;
    color: #0f172a;
    outline: none;
  }

  .pd-inline-input:focus {
    border-color: #0a0a0a;
  }

  .pd-inline-status {
    margin: 0;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.8125rem;
    color: #166534;
    font-weight: 500;
  }

  .pd-agent-bar {
    margin-top: 20px;
    padding-top: 16px;
    border-top: 1px solid rgba(15, 23, 42, 0.08);
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .pd-agent-name {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.875rem;
    font-weight: 600;
    color: #0a0a0a;
  }

  .pd-agent-role {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.78rem;
    color: #64748b;
  }

  /* Lower Details Sections */
  .pd-details-sections {
    margin-top: 36px;
    display: flex;
    flex-direction: column;
    gap: 36px;
  }

  .pd-section-title {
    margin: 0 0 14px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 1.35rem;
    font-weight: 500;
    letter-spacing: -0.01em;
    color: #0a0a0a;
  }

  .pd-description {
    margin: 0;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.95rem;
    line-height: 1.75;
    color: #475569;
  }

  .pd-amenities-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
  }

  @media (min-width: 640px) {
    .pd-amenities-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  .pd-amenity-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 14px;
    border-radius: 10px;
    background: #f8fafc;
    border: 1px solid rgba(15, 23, 42, 0.06);
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.85rem;
    font-weight: 500;
    color: #0f172a;
  }

  .pd-specs-table {
    display: grid;
    grid-template-columns: 1fr;
    border: 1px solid rgba(15, 23, 42, 0.08);
    border-radius: 14px;
    overflow: hidden;
  }

  @media (min-width: 640px) {
    .pd-specs-table {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  .pd-spec-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 18px;
    border-bottom: 1px solid rgba(15, 23, 42, 0.06);
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.85rem;
  }

  .pd-spec-key {
    color: #64748b;
  }

  .pd-spec-val {
    font-weight: 600;
    color: #0f172a;
  }

  .pd-not-found {
    padding: 80px 24px;
    text-align: center;
  }

  .pd-not-found-title {
    margin: 0 0 10px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 1.6rem;
    font-weight: 500;
    color: #0a0a0a;
  }

  .pd-not-found-text {
    margin: 0 0 24px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    color: #64748b;
  }

  /* Mobile Sticky App Bottom Bar */
  .pd-mobile-bar {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 45;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 10px 14px;
    background: rgba(255, 255, 255, 0.96);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    border-top: 1px solid rgba(15, 23, 42, 0.08);
    box-shadow: 0 -8px 28px rgba(15, 23, 42, 0.08);
  }

  @media (min-width: 768px) {
    .pd-mobile-bar {
      display: none;
    }
  }

  .pd-mobile-bar-price {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .pd-mobile-bar-amount {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.875rem;
    font-weight: 700;
    color: #0a0a0a;
    white-space: nowrap;
  }

  .pd-mobile-bar-sub {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.65rem;
    color: #64748b;
  }

  .pd-mobile-bar-actions {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }

  .pd-mobile-bar-call {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    border-radius: 10px;
    border: 1px solid rgba(15, 23, 42, 0.16);
    background: #ffffff;
    color: #0a0a0a;
    text-decoration: none;
  }

  .pd-mobile-bar-cta {
    height: 38px;
    padding: 0 12px;
    border: none;
    border-radius: 10px;
    background: #0a0a0a;
    color: #ffffff;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.65rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    white-space: nowrap;
    cursor: pointer;
  }

  @media (prefers-reduced-motion: reduce) {
    .pd-main-img,
    .pd-thumb-btn,
    .pd-btn-primary,
    .pd-btn-secondary {
      transition: none;
    }
  }
`

function formatInr(price) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price)
}

function PropertyDetails({ propertyId, onBack }) {
  const property = PROPERTIES_DATA.find((item) => item.id === propertyId)

  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [savedToWishlist, setSavedToWishlist] = useState(false)
  const [activePanel, setActivePanel] = useState(null)
  const [visitDate, setVisitDate] = useState('')
  const [inquiryEmail, setInquiryEmail] = useState('')
  const [actionStatus, setActionStatus] = useState('')

  if (!property) {
    return (
      <main className="pd-page">
        <style>{DETAILS_STYLES}</style>
        <div className="pd-container pd-not-found">
          <h1 className="pd-not-found-title">Residence Not Found</h1>
          <p className="pd-not-found-text">
            The property you are looking for is unavailable or has been removed
            from the portfolio.
          </p>
          <button type="button" className="pd-back-btn" onClick={onBack}>
            &larr; Back to Properties
          </button>
        </div>
      </main>
    )
  }

  const gallery =
    property.images && property.images.length > 0
      ? property.images
      : [property.image]

  const safeIndex = activeImageIndex % gallery.length

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + gallery.length) % gallery.length)
  }

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % gallery.length)
  }

  const handleInquirySubmit = (event) => {
    event.preventDefault()
    setActionStatus(
      `Inquiry sent to ${property.agent.name}. We will reach out shortly.`,
    )
    setInquiryEmail('')
  }

  const handleVisitSubmit = (event) => {
    event.preventDefault()
    setActionStatus(
      `Private viewing requested for ${visitDate || 'your preferred date'}.`,
    )
    setVisitDate('')
  }

  const whatsappUrl = `https://wa.me/${property.agent.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
    `Hello ${property.agent.name}, I would like to inquire about ${property.title} (${property.id.toUpperCase()}).`,
  )}`

  return (
    <main className="pd-page">
      <style>{DETAILS_STYLES}</style>
      <div className="pd-container">
        <motion.div
          className="pd-layout"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="pd-left-col">
            <div className="pd-gallery">
              <div className="pd-main-media">
                <img
                  src={gallery[safeIndex]}
                  alt={`${property.title} view ${safeIndex + 1}`}
                  className="pd-main-img"
                />
                <div className="pd-gallery-badges">
                  <span className="pd-badge pd-badge--dark">
                    {property.listingType}
                  </span>
                  <span className="pd-badge pd-badge--light">
                    {property.type}
                  </span>
                </div>

                <button
                  type="button"
                  className="pd-mobile-wish-btn"
                  data-saved={savedToWishlist}
                  aria-label={
                    savedToWishlist
                      ? 'Remove from wishlist'
                      : 'Save to wishlist'
                  }
                  onClick={() => setSavedToWishlist((prev) => !prev)}
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill={savedToWishlist ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>

                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="pd-gallery-nav pd-gallery-nav--prev"
                      aria-label="Previous image"
                      onClick={handlePrevImage}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      className="pd-gallery-nav pd-gallery-nav--next"
                      aria-label="Next image"
                      onClick={handleNextImage}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </button>
                    <span className="pd-gallery-counter">
                      {safeIndex + 1} / {gallery.length}
                    </span>
                  </>
                )}
              </div>

              <div className="pd-thumbs" role="list" aria-label="Image thumbnails">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={`${property.id}-thumb-${idx}`}
                    type="button"
                    className="pd-thumb-btn"
                    data-active={safeIndex === idx}
                    aria-label={`View image ${idx + 1}`}
                    onClick={() => setActiveImageIndex(idx)}
                  >
                    <img src={imgUrl} alt={`${property.title} thumbnail ${idx + 1}`} />
                  </button>
                ))}
              </div>
            </div>

            <div className="pd-details-sections">
              <section aria-label="Property description">
                <h2 className="pd-section-title">Architectural Overview</h2>
                <p className="pd-description">{property.description}</p>
              </section>

              <section aria-label="Amenities and facilities">
                <h2 className="pd-section-title">Amenities &amp; Facilities</h2>
                <div className="pd-amenities-grid">
                  {property.amenities.map((amenity) => (
                    <div key={amenity} className="pd-amenity-item">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#0a0a0a"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section aria-label="Property specifications">
                <h2 className="pd-section-title">Property Specifications</h2>
                <div className="pd-specs-table">
                  <div className="pd-spec-row">
                    <span className="pd-spec-key">Reference ID</span>
                    <span className="pd-spec-val">
                      {property.id.toUpperCase()}
                    </span>
                  </div>
                  <div className="pd-spec-row">
                    <span className="pd-spec-key">Property Type</span>
                    <span className="pd-spec-val">{property.type}</span>
                  </div>
                  <div className="pd-spec-row">
                    <span className="pd-spec-key">Listing Option</span>
                    <span className="pd-spec-val">{property.listingType}</span>
                  </div>
                  <div className="pd-spec-row">
                    <span className="pd-spec-key">Furnishing</span>
                    <span className="pd-spec-val">{property.furnishing}</span>
                  </div>
                  <div className="pd-spec-row">
                    <span className="pd-spec-key">Total Area</span>
                    <span className="pd-spec-val">
                      {property.area.toLocaleString()} sq ft
                    </span>
                  </div>
                  <div className="pd-spec-row">
                    <span className="pd-spec-key">Year Built</span>
                    <span className="pd-spec-val">{property.yearBuilt}</span>
                  </div>
                  <div className="pd-spec-row">
                    <span className="pd-spec-key">Parking</span>
                    <span className="pd-spec-val">{property.parking}</span>
                  </div>
                  <div className="pd-spec-row">
                    <span className="pd-spec-key">Orientation</span>
                    <span className="pd-spec-val">{property.facing}</span>
                  </div>
                </div>
              </section>
            </div>
          </div>

          <aside className="pd-summary-card" aria-label="Property actions">
            <span className="pd-zone">{property.zone}</span>
            <h1 className="pd-title">{property.title}</h1>
            <div className="pd-location">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
                <circle cx="12" cy="11" r="2.2" />
              </svg>
              <span>{property.location}</span>
            </div>

            <p className="pd-price">
              {formatInr(property.price)}
              {property.listingType === 'Rent' && (
                <span className="pd-price-period"> / month</span>
              )}
            </p>

            <div className="pd-quick-specs">
              <div className="pd-quick-spec">
                <span className="pd-quick-label">Bedrooms</span>
                <span className="pd-quick-val">{property.bedrooms} Beds</span>
              </div>
              <div className="pd-quick-spec">
                <span className="pd-quick-label">Bathrooms</span>
                <span className="pd-quick-val">{property.bathrooms} Baths</span>
              </div>
              <div className="pd-quick-spec">
                <span className="pd-quick-label">Area</span>
                <span className="pd-quick-val">
                  {property.area.toLocaleString()} sq ft
                </span>
              </div>
              <div className="pd-quick-spec">
                <span className="pd-quick-label">Furnishing</span>
                <span className="pd-quick-val">{property.furnishing}</span>
              </div>
            </div>

            <div className="pd-actions">
              <button
                type="button"
                className="pd-btn-primary"
                onClick={() => {
                  setActionStatus('')
                  setActivePanel((prev) =>
                    prev === 'contact' ? null : 'contact',
                  )
                }}
              >
                Contact Owner / Agent
              </button>

              <button
                type="button"
                className="pd-btn-secondary"
                onClick={() => {
                  setActionStatus('')
                  setActivePanel((prev) => (prev === 'visit' ? null : 'visit'))
                }}
              >
                Schedule a Visit
              </button>

              <div className="pd-btn-row">
                <a
                  href={`tel:${property.agent.phone}`}
                  className="pd-btn-secondary"
                >
                  Call
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="pd-btn-secondary"
                >
                  WhatsApp
                </a>
              </div>

              <button
                type="button"
                className="pd-btn-secondary pd-btn-wishlist"
                data-saved={savedToWishlist}
                onClick={() => setSavedToWishlist((prev) => !prev)}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill={savedToWishlist ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                <span>
                  {savedToWishlist ? 'Saved to Wishlist' : 'Save to Wishlist'}
                </span>
              </button>
            </div>

            {activePanel === 'contact' && (
              <form className="pd-inline-panel" onSubmit={handleInquirySubmit}>
                <input
                  type="email"
                  required
                  aria-label="Your email address"
                  className="pd-inline-input"
                  placeholder="Your email for private dossier"
                  value={inquiryEmail}
                  onChange={(e) => setInquiryEmail(e.target.value)}
                />
                <button type="submit" className="pd-btn-primary">
                  Send Inquiry
                </button>
                {actionStatus && (
                  <p className="pd-inline-status" role="status">
                    {actionStatus}
                  </p>
                )}
              </form>
            )}

            {activePanel === 'visit' && (
              <form className="pd-inline-panel" onSubmit={handleVisitSubmit}>
                <input
                  type="date"
                  required
                  aria-label="Preferred visit date"
                  className="pd-inline-input"
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                />
                <button type="submit" className="pd-btn-primary">
                  Confirm Visit Request
                </button>
                {actionStatus && (
                  <p className="pd-inline-status" role="status">
                    {actionStatus}
                  </p>
                )}
              </form>
            )}

            <div className="pd-agent-bar">
              <span className="pd-agent-name">{property.agent.name}</span>
              <span className="pd-agent-role">{property.agent.role}</span>
            </div>
          </aside>
        </motion.div>
      </div>

      <div className="pd-mobile-bar" aria-label="Quick property actions">
        <div className="pd-mobile-bar-price">
          <span className="pd-mobile-bar-amount">
            {formatInr(property.price)}
          </span>
          <span className="pd-mobile-bar-sub">
            {property.listingType === 'Rent' ? 'Per month' : property.type}
          </span>
        </div>
        <div className="pd-mobile-bar-actions">
          <a
            href={`tel:${property.agent.phone}`}
            className="pd-mobile-bar-call"
            aria-label={`Call ${property.agent.name}`}
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </a>
          <button
            type="button"
            className="pd-mobile-bar-cta"
            onClick={() => {
              setActionStatus('')
              setActivePanel('contact')
              document
                .querySelector('.pd-summary-card')
                ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
            }}
          >
            Contact Agent
          </button>
        </div>
      </div>
    </main>
  )
}

export default PropertyDetails
