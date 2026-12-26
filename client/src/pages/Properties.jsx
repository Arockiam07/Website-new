import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import Propertie from '../components/Propertie'
import { PROPERTIES_DATA } from '../data/properties'

const PROPERTY_TYPES = [
  'All',
  'Penthouse',
  'Villa',
  'Townhouse',
  'Waterfront',
  'Estate',
]

const LOCATIONS = [
  'All Locations',
  'Manhattan, New York',
  'Mayfair, London',
  'Tokyo Bay, Japan',
  'Zurich, Switzerland',
  'Lake Como, Italy',
]

const FURNISHING_OPTIONS = ['All', 'Furnished', 'Semi-Furnished', 'Unfurnished']
const SIZE_OPTIONS = ['Any', '2000', '3000', '4000', '5000']
const BEDROOM_OPTIONS = ['Any', '1', '2', '3', '4', '5']
const BATHROOM_OPTIONS = ['Any', '1', '2', '3', '4']

const MIN_PRICE_LIMIT = 0
const MAX_PRICE_LIMIT = 90000000
const PRICE_STEP = 100000

const INITIAL_FILTERS = {
  location: 'All Locations',
  listingType: 'All',
  propertyType: 'All',
  minPrice: MIN_PRICE_LIMIT,
  maxPrice: MAX_PRICE_LIMIT,
  minBedrooms: 'Any',
  minBathrooms: 'Any',
  furnishing: 'All',
  minSize: 'Any',
}

