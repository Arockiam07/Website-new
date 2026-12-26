import { useState } from 'react'

const CARD_STYLES = `
  .prop-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 24px;
  }

  @media (min-width: 640px) {
    .prop-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 24px;
    }
  }

  @media (min-width: 1200px) {
    .prop-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 28px;
    }
  }

  .prop-card {
    display: flex;
    flex-direction: column;
    background: #ffffff;
    border: 1px solid rgba(15, 23, 42, 0.08);
    border-radius: 16px;
    overflow: hidden;
    cursor: pointer;
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
      box-shadow 0.35s cubic-bezier(0.22, 1, 0.36, 1),
      border-color 0.3s ease;
    outline: none;
  }

  .prop-card:hover {
    transform: translateY(-4px);
    border-color: rgba(15, 23, 42, 0.16);
    box-shadow:
      0 20px 44px -14px rgba(15, 23, 42, 0.12),
      0 4px 12px -4px rgba(15, 23, 42, 0.05);
  }

  .prop-card:focus-visible {
    box-shadow: 0 0 0 2px #0a0a0a;
  }

  .prop-media {
    position: relative;
    aspect-ratio: 16 / 11;
    overflow: hidden;
    background: #f1f5f9;
  }

  .prop-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .prop-card:hover .prop-image {
    transform: scale(1.05);
  }

  .prop-media-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      180deg,
      rgba(11, 13, 17, 0.28) 0%,
      rgba(11, 13, 17, 0) 45%,
      rgba(11, 13, 17, 0.35) 100%
    );
    pointer-events: none;
  }

  .prop-badges {
    position: absolute;
    top: 14px;
    left: 14px;
    display: flex;
    align-items: center;
    gap: 8px;
    z-index: 2;
  }

  .prop-badge {
    padding: 5px 11px;
    border-radius: 9999px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.625rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
  }

  .prop-badge--listing {
    background: #0b0d11;
    color: #ffffff;
  }

  .prop-badge--type {
    background: rgba(255, 255, 255, 0.92);
    color: #0f172a;
  }

  .prop-save-btn {
    position: absolute;
    top: 12px;
    right: 12px;
    z-index: 2;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 9999px;
    border: 1px solid rgba(255, 255, 255, 0.28);
    background: rgba(11, 13, 17, 0.45);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    color: #ffffff;
    cursor: pointer;
    transition: background-color 0.2s ease, transform 0.2s ease, color 0.2s ease;
    outline: none;
  }

  .prop-save-btn:hover {
    background: rgba(11, 13, 17, 0.72);
    transform: scale(1.06);
  }

  .prop-save-btn[data-saved='true'] {
    background: #ffffff;
    color: #b91c1c;
    border-color: #ffffff;
  }

  .prop-save-btn:focus-visible {
    box-shadow: 0 0 0 2px #ffffff;
  }

  .prop-body {
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;
    padding: 20px 22px 22px;
    text-align: left;
  }

  .prop-price-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 8px;
  }

  .prop-price {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 1.125rem;
    font-weight: 600;
    letter-spacing: -0.01em;
    color: #0a0a0a;
  }

  .prop-price-period {
    font-size: 0.75rem;
    font-weight: 400;
    color: #64748b;
  }

  .prop-zone {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.65rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #64748b;
  }

  .prop-title {
    margin: 0 0 6px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 1.15rem;
    font-weight: 500;
    line-height: 1.3;
    letter-spacing: -0.01em;
    color: #0a0a0a;
  }

  .prop-location {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 16px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.8125rem;
    color: #64748b;
  }

  .prop-specs {
    margin-top: auto;
    padding-top: 14px;
    border-top: 1px solid rgba(15, 23, 42, 0.07);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.78rem;
    color: #475569;
  }

  .prop-specs-group {
    display: flex;
    align-items: center;
    gap: 14px;
    flex-wrap: wrap;
  }

  .prop-spec-item {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    white-space: nowrap;
  }

  .prop-view-btn {
    padding: 7px 14px;
    border-radius: 8px;
    border: 1px solid rgba(15, 23, 42, 0.14);
    background: transparent;
    color: #0a0a0a;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.6875rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    cursor: pointer;
    transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
    outline: none;
  }

  .prop-card:hover .prop-view-btn {
    background: #0a0a0a;
    color: #ffffff;
    border-color: #0a0a0a;
  }

  .prop-empty {
    padding: 64px 24px;
    text-align: center;
    border: 1px dashed rgba(15, 23, 42, 0.16);
    border-radius: 16px;
    background: #f8fafc;
  }

  .prop-empty-title {
    margin: 0 0 8px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 1.35rem;
    font-weight: 500;
    color: #0a0a0a;
  }

  .prop-empty-text {
    margin: 0 0 20px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.9rem;
    color: #64748b;
  }

  .prop-reset-btn {
    height: 42px;
    padding: 0 22px;
    border: none;
    border-radius: 10px;
    background: #0a0a0a;
    color: #ffffff;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    cursor: pointer;
    transition: background-color 0.2s ease;
  }

  .prop-reset-btn:hover {
    background: #1e293b;
  }

  @media (prefers-reduced-motion: reduce) {
    .prop-card,
    .prop-image,
    .prop-save-btn,
    .prop-view-btn {
      transition: none;
    }
  }
`

