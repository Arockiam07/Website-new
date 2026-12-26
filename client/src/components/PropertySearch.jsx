import { useState } from 'react'

const ZONES = [
  'Tamil Nadu',
  'Karnataka',
  'Kerala',
  'Andhra Pradesh',
  'Telangana',
  'Puducherry',
]

const SEARCH_STYLES = `
  .search-overlap-section {
    position: relative;
    z-index: 20;
    width: 100%;
    padding: 0 20px 64px;
    margin-top: -28px;
    margin-top: -66px;
    background: transparent;
  }

  @media (min-width: 768px) {
    .search-overlap-section {
      padding: 0 32px 72px;
      margin-top: -39px;
    }
  }

  @media (min-width: 1024px) {
    .search-overlap-section {
      padding: 0 48px 80px;
    }
  }

  .search-card {
    width: 100%;
    max-width: 1240px;
    margin: 0 auto;
    background: rgba(255, 255, 255, 0.98);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    border: 1px solid rgba(15, 23, 42, 0.07);
    border-radius: 16px;
    box-shadow:
      0 24px 60px -15px rgba(15, 23, 42, 0.16),
      0 4px 18px -4px rgba(15, 23, 42, 0.05);
    padding: 8px;
  }

  @media (min-width: 768px) {
    .search-card {
      padding: 10px 12px;
    }
  }

  .search-form {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 6px;
  }

  @media (min-width: 768px) {
    .search-form {
      flex-direction: row;
      align-items: center;
      gap: 0;
    }
  }

  .search-field {
    position: relative;
    flex: 1 1 0;
    display: flex;
    align-items: center;
    min-height: 52px;
    padding: 0 16px;
    border-radius: 10px;
    transition: background-color 0.2s ease;
  }

  .search-field:focus-within {
    background-color: #f8fafc;
  }

  .search-field--zone {
    border-bottom: 1px solid rgba(15, 23, 42, 0.08);
    border-radius: 10px 10px 0 0;
  }

  @media (min-width: 768px) {
    .search-field--zone {
      flex: 0.85 1 0;
      border-bottom: none;
      border-radius: 10px;
      padding: 0 24px;
    }

    .search-field--zone::after {
      content: '';
      position: absolute;
      right: 0;
      top: 50%;
      transform: translateY(-50%);
      width: 1px;
      height: 26px;
      background: rgba(15, 23, 42, 0.1);
    }

    .search-field--location {
      flex: 1.45 1 0;
      padding: 0 26px;
    }
  }

  .search-control-wrap {
    position: relative;
    width: 100%;
    display: flex;
    align-items: center;
    gap: 11px;
  }

  .search-icon {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    color: #64748b;
    pointer-events: none;
  }

  .search-select,
  .search-input {
    width: 100%;
    border: none;
    background: transparent;
    padding: 10px 0;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.875rem;
    font-weight: 500;
    letter-spacing: 0.01em;
    color: #0f172a;
    outline: none;
  }

  .search-select[data-placeholder='true'] {
    color: #64748b;
    font-weight: 400;
  }

  .search-select {
    appearance: none;
    -webkit-appearance: none;
    padding-right: 24px;
    cursor: pointer;
  }

  .search-chevron {
    position: absolute;
    right: 0;
    width: 15px;
    height: 15px;
    color: #64748b;
    pointer-events: none;
  }

  .search-input::placeholder {
    color: #64748b;
    font-weight: 400;
  }

  .search-submit-wrap {
    padding-top: 2px;
  }

  @media (min-width: 768px) {
    .search-submit-wrap {
      padding: 0 0 0 10px;
    }
  }

  .search-submit-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    width: 100%;
    height: 52px;
    padding: 0 32px;
    border: none;
    border-radius: 11px;
    background: #0a0a0a;
    color: #ffffff;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    cursor: pointer;
    transition: background-color 0.22s ease,
      transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
      box-shadow 0.22s ease;
    outline: none;
  }

  @media (min-width: 768px) {
    .search-submit-btn {
      width: auto;
      min-width: 176px;
      height: 54px;
    }
  }

  .search-submit-btn:hover {
    background: #1e293b;
    transform: translateY(-1px);
    box-shadow: 0 10px 24px -6px rgba(15, 23, 42, 0.3);
  }

  .search-submit-btn:active {
    transform: translateY(0);
  }

  .search-submit-btn:focus-visible {
    box-shadow: 0 0 0 3px rgba(15, 23, 42, 0.28);
  }

  .search-submit-icon {
    width: 15px;
    height: 15px;
    flex-shrink: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    .search-field,
    .search-submit-btn {
      transition: none;
    }
  }
`

function PropertySearch() {
  const [zone, setZone] = useState('')
  const [location, setLocation] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
  }

  return (
    <section
      id="properties"
      className="search-overlap-section"
      aria-label="Property search"
    >
      <style>{SEARCH_STYLES}</style>
      <div className="search-card">
        <form className="search-form" onSubmit={handleSubmit}>
          <div className="search-field search-field--zone">
            <div className="search-control-wrap">
              <svg
                className="search-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
              </svg>
              <select
                aria-label="All Zones"
                className="search-select"
                data-placeholder={zone === ''}
                value={zone}
                onChange={(event) => setZone(event.target.value)}
              >
                <option value="">All Zones</option>
                {ZONES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <svg
                className="search-chevron"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
          </div>

          <div className="search-field search-field--location">
            <div className="search-control-wrap">
              <svg
                className="search-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
                <circle cx="12" cy="11" r="2.2" />
              </svg>
              <input
                aria-label="Search by location or property name"
                type="text"
                className="search-input"
                placeholder="Search by location or property name"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              />
            </div>
          </div>

          <div className="search-submit-wrap">
            <button type="submit" className="search-submit-btn">
              <svg
                className="search-submit-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7.5" />
                <line x1="20" y1="20" x2="16.35" y2="16.35" />
              </svg>
              <span>Search</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default PropertySearch