const PROPERTIES_STYLES = `
  .props-page {
    flex: 1 1 auto;
    width: 100%;
    background: #ffffff;
    padding-top: 76px;
    text-align: left;
  }

  .props-header {
    border-bottom: 1px solid rgba(15, 23, 42, 0.08);
    background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
  }

  .props-header-inner {
    width: 100%;
    max-width: 1440px;
    margin: 0 auto;
    padding: 24px 20px 20px;
  }

  @media (min-width: 768px) {
    .props-header-inner {
      padding: 40px 32px 32px;
    }
  }

  @media (min-width: 1024px) {
    .props-header-inner {
      padding: 56px 48px 40px;
    }
  }

  .props-eyebrow {
    display: inline-block;
    margin-bottom: 6px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.65rem;
    font-weight: 600;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #64748b;
  }

  .props-title-row {
    display: flex;
    flex-direction: column;
    gap: 6px;
    justify-content: space-between;
  }

  @media (min-width: 768px) {
    .props-title-row {
      flex-direction: row;
      align-items: flex-end;
      gap: 12px;
    }
  }

  .props-title {
    margin: 0;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: clamp(1.65rem, 3vw, 2.35rem);
    font-weight: 500;
    line-height: 1.18;
    letter-spacing: -0.02em;
    color: #0a0a0a;
  }

  .props-count {
    margin: 0;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.8125rem;
    color: #64748b;
  }

  .props-toolbar {
    margin-top: 18px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  @media (min-width: 1024px) {
    .props-toolbar {
      margin-top: 28px;
      flex-direction: row;
      align-items: center;
      gap: 12px;
    }
  }

  .props-search-row {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
  }

  @media (min-width: 1024px) {
    .props-search-row {
      flex: 1 1 auto;
    }
  }

  .props-search-box {
    flex: 1 1 auto;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 10px;
    height: 46px;
    padding: 0 14px;
    background: #ffffff;
    border: 1px solid rgba(15, 23, 42, 0.14);
    border-radius: 12px;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }

  @media (min-width: 1024px) {
    .props-search-box {
      height: 48px;
      padding: 0 16px;
      border-radius: 11px;
    }
  }

  .props-search-box:focus-within {
    border-color: #0a0a0a;
    box-shadow: 0 0 0 3px rgba(15, 23, 42, 0.08);
  }

  .props-search-input {
    width: 100%;
    min-width: 0;
    border: none;
    background: transparent;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.875rem;
    color: #0f172a;
    outline: none;
  }

  .props-search-input::placeholder {
    color: #94a3b8;
  }

  .props-filter-icon-btn {
    position: relative;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 46px;
    height: 46px;
    border: 1px solid rgba(15, 23, 42, 0.14);
    border-radius: 12px;
    background: #ffffff;
    color: #0a0a0a;
    cursor: pointer;
    transition: background-color 0.2s ease, border-color 0.2s ease;
    outline: none;
  }

  .props-filter-icon-btn:hover {
    background: #f8fafc;
    border-color: rgba(15, 23, 42, 0.28);
  }

  .props-filter-icon-btn:focus-visible {
    box-shadow: 0 0 0 3px rgba(15, 23, 42, 0.12);
  }

  @media (min-width: 1024px) {
    .props-filter-icon-btn {
      display: none;
    }
  }

  .props-filter-badge {
    position: absolute;
    top: -5px;
    right: -5px;
    min-width: 18px;
    height: 18px;
    padding: 0 5px;
    border-radius: 9999px;
    background: #0a0a0a;
    color: #ffffff;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.625rem;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 2px solid #ffffff;
  }

  .props-toolbar-controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    width: 100%;
  }

  @media (min-width: 1024px) {
    .props-toolbar-controls {
      width: auto;
      justify-content: flex-end;
      gap: 12px;
    }
  }

  .props-segmented {
    display: inline-flex;
    align-items: center;
    height: 44px;
    padding: 3px;
    background: #f1f5f9;
    border-radius: 10px;
    border: 1px solid rgba(15, 23, 42, 0.08);
    flex-shrink: 0;
  }

  @media (min-width: 1024px) {
    .props-segmented {
      height: 48px;
      padding: 4px;
      border-radius: 11px;
    }
  }

  .props-seg-btn {
    height: 36px;
    padding: 0 12px;
    border: none;
    border-radius: 7px;
    background: transparent;
    color: #475569;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
    transition: background-color 0.2s ease, color 0.2s ease;
  }

  @media (min-width: 1024px) {
    .props-seg-btn {
      height: 38px;
      padding: 0 16px;
      font-size: 0.75rem;
      border-radius: 8px;
    }
  }

  .props-seg-btn[data-active='true'] {
    background: #0a0a0a;
    color: #ffffff;
  }

  .props-select-wrap {
    position: relative;
    display: inline-flex;
    align-items: center;
    min-width: 0;
    flex: 1 1 auto;
  }

  @media (min-width: 1024px) {
    .props-select-wrap {
      flex: 0 0 auto;
    }
  }

  @media (max-width: 1023px) {
    .props-desktop-only {
      display: none;
    }
  }

  .props-select {
    appearance: none;
    -webkit-appearance: none;
    width: 100%;
    height: 44px;
    padding: 0 32px 0 12px;
    border: 1px solid rgba(15, 23, 42, 0.14);
    border-radius: 10px;
    background-color: #ffffff;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.78rem;
    font-weight: 500;
    color: #0f172a;
    cursor: pointer;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
    outline: none;
  }

  @media (min-width: 1024px) {
    .props-select {
      width: auto;
      height: 48px;
      padding: 0 38px 0 14px;
      border-radius: 11px;
      font-size: 0.8125rem;
    }
  }

  .props-select:focus-visible {
    border-color: #0a0a0a;
    box-shadow: 0 0 0 3px rgba(15, 23, 42, 0.08);
  }

  .props-select-chevron {
    position: absolute;
    right: 10px;
    width: 14px;
    height: 14px;
    color: #64748b;
    pointer-events: none;
  }

  @media (min-width: 1024px) {
    .props-select-chevron {
      right: 12px;
      width: 15px;
      height: 15px;
    }
  }

  .props-main {
    width: 100%;
    max-width: 1440px;
    margin: 0 auto;
    padding: 24px 20px 64px;
    display: grid;
    grid-template-columns: 1fr;
    gap: 28px;
  }

  @media (min-width: 768px) {
    .props-main {
      padding: 32px 32px 80px;
    }
  }

  @media (min-width: 1024px) {
    .props-main {
      padding: 40px 48px 96px;
      grid-template-columns: 280px minmax(0, 1fr);
      gap: 40px;
      align-items: start;
    }
  }

  .props-sidebar {
    display: none;
    flex-direction: column;
    gap: 22px;
    padding: 24px;
    background: #f8fafc;
    border: 1px solid rgba(15, 23, 42, 0.08);
    border-radius: 16px;
  }

  @media (min-width: 1024px) {
    .props-sidebar {
      display: flex;
      position: sticky;
      top: 96px;
    }
  }

  .props-sidebar-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 14px;
    border-bottom: 1px solid rgba(15, 23, 42, 0.08);
  }

  .props-sidebar-title {
    margin: 0;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #0a0a0a;
  }

  .props-clear-btn {
    border: none;
    background: transparent;
    padding: 0;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.75rem;
    font-weight: 500;
    color: #64748b;
    text-decoration: underline;
    cursor: pointer;
  }

  .props-clear-btn:hover {
    color: #0a0a0a;
  }

  .props-filter-group {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .props-filter-label {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.6875rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #475569;
  }

  .props-chip-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .props-chip {
    padding: 7px 12px;
    border: 1px solid rgba(15, 23, 42, 0.12);
    border-radius: 8px;
    background: #ffffff;
    color: #334155;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.78rem;
    font-weight: 500;
    cursor: pointer;
    transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
  }

  .props-chip[data-active='true'] {
    background: #0a0a0a;
    color: #ffffff;
    border-color: #0a0a0a;
  }

  .props-range-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.78rem;
    font-weight: 600;
    color: #0f172a;
  }

  .props-range-slider {
    position: relative;
    height: 28px;
    display: flex;
    align-items: center;
  }

  .props-range-track {
    position: relative;
    width: 100%;
    height: 4px;
    border-radius: 9999px;
    background: #e2e8f0;
  }

  .props-range-fill {
    position: absolute;
    top: 0;
    bottom: 0;
    border-radius: 9999px;
    background: #0a0a0a;
  }

  .props-range-input {
    position: absolute;
    inset: 0;
    width: 100%;
    margin: 0;
    background: transparent;
    appearance: none;
    -webkit-appearance: none;
    pointer-events: none;
    outline: none;
  }

  .props-range-input::-webkit-slider-thumb {
    appearance: none;
    -webkit-appearance: none;
    pointer-events: auto;
    width: 18px;
    height: 18px;
    border-radius: 9999px;
    background: #0a0a0a;
    border: 2px solid #ffffff;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.28);
    cursor: pointer;
    transition: transform 0.15s ease;
  }

  .props-range-input::-webkit-slider-thumb:hover {
    transform: scale(1.12);
  }

  .props-range-input::-moz-range-thumb {
    pointer-events: auto;
    width: 18px;
    height: 18px;
    border-radius: 9999px;
    background: #0a0a0a;
    border: 2px solid #ffffff;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.28);
    cursor: pointer;
  }

  /* Mobile Bottom Sheet Filter Drawer */
  .props-sheet-backdrop {
    position: fixed;
    inset: 0;
    z-index: 90;
    display: flex;
    align-items: flex-end;
    background: rgba(11, 13, 17, 0);
    visibility: hidden;
    pointer-events: none;
    transition: background-color 0.3s ease, visibility 0.3s ease;
  }

  .props-sheet-backdrop[data-open='true'] {
    background: rgba(11, 13, 17, 0.56);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    visibility: visible;
    pointer-events: auto;
  }

  @media (min-width: 1024px) {
    .props-sheet-backdrop {
      display: none;
    }
  }

  .props-sheet {
    width: 100%;
    max-height: 88svh;
    display: flex;
    flex-direction: column;
    background: #ffffff;
    border-radius: 20px 20px 0 0;
    box-shadow: 0 -16px 48px rgba(11, 13, 17, 0.22);
    transform: translate3d(0, 100%, 0);
    transition: transform 0.34s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .props-sheet-backdrop[data-open='true'] .props-sheet {
    transform: translate3d(0, 0, 0);
  }

  .props-sheet-handle {
    width: 40px;
    height: 4px;
    margin: 10px auto 4px;
    border-radius: 9999px;
    background: rgba(15, 23, 42, 0.16);
    flex-shrink: 0;
  }

  .props-sheet-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 20px 14px;
    border-bottom: 1px solid rgba(15, 23, 42, 0.08);
    flex-shrink: 0;
  }

  .props-sheet-title {
    margin: 0;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 1.15rem;
    font-weight: 500;
    color: #0a0a0a;
  }

  .props-sheet-close {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 9999px;
    border: 1px solid rgba(15, 23, 42, 0.12);
    background: #ffffff;
    color: #0a0a0a;
    cursor: pointer;
  }

  .props-sheet-body {
    flex: 1 1 auto;
    overflow-y: auto;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 22px;
  }

  .props-sheet-footer {
    display: grid;
    grid-template-columns: 1fr 1.4fr;
    gap: 12px;
    padding: 14px 20px 20px;
    border-top: 1px solid rgba(15, 23, 42, 0.08);
    background: #ffffff;
    flex-shrink: 0;
  }

  .props-sheet-reset {
    height: 48px;
    border-radius: 11px;
    border: 1px solid rgba(15, 23, 42, 0.16);
    background: #ffffff;
    color: #0a0a0a;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    cursor: pointer;
  }

  .props-sheet-apply {
    height: 48px;
    border-radius: 11px;
    border: none;
    background: #0a0a0a;
    color: #ffffff;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    cursor: pointer;
  }

  @media (prefers-reduced-motion: reduce) {
    .props-sheet-backdrop,
    .props-sheet {
      transition: none;
    }
  }
`