function formatPrice(price) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price)
}

function Propertie({ properties, onResetFilters, onSelectProperty }) {
  const [savedIds, setSavedIds] = useState([])

  const toggleSaved = (event, id) => {
    event.stopPropagation()
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const handleCardKeyDown = (event, id) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (onSelectProperty) onSelectProperty(id)
    }
  }

  if (properties.length === 0) {
    return (
      <>
        <style>{CARD_STYLES}</style>
        <div className="prop-empty">
          <h3 className="prop-empty-title">No Residences Match Your Criteria</h3>
          <p className="prop-empty-text">
            Adjust your price range, location, or room preferences to explore more
            properties.
          </p>
          <button
            type="button"
            className="prop-reset-btn"
            onClick={onResetFilters}
          >
            Reset All Filters
          </button>
        </div>
      </>
    )
  }

  return (
    <>
      <style>{CARD_STYLES}</style>
      <div className="prop-grid">
        {properties.map((property) => {
          const isSaved = savedIds.includes(property.id)
          return (
            <article
              key={property.id}
              className="prop-card"
              tabIndex={0}
              role="link"
              aria-label={`View details for ${property.title}`}
              onClick={() => onSelectProperty && onSelectProperty(property.id)}
              onKeyDown={(event) => handleCardKeyDown(event, property.id)}
            >
              <div className="prop-media">
                <img
                  src={property.image}
                  alt={property.title}
                  className="prop-image"
                  loading="lazy"
                />
                <div className="prop-media-overlay" aria-hidden="true" />
                <div className="prop-badges">
                  <span className="prop-badge prop-badge--listing">
                    {property.listingType}
                  </span>
                  <span className="prop-badge prop-badge--type">
                    {property.type}
                  </span>
                </div>
                <button
                  type="button"
                  className="prop-save-btn"
                  data-saved={isSaved}
                  aria-label={
                    isSaved
                      ? `Remove ${property.title} from saved`
                      : `Save ${property.title}`
                  }
                  onClick={(event) => toggleSaved(event, property.id)}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill={isSaved ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
              </div>

              <div className="prop-body">
                <div className="prop-price-row">
                  <span className="prop-price">
                    {formatPrice(property.price)}
                    {property.listingType === 'Rent' && (
                      <span className="prop-price-period"> / mo</span>
                    )}
                  </span>
                  <span className="prop-zone">{property.zone}</span>
                </div>

                <h3 className="prop-title">{property.title}</h3>

                <div className="prop-location">
                  <svg
                    width="14"
                    height="14"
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

                <div className="prop-specs">
                  <div className="prop-specs-group">
                    <span className="prop-spec-item">
                      <strong>{property.bedrooms}</strong> Beds
                    </span>
                    <span className="prop-spec-item">
                      <strong>{property.bathrooms}</strong> Baths
                    </span>
                    <span className="prop-spec-item">
                      <strong>{property.area.toLocaleString()}</strong> sq ft
                    </span>
                  </div>

                  <span className="prop-view-btn">Details</span>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </>
  )
}

export default Propertie