function formatInr(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

function PriceRangeSlider({ minValue, maxValue, onMinChange, onMaxChange }) {
  const minPercent = (minValue / MAX_PRICE_LIMIT) * 100
  const maxPercent = (maxValue / MAX_PRICE_LIMIT) * 100

  return (
    <div className="props-filter-group">
      <span className="props-filter-label">Price Range (INR)</span>
      <div className="props-range-header">
        <span>{formatInr(minValue)}</span>
        <span>{formatInr(maxValue)}</span>
      </div>
      <div className="props-range-slider">
        <div className="props-range-track">
          <div
            className="props-range-fill"
            style={{
              left: `${minPercent}%`,
              right: `${100 - maxPercent}%`,
            }}
          />
        </div>
        <input
          type="range"
          min={MIN_PRICE_LIMIT}
          max={MAX_PRICE_LIMIT}
          step={PRICE_STEP}
          aria-label="Minimum price"
          className="props-range-input"
          value={minValue}
          onChange={(e) => {
            const next = Math.min(Number(e.target.value), maxValue - PRICE_STEP)
            onMinChange(next)
          }}
        />
        <input
          type="range"
          min={MIN_PRICE_LIMIT}
          max={MAX_PRICE_LIMIT}
          step={PRICE_STEP}
          aria-label="Maximum price"
          className="props-range-input"
          value={maxValue}
          onChange={(e) => {
            const next = Math.max(Number(e.target.value), minValue + PRICE_STEP)
            onMaxChange(next)
          }}
        />
      </div>
    </div>
  )
}

function countActiveFilters(filters) {
  let count = 0
  if (filters.location !== 'All Locations') count += 1
  if (filters.listingType !== 'All') count += 1
  if (filters.propertyType !== 'All') count += 1
  if (filters.minPrice > MIN_PRICE_LIMIT) count += 1
  if (filters.maxPrice < MAX_PRICE_LIMIT) count += 1
  if (filters.minBedrooms !== 'Any') count += 1
  if (filters.minBathrooms !== 'Any') count += 1
  if (filters.furnishing !== 'All') count += 1
  if (filters.minSize !== 'Any') count += 1
  return count
}

function Properties({ onSelectProperty }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState(INITIAL_FILTERS)
  const [draftFilters, setDraftFilters] = useState(INITIAL_FILTERS)
  const [sortBy, setSortBy] = useState('featured')
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false)

  useEffect(() => {
    if (!mobileSheetOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileSheetOpen(false)
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [mobileSheetOpen])

  const openMobileSheet = () => {
    setDraftFilters(filters)
    setMobileSheetOpen(true)
  }

  const handleApplyMobileFilters = () => {
    setFilters(draftFilters)
    setMobileSheetOpen(false)
  }

  const handleResetFilters = () => {
    setSearchQuery('')
    setFilters(INITIAL_FILTERS)
    setDraftFilters(INITIAL_FILTERS)
    setSortBy('featured')
    setMobileSheetOpen(false)
  }

  const activeFilterCount = useMemo(
    () => countActiveFilters(filters),
    [filters],
  )

  const filteredProperties = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    const minP = filters.minPrice
    const maxP = filters.maxPrice
    const minBeds =
      filters.minBedrooms === 'Any' ? null : Number(filters.minBedrooms)
    const minBaths =
      filters.minBathrooms === 'Any' ? null : Number(filters.minBathrooms)
    const minArea = filters.minSize === 'Any' ? null : Number(filters.minSize)

    const filtered = PROPERTIES_DATA.filter((item) => {
      if (query) {
        const matchesQuery =
          item.title.toLowerCase().includes(query) ||
          item.location.toLowerCase().includes(query) ||
          item.zone.toLowerCase().includes(query) ||
          item.type.toLowerCase().includes(query)
        if (!matchesQuery) return false
      }

      if (
        filters.location !== 'All Locations' &&
        item.location !== filters.location
      ) {
        return false
      }

      if (
        filters.listingType !== 'All' &&
        item.listingType !== filters.listingType
      ) {
        return false
      }

      if (
        filters.propertyType !== 'All' &&
        item.type !== filters.propertyType
      ) {
        return false
      }

      if (
        filters.furnishing !== 'All' &&
        item.furnishing !== filters.furnishing
      ) {
        return false
      }

      if (item.price < minP) return false
      if (item.price > maxP) return false
      if (minBeds !== null && item.bedrooms < minBeds) return false
      if (minBaths !== null && item.bathrooms < minBaths) return false
      if (minArea !== null && item.area < minArea) return false

      return true
    })

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price)
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price)
    }
    if (sortBy === 'area-desc') {
      return [...filtered].sort((a, b) => b.area - a.area)
    }

    return filtered
  }, [searchQuery, filters, sortBy])

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const updateDraft = (key, value) => {
    setDraftFilters((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <main className="props-page">
      <style>{PROPERTIES_STYLES}</style>

      <header className="props-header">
        <div className="props-header-inner">
          <span className="props-eyebrow">Curated Portfolio</span>
          <div className="props-title-row">
            <h1 className="props-title">Architectural Residences</h1>
            <p className="props-count">
              Showing <strong>{filteredProperties.length}</strong> of{' '}
              {PROPERTIES_DATA.length} properties
            </p>
          </div>

          <div className="props-toolbar">
            <div className="props-search-row">
              <div className="props-search-box">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#64748b"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7.5" />
                  <line x1="20" y1="20" x2="16.35" y2="16.35" />
                </svg>
                <input
                  type="text"
                  aria-label="Search properties"
                  className="props-search-input"
                  placeholder="Search residence, city, or zone..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <button
                type="button"
                className="props-filter-icon-btn"
                aria-label="Open property filters"
                aria-expanded={mobileSheetOpen}
                onClick={openMobileSheet}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="4" y1="6" x2="20" y2="6" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="18" x2="20" y2="18" />
                  <circle cx="8" cy="6" r="2" fill="#ffffff" />
                  <circle cx="16" cy="12" r="2" fill="#ffffff" />
                  <circle cx="10" cy="18" r="2" fill="#ffffff" />
                </svg>
                {activeFilterCount > 0 && (
                  <span className="props-filter-badge">{activeFilterCount}</span>
                )}
              </button>
            </div>

            <div className="props-toolbar-controls">
              <div
                className="props-segmented"
                role="group"
                aria-label="Listing type"
              >
                {['All', 'Buy', 'Rent'].map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    className="props-seg-btn"
                    data-active={filters.listingType === mode}
                    onClick={() => updateFilter('listingType', mode)}
                  >
                    {mode}
                  </button>
                ))}
              </div>

              <div className="props-select-wrap props-desktop-only">
                <select
                  aria-label="Filter by location"
                  className="props-select"
                  value={filters.location}
                  onChange={(e) => updateFilter('location', e.target.value)}
                >
                  {LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
                <svg
                  className="props-select-chevron"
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

              <div className="props-select-wrap">
                <select
                  aria-label="Sort properties"
                  className="props-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="area-desc">Area: Largest First</option>
                </select>
                <svg
                  className="props-select-chevron"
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
          </div>
        </div>
      </header>

      <div className="props-main">
        <aside className="props-sidebar" aria-label="Property filters">
          <div className="props-sidebar-head">
            <h2 className="props-sidebar-title">Refine Search</h2>
            <button
              type="button"
              className="props-clear-btn"
              onClick={handleResetFilters}
            >
              Clear all
            </button>
          </div>

          <div className="props-filter-group">
            <span className="props-filter-label">Property Type</span>
            <div className="props-chip-grid">
              {PROPERTY_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  className="props-chip"
                  data-active={filters.propertyType === type}
                  onClick={() => updateFilter('propertyType', type)}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <PriceRangeSlider
            minValue={filters.minPrice}
            maxValue={filters.maxPrice}
            onMinChange={(val) => updateFilter('minPrice', val)}
            onMaxChange={(val) => updateFilter('maxPrice', val)}
          />

          <div className="props-filter-group">
            <span className="props-filter-label">Bedrooms</span>
            <div className="props-chip-grid">
              {BEDROOM_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className="props-chip"
                  data-active={filters.minBedrooms === opt}
                  onClick={() => updateFilter('minBedrooms', opt)}
                >
                  {opt === 'Any' ? 'Any' : `${opt}+`}
                </button>
              ))}
            </div>
          </div>

          <div className="props-filter-group">
            <span className="props-filter-label">Bathrooms</span>
            <div className="props-chip-grid">
              {BATHROOM_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className="props-chip"
                  data-active={filters.minBathrooms === opt}
                  onClick={() => updateFilter('minBathrooms', opt)}
                >
                  {opt === 'Any' ? 'Any' : `${opt}+`}
                </button>
              ))}
            </div>
          </div>

          <div className="props-filter-group">
            <span className="props-filter-label">Furnishing Status</span>
            <div className="props-chip-grid">
              {FURNISHING_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className="props-chip"
                  data-active={filters.furnishing === opt}
                  onClick={() => updateFilter('furnishing', opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="props-filter-group">
            <span className="props-filter-label">Property Size (sq ft)</span>
            <div className="props-chip-grid">
              {SIZE_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className="props-chip"
                  data-active={filters.minSize === opt}
                  onClick={() => updateFilter('minSize', opt)}
                >
                  {opt === 'Any' ? 'Any' : `${Number(opt).toLocaleString()}+`}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <section aria-label="Property results">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <Propertie
              properties={filteredProperties}
              onResetFilters={handleResetFilters}
              onSelectProperty={onSelectProperty}
            />
          </motion.div>
        </section>
      </div>

      {/* Mobile Bottom Sheet Filters */}
      <div
        className="props-sheet-backdrop"
        data-open={mobileSheetOpen}
        aria-hidden={!mobileSheetOpen}
        onClick={() => setMobileSheetOpen(false)}
      >
        <div
          className="props-sheet"
          role="dialog"
          aria-modal="true"
          aria-label="Filter properties"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="props-sheet-handle" aria-hidden="true" />
          <div className="props-sheet-header">
            <h2 className="props-sheet-title">Filters</h2>
            <button
              type="button"
              className="props-sheet-close"
              aria-label="Close filters"
              onClick={() => setMobileSheetOpen(false)}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <div className="props-sheet-body">
            <div className="props-filter-group">
              <span className="props-filter-label">Buy / Rent</span>
              <div className="props-chip-grid">
                {['All', 'Buy', 'Rent'].map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    className="props-chip"
                    data-active={draftFilters.listingType === mode}
                    onClick={() => updateDraft('listingType', mode)}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <div className="props-filter-group">
              <span className="props-filter-label">Location</span>
              <div className="props-select-wrap">
                <select
                  aria-label="Select location"
                  className="props-select"
                  value={draftFilters.location}
                  onChange={(e) => updateDraft('location', e.target.value)}
                >
                  {LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
                <svg
                  className="props-select-chevron"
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

            <div className="props-filter-group">
              <span className="props-filter-label">Property Type</span>
              <div className="props-chip-grid">
                {PROPERTY_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    className="props-chip"
                    data-active={draftFilters.propertyType === type}
                    onClick={() => updateDraft('propertyType', type)}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <PriceRangeSlider
              minValue={draftFilters.minPrice}
              maxValue={draftFilters.maxPrice}
              onMinChange={(val) => updateDraft('minPrice', val)}
              onMaxChange={(val) => updateDraft('maxPrice', val)}
            />

            <div className="props-filter-group">
              <span className="props-filter-label">Bedrooms</span>
              <div className="props-chip-grid">
                {BEDROOM_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className="props-chip"
                    data-active={draftFilters.minBedrooms === opt}
                    onClick={() => updateDraft('minBedrooms', opt)}
                  >
                    {opt === 'Any' ? 'Any' : `${opt}+`}
                  </button>
                ))}
              </div>
            </div>

            <div className="props-filter-group">
              <span className="props-filter-label">Bathrooms</span>
              <div className="props-chip-grid">
                {BATHROOM_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className="props-chip"
                    data-active={draftFilters.minBathrooms === opt}
                    onClick={() => updateDraft('minBathrooms', opt)}
                  >
                    {opt === 'Any' ? 'Any' : `${opt}+`}
                  </button>
                ))}
              </div>
            </div>

            <div className="props-filter-group">
              <span className="props-filter-label">Furnishing Status</span>
              <div className="props-chip-grid">
                {FURNISHING_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className="props-chip"
                    data-active={draftFilters.furnishing === opt}
                    onClick={() => updateDraft('furnishing', opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="props-filter-group">
              <span className="props-filter-label">Property Size (sq ft)</span>
              <div className="props-chip-grid">
                {SIZE_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className="props-chip"
                    data-active={draftFilters.minSize === opt}
                    onClick={() => updateDraft('minSize', opt)}
                  >
                    {opt === 'Any' ? 'Any' : `${Number(opt).toLocaleString()}+`}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="props-sheet-footer">
            <button
              type="button"
              className="props-sheet-reset"
              onClick={handleResetFilters}
            >
              Reset Filters
            </button>
            <button
              type="button"
              className="props-sheet-apply"
              onClick={handleApplyMobileFilters}
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Properties
