import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { useState } from 'react'
import { SOUTH_INDIA_REGIONS, SOUTH_INDIA_VIEWBOX } from '../data/southIndiaMap'

const PRESENCE_STYLES = `
  .presence-section {
    width: 100%;
    padding: 36px 0 84px;
    background: #ffffff;
    text-align: left;
  }

  @media (min-width: 1024px) {
    .presence-section {
      padding: 48px 0 104px;
    }
  }

  .presence-container {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
    box-sizing: border-box;
  }

  @media (min-width: 768px) {
    .presence-container {
      padding: 0 32px;
    }
  }

  @media (min-width: 1024px) {
    .presence-container {
      padding: 0 48px;
    }
  }

  .presence-stage {
    display: grid;
    grid-template-columns: 1fr;
    gap: 32px;
    align-items: start;
  }

  .presence-stage[data-has-selection='false'] {
    justify-items: center;
  }

  @media (min-width: 960px) {
    .presence-stage[data-has-selection='true'] {
      grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
      gap: 56px;
      align-items: center;
    }
  }

  /* Left / Centered Map Column */
  .presence-map-col {
    width: 100%;
    max-width: 520px;
    margin: 0 auto;
    order: 1;
  }

  @media (min-width: 960px) {
    .presence-map-col {
      order: 1;
      max-width: 500px;
    }
  }

  .presence-map-prompt {
    margin: 0 0 12px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.82rem;
    font-weight: 500;
    color: #64748b;
    text-align: center;
  }

  .presence-svg-stage {
    position: relative;
    width: 100%;
    margin: 0 auto;
  }

  .presence-svg {
    width: 100%;
    height: auto;
    display: block;
    overflow: visible;
  }

  .presence-region-group {
    cursor: pointer;
    outline: none;
  }

  .presence-region-path {
    transition: fill-opacity 0.25s ease, stroke 0.25s ease, stroke-width 0.25s ease,
      filter 0.28s ease;
  }

  .presence-region-group:hover .presence-region-path,
  .presence-region-group:focus-visible .presence-region-path {
    fill-opacity: 0.88;
    filter: drop-shadow(0 6px 14px rgba(15, 23, 42, 0.12));
  }

  .presence-region-group[data-selected='true'] .presence-region-path {
    fill-opacity: 0.96;
    stroke: #0f172a;
    stroke-width: 1.65;
    filter: drop-shadow(0 10px 22px rgba(15, 23, 42, 0.16));
  }

  .presence-state-label {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.03em;
    fill: #0f172a;
    fill-opacity: 0.72;
    pointer-events: none;
    user-select: none;
    transition: fill-opacity 0.25s ease, fill 0.25s ease;
  }

  .presence-region-group[data-selected='true'] .presence-state-label {
    fill: #ffffff;
    fill-opacity: 0.96;
    text-shadow: 0 1px 2px rgba(15, 23, 42, 0.35);
  }

  .presence-enclave-group {
    cursor: pointer;
    outline: none;
  }

  .presence-enclave-ring {
    transition: transform 0.25s ease;
    transform-box: fill-box;
    transform-origin: center;
  }

  .presence-enclave-group:hover .presence-enclave-ring,
  .presence-enclave-group:focus-visible .presence-enclave-ring,
  .presence-enclave-group[data-selected='true'] .presence-enclave-ring {
    transform: scale(1.25);
  }

  .presence-enclave-label {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 10px;
    font-weight: 600;
    fill: #334155;
    pointer-events: none;
    user-select: none;
  }

  .presence-capital-label {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 10.5px;
    font-weight: 600;
    fill: #ffffff;
    pointer-events: none;
    user-select: none;
  }

  .presence-selector-bar {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 6px;
    margin-top: 16px;
    padding-top: 16px;
    border-top: 1px solid rgba(15, 23, 42, 0.06);
  }

  .presence-selector-btn {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 6px 12px;
    border-radius: 999px;
    border: 1px solid rgba(15, 23, 42, 0.1);
    background: #ffffff;
    color: #475569;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.75rem;
    font-weight: 500;
    cursor: pointer;
    transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease,
      transform 0.2s ease, box-shadow 0.2s ease;
  }

  .presence-selector-btn:hover {
    border-color: rgba(15, 23, 42, 0.3);
    color: #0f172a;
    transform: translateY(-1px);
  }

  .presence-selector-btn:focus-visible {
    outline: 2px solid #0f172a;
    outline-offset: 2px;
  }

  .presence-selector-btn[data-selected='true'] {
    background: #0f172a;
    border-color: #0f172a;
    color: #ffffff;
    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.14);
  }

  .presence-selector-dot {
    width: 8px;
    height: 8px;
    border-radius: 999px;
    flex-shrink: 0;
  }

  /* Right Panel: Selected State Information & Icon Landmarks */
  .presence-info-col {
    width: 100%;
    order: 2;
  }

  .presence-info-top {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 12px;
  }

  .presence-meta-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  .presence-meta-dot {
    width: 10px;
    height: 10px;
    border-radius: 999px;
    flex-shrink: 0;
  }

  .presence-meta-text {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #8c6d3f;
  }

  .presence-reset-btn {
    padding: 5px 12px;
    border-radius: 999px;
    border: 1px solid rgba(15, 23, 42, 0.12);
    background: #ffffff;
    color: #475569;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.74rem;
    font-weight: 500;
    cursor: pointer;
    transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
  }

  .presence-reset-btn:hover {
    border-color: rgba(15, 23, 42, 0.3);
    color: #0f172a;
    background: #f8fafc;
  }

  .presence-reset-btn:focus-visible {
    outline: 2px solid #0f172a;
    outline-offset: 2px;
  }

  .presence-state-heading-row {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    gap: 14px;
  }

  .presence-heading-skyline {
    height: 44px;
    width: auto;
    flex-shrink: 0;
    margin-bottom: 2px;
  }

  .presence-state-heading {
    margin: 0;
    font-family: var(--heading, 'Cormorant Garamond', Georgia, serif);
    font-size: clamp(2.15rem, 3.4vw, 2.9rem);
    font-weight: 600;
    line-height: 1.06;
    letter-spacing: -0.01em;
    color: #0a0a0a;
  }

  .presence-state-intro {
    margin: 12px 0 26px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.95rem;
    line-height: 1.7;
    color: #475569;
  }

  .presence-landmarks-title {
    margin: 0 0 14px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #64748b;
  }

  .presence-landmarks-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 18px;
  }

  @media (min-width: 580px) {
    .presence-landmarks-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 18px;
    }
  }

  .presence-landmark-card {
    display: flex;
    flex-direction: column;
    background: #ffffff;
    border: 1px solid rgba(15, 23, 42, 0.08);
    border-radius: 14px;
    overflow: hidden;
    transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1),
      box-shadow 0.26s ease, border-color 0.26s ease;
  }

  .presence-landmark-card:hover {
    transform: translateY(-3px);
    border-color: rgba(15, 23, 42, 0.15);
    box-shadow: 0 14px 32px -10px rgba(15, 23, 42, 0.1);
  }

  .presence-landmark-media {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    background: #f1f5f9;
  }

  .presence-landmark-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .presence-landmark-card:hover .presence-landmark-img {
    transform: scale(1.04);
  }

  .presence-landmark-body {
    padding: 15px 16px 17px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    flex: 1 1 auto;
  }

  .presence-landmark-icon-box {
    width: 44px;
    height: 44px;
    border-radius: 11px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    border: 1px solid rgba(15, 23, 42, 0.07);
    background: #f8fafc;
  }

  .presence-landmark-content {
    flex: 1 1 auto;
    min-width: 0;
  }

  .presence-landmark-header {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 4px;
  }

  .presence-landmark-name {
    margin: 0;
    font-family: var(--heading, 'Cormorant Garamond', Georgia, serif);
    font-size: 1.32rem;
    font-weight: 600;
    line-height: 1.18;
    color: #0a0a0a;
  }

  .presence-landmark-loc {
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #8c6d3f;
  }

  .presence-landmark-desc {
    margin: 0;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.87rem;
    line-height: 1.6;
    color: #475569;
  }

  @media (prefers-reduced-motion: reduce) {
    .presence-landmark-card,
    .presence-region-path,
    .presence-state-label,
    .presence-enclave-ring,
    .presence-selector-btn {
      transition: none;
    }
  }
`

function estimatePillWidth(text) {
  return Math.max(58, text.length * 6.5 + 18)
}

function SkylineIllustration({ regionId }) {
  const renderSkyline = () => {
    switch (regionId) {
      case 'karnataka':
        return (
          <>
            {/* Hampi Stone Chariot */}
            <rect x="10" y="29" width="28" height="15" fill="#d97706" />
            <path d="M15 29l3-10h12l3 10H15Z" fill="#b45309" />
            <circle cx="17" cy="44" r="3.5" fill="#78350f" stroke="#fde68a" strokeWidth="1" />
            <circle cx="31" cy="44" r="3.5" fill="#78350f" stroke="#fde68a" strokeWidth="1" />

            {/* Garden City Trees */}
            <circle cx="48" cy="42" r="5" fill="#15803d" />
            <circle cx="54" cy="43" r="4" fill="#22c55e" />

            {/* Vidhana Soudha (Bengaluru) */}
            <rect x="64" y="23" width="66" height="24" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="0.6" />
            <rect x="85" y="16" width="24" height="31" fill="#e2e8f0" />
            <path d="M89 16c0-5 4-9 8-9s8 4 8 9H89Z" fill="#94a3b8" />
            <line x1="97" y1="4" x2="97" y2="7" stroke="#64748b" strokeWidth="1.2" />
            <rect x="69" y="28" width="3" height="14" fill="#94a3b8" />
            <rect x="75" y="28" width="3" height="14" fill="#94a3b8" />
            <rect x="116" y="28" width="3" height="14" fill="#94a3b8" />
            <rect x="122" y="28" width="3" height="14" fill="#94a3b8" />
            <path d="M93 47v-8a4 4 0 0 1 8 0v8" fill="#475569" />

            {/* Mysore Palace */}
            <rect x="142" y="22" width="68" height="25" fill="#f59e0b" />
            <rect x="164" y="17" width="24" height="30" fill="#d97706" />
            <path d="M146 22c0-3 2.5-5 4.5-5s4.5 2 4.5 5h-9Z" fill="#b91c1c" />
            <path d="M197 22c0-3 2.5-5 4.5-5s4.5 2 4.5 5h-9Z" fill="#b91c1c" />
            <path d="M167 17c0-5 4-8 9-8s9 3 9 8h-18Z" fill="#991b1b" />
            <line x1="176" y1="5" x2="176" y2="9" stroke="#fbbf24" strokeWidth="1.3" />
            <path d="M170 47v-10a6 6 0 0 1 12 0v10" fill="#78350f" />
            <rect x="147" y="29" width="5" height="8" rx="2.5" fill="#fef3c7" fillOpacity="0.7" />
            <rect x="199" y="29" width="5" height="8" rx="2.5" fill="#fef3c7" fillOpacity="0.7" />

            {/* Bengaluru Modern Tech Tower */}
            <rect x="224" y="14" width="28" height="33" rx="2" fill="#38bdf8" fillOpacity="0.28" stroke="#0284c7" strokeWidth="0.9" />
            <line x1="229" y1="20" x2="247" y2="20" stroke="#0284c7" strokeWidth="0.8" />
            <line x1="229" y1="26" x2="247" y2="26" stroke="#0284c7" strokeWidth="0.8" />
            <line x1="229" y1="32" x2="247" y2="32" stroke="#0284c7" strokeWidth="0.8" />
            <line x1="229" y1="38" x2="247" y2="38" stroke="#0284c7" strokeWidth="0.8" />

            {/* Western Ghats Hills */}
            <path d="M260 47l14-18 11 11 10-14 15 21H260Z" fill="#4e7a66" fillOpacity="0.75" />
          </>
        )

      case 'kerala':
        return (
          <>
            {/* Coconut Palms Left */}
            <path d="M18 47c1-8 3-14 6-18" stroke="#78350f" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M24 29c-5-2-9 0-11 3M24 29c4-3 9-2 11 1M24 29c-3-5-6-6-9-4M24 29c3-5 6-5 8-3" stroke="#16a34a" strokeWidth="1.4" strokeLinecap="round" />

            {/* Traditional Kerala Nalukettu Sloped Roof */}
            <rect x="44" y="31" width="44" height="16" fill="#fef3c7" stroke="#d97706" strokeWidth="0.6" />
            <path d="M38 31l12-12h32l12 12H38Z" fill="#b45309" />
            <path d="M46 19l8-6h24l8 6H46Z" fill="#92400e" />
            <rect x="61" y="36" width="10" height="11" fill="#78350f" />

            {/* Chinese Fishing Nets (Kochi) */}
            <path d="M104 47l14-24 14 12" stroke="#475569" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M118 23l18 14-16 2-2-16Z" fill="#94a3b8" fillOpacity="0.35" stroke="#64748b" strokeWidth="0.9" />

            {/* Kettuvallam Houseboat on Backwaters */}
            <path d="M148 41h46l-5 6h-36l-5-6Z" fill="#78350f" />
            <path d="M155 41c2-9 9-13 16-13s14 4 16 13H155Z" fill="#d97706" />
            <rect x="163" y="33" width="6" height="5" rx="1" fill="#fef3c7" />
            <rect x="173" y="33" width="6" height="5" rx="1" fill="#fef3c7" />
            <path d="M144 47c6-2 12-2 18 0s12 2 18 0 12-2 18 0" stroke="#0284c7" strokeWidth="1.4" strokeLinecap="round" />

            {/* Padmanabhaswamy Temple Gopuram */}
            <path d="M214 47l4-14h22l4 14H214Z" fill="#d97706" />
            <path d="M218 33l3-10h16l3 10h-22Z" fill="#f59e0b" />
            <path d="M222 23l2-8h10l2 8h-14Z" fill="#fbbf24" />
            <line x1="229" y1="10" x2="229" y2="15" stroke="#b45309" strokeWidth="1.4" />
            <path d="M225 47v-7a4 4 0 0 1 8 0v7" fill="#78350f" />

            {/* Munnar Tea Hills & Palms Right */}
            <path d="M254 47c6-12 16-18 26-14 8 3 14 8 22 14H254Z" fill="#2e6f73" fillOpacity="0.8" />
            <path d="M300 47v-12" stroke="#78350f" strokeWidth="1.5" />
            <path d="M300 35c-4-2-7-1-8 2M300 35c4-2 7-1 8 2" stroke="#16a34a" strokeWidth="1.4" strokeLinecap="round" />
          </>
        )

      case 'andhra-pradesh':
        return (
          <>
            {/* Eastern Ghats Hills (Araku) */}
            <path d="M10 47l18-21 13 13 11-16 18 24H10Z" fill="#5b7396" fillOpacity="0.7" />

            {/* Amaravati Buddhist Stupa */}
            <rect x="78" y="37" width="44" height="10" fill="#e2e8f0" />
            <path d="M84 37c0-11 7-18 16-18s16 7 16 18H84Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.8" />
            <rect x="96" y="13" width="8" height="6" fill="#cbd5e1" />
            <path d="M95 47v-7a5 5 0 0 1 10 0v7" fill="#64748b" />

            {/* Tirumala Venkateswara Temple Golden Vimana */}
            <rect x="136" y="31" width="46" height="16" fill="#f59e0b" />
            <path d="M142 31l5-12h24l5 12h-34Z" fill="#d97706" />
            <path d="M149 19l4-8h12l4 8h-20Z" fill="#fbbf24" />
            <circle cx="159" cy="8" r="2.5" fill="#f59e0b" />
            <path d="M154 47v-8a5 5 0 0 1 10 0v8" fill="#78350f" />

            {/* Foliage */}
            <circle cx="192" cy="43" r="4.5" fill="#16a34a" />
            <circle cx="198" cy="44" r="3.5" fill="#22c55e" />

            {/* Visakhapatnam Coastal Lighthouse & Harbor */}
            <path d="M210 47l3-27h7l3 27h-13Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.7" />
            <rect x="212" y="27" width="9" height="5" fill="#dc2626" />
            <rect x="211.5" y="16" width="10" height="4" rx="1" fill="#1e293b" />
            <path d="M211.5 16l5-4 5 4h-10Z" fill="#dc2626" />

            {/* Modern Port / Amaravati Civic Building */}
            <rect x="238" y="25" width="56" height="22" fill="#cbd5e1" />
            <path d="M248 25c4-7 12-10 18-10s14 3 18 10h-36Z" fill="#64748b" />
            <rect x="245" y="31" width="6" height="8" rx="1" fill="#f8fafc" />
            <rect x="263" y="31" width="6" height="8" rx="1" fill="#f8fafc" />
            <rect x="281" y="31" width="6" height="8" rx="1" fill="#f8fafc" />

            {/* Palm Accent */}
            <path d="M304 47v-10" stroke="#65a30d" strokeWidth="1.4" />
            <path d="M304 37c-3-2-6-1-7 1M304 37c3-2 6-1 7 1" stroke="#16a34a" strokeWidth="1.3" strokeLinecap="round" />
          </>
        )

      case 'telangana':
        return (
          <>
            {/* Kakatiya Kala Thoranam (Warangal Stone Arch) */}
            <rect x="12" y="25" width="5" height="22" fill="#b45309" />
            <rect x="41" y="25" width="5" height="22" fill="#b45309" />
            <rect x="8" y="21" width="42" height="4.5" rx="1" fill="#d97706" />
            <path d="M17 25c3 4 19 4 24 0" stroke="#92400e" strokeWidth="1.4" />

            {/* Golconda Fort Citadel */}
            <rect x="62" y="27" width="54" height="20" fill="#a8a29e" />
            <path d="M62 27h6v-4h6v4h6v-4h6v4h6v-4h6v4h6v-4h6v4h6" fill="#78716c" />
            <rect x="75" y="17" width="28" height="10" fill="#d6d3d1" />
            <path d="M84 47v-9a5 5 0 0 1 10 0v9" fill="#57534e" />

            {/* Charminar (Hyderabad) */}
            <rect x="132" y="25" width="46" height="22" fill="#e7e5e4" stroke="#a8a29e" strokeWidth="0.6" />
            {/* 4 Minarets */}
            <rect x="130" y="12" width="6" height="35" fill="#d6d3d1" />
            <path d="M130 12c0-2 1.5-4 3-4s3 2 3 4h-6Z" fill="#a8a29e" />
            <rect x="174" y="12" width="6" height="35" fill="#d6d3d1" />
            <path d="M174 12c0-2 1.5-4 3-4s3 2 3 4h-6Z" fill="#a8a29e" />
            <rect x="142" y="15" width="5" height="10" fill="#cbd5e1" />
            <rect x="163" y="15" width="5" height="10" fill="#cbd5e1" />
            <path d="M147 47v-12a8 8 0 0 1 16 0v12" fill="#78716c" />

            {/* Qutb Shahi Tomb Dome */}
            <rect x="194" y="29" width="32" height="18" fill="#cbd5e1" />
            <path d="M198 29c0-7 5-12 12-12s12 5 12 12h-24Z" fill="#94a3b8" />
            <path d="M206 47v-8a4 4 0 0 1 8 0v8" fill="#475569" />

            {/* HITEC City Modern Glass Skyline */}
            <rect x="240" y="14" width="24" height="33" rx="2" fill="#0284c7" fillOpacity="0.22" stroke="#0369a1" strokeWidth="0.9" />
            <rect x="268" y="20" width="22" height="27" rx="2" fill="#0ea5e9" fillOpacity="0.2" stroke="#0284c7" strokeWidth="0.9" />
            <line x1="244" y1="21" x2="260" y2="21" stroke="#0369a1" strokeWidth="0.8" />
            <line x1="244" y1="28" x2="260" y2="28" stroke="#0369a1" strokeWidth="0.8" />
            <line x1="244" y1="35" x2="260" y2="35" stroke="#0369a1" strokeWidth="0.8" />

            {/* Garden Tree */}
            <circle cx="301" cy="42" r="5" fill="#16a34a" />
          </>
        )

      case 'puducherry':
        return (
          <>
            {/* Coastal Palms Left */}
            <path d="M18 47v-11" stroke="#78350f" strokeWidth="1.5" />
            <path d="M18 36c-4-2-7-1-8 2M18 36c4-2 7-1 8 2" stroke="#16a34a" strokeWidth="1.3" strokeLinecap="round" />

            {/* Mustard-Yellow French Colonial Villa (White Town) */}
            <rect x="34" y="24" width="54" height="23" fill="#facc15" />
            <path d="M31 24l5-6h50l5 6H31Z" fill="#dc2626" />
            <rect x="41" y="29" width="6" height="9" rx="3" fill="#ffffff" stroke="#a16207" strokeWidth="0.7" />
            <rect x="58" y="29" width="6" height="9" rx="3" fill="#ffffff" stroke="#a16207" strokeWidth="0.7" />
            <rect x="75" y="29" width="6" height="9" rx="3" fill="#ffffff" stroke="#a16207" strokeWidth="0.7" />
            <path d="M57 47v-7a4 4 0 0 1 8 0v7" fill="#78350f" />

            {/* Aayi Mandapam (Greco-Roman White Monument) */}
            <rect x="102" y="23" width="38" height="24" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.7" />
            <path d="M100 23l21-9 21 9h-42Z" fill="#e2e8f0" />
            <rect x="107" y="27" width="3" height="17" fill="#cbd5e1" />
            <rect x="132" y="27" width="3" height="17" fill="#cbd5e1" />
            <path d="M116 47v-11a5 5 0 0 1 10 0v11" fill="#64748b" />

            {/* Matrimandir Golden Sphere (Auroville) */}
            <circle cx="176" cy="30" r="14" fill="#f59e0b" />
            <circle cx="176" cy="30" r="14" stroke="#b45309" strokeWidth="0.8" />
            <path d="M163 26h26M162 31h28M165 36h22" stroke="#fde68a" strokeWidth="0.9" />
            <rect x="166" y="43" width="20" height="4" fill="#d97706" />

            {/* Promenade Coastal Lighthouse */}
            <path d="M210 47l3-28h7l3 28h-13Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.7" />
            <rect x="212" y="27" width="9" height="5" fill="#8d5b72" />
            <rect x="211.5" y="15" width="10" height="4" rx="1" fill="#1e293b" />
            <path d="M211.5 15l5-4 5 4h-10Z" fill="#8d5b72" />

            {/* Manakula Vinayagar Temple Spire */}
            <rect x="240" y="31" width="38" height="16" fill="#fed7aa" />
            <path d="M248 31l5-13h12l5 13h-22Z" fill="#f59e0b" />
            <line x1="259" y1="13" x2="259" y2="18" stroke="#b45309" strokeWidth="1.3" />
            <path d="M254 47v-8a5 5 0 0 1 10 0v8" fill="#9a3412" />

            {/* Coastal Palms Right */}
            <circle cx="294" cy="42" r="4.5" fill="#16a34a" />
            <circle cx="301" cy="43" r="3.5" fill="#22c55e" />
          </>
        )

      case 'tamil-nadu':
      default:
        return (
          <>
            {/* 1. White Classical Colonial Building + Clock Tower */}
            <rect x="8" y="25" width="48" height="22" fill="#e2e8f0" />
            <rect x="8" y="25" width="24" height="22" fill="#f1f5f9" />
            <rect x="25" y="11" width="14" height="36" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.6" />
            <path d="M25 11l7-6 7 6H25Z" fill="#94a3b8" />
            <circle cx="32" cy="18" r="3" fill="#ffffff" stroke="#64748b" strokeWidth="0.8" />
            <path d="M32 16.5v1.5l1 1" stroke="#334155" strokeWidth="0.8" strokeLinecap="round" />
            <rect x="12" y="30" width="3" height="5" rx="1.5" fill="#94a3b8" />
            <rect x="18" y="30" width="3" height="5" rx="1.5" fill="#94a3b8" />
            <rect x="43" y="30" width="3" height="5" rx="1.5" fill="#94a3b8" />
            <rect x="49" y="30" width="3" height="5" rx="1.5" fill="#94a3b8" />
            <path d="M29 47v-7a3 3 0 0 1 6 0v7" fill="#64748b" />

            {/* Palm Accent Left */}
            <path d="M62 47v-9" stroke="#65a30d" strokeWidth="1.4" />
            <path d="M62 38c-3-2-6-1-7 1M62 38c3-2 6-1 7 1M62 38c-2-4-4-4-5-3M62 38c2-4 4-4 5-3" stroke="#16a34a" strokeWidth="1.3" strokeLinecap="round" />

            {/* 2. Red & White Striped Lighthouse */}
            <path d="M75 47l2.5-30h7l2.5 30H75Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.6" />
            <path d="M76.8 25h8.4l.4 5h-9.2l.4-5Z" fill="#dc2626" />
            <path d="M75.9 36h10.2l.4 5h-11l.4-5Z" fill="#dc2626" />
            <rect x="76.5" y="12" width="9" height="5" rx="1" fill="#1e293b" />
            <path d="M76.5 12l4.5-4 4.5 4h-9Z" fill="#dc2626" />

            {/* 3. Golden Dravidian Temple Gopuram */}
            <path d="M97 47l3-12h18l3 12H97Z" fill="#d97706" />
            <path d="M100 35l2.5-9h13l2.5 9H100Z" fill="#f59e0b" />
            <path d="M102.5 26l2-8h9l2 8h-13Z" fill="#d97706" />
            <path d="M105 18l1.5-5h5l1.5 5h-8Z" fill="#fbbf24" />
            <line x1="109" y1="9" x2="109" y2="13" stroke="#b45309" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M106 47v-6a3 3 0 0 1 6 0v6" fill="#78350f" />

            {/* Foliage */}
            <circle cx="126" cy="43" r="4.5" fill="#16a34a" />
            <circle cx="131" cy="44" r="3.5" fill="#22c55e" />

            {/* 4. Crimson Indo-Saracenic Palace Facade */}
            <rect x="137" y="21" width="46" height="26" fill="#dc2626" />
            <rect x="150" y="17" width="20" height="30" fill="#b91c1c" />
            <path d="M139 21c0-3 2.5-5 4.5-5s4.5 2 4.5 5h-9Z" fill="#991b1b" />
            <path d="M172 21c0-3 2.5-5 4.5-5s4.5 2 4.5 5h-9Z" fill="#991b1b" />
            <path d="M153 17c0-4 3.5-7 7-7s7 3 7 7h-14Z" fill="#991b1b" />
            <path d="M154 47v-11a6 6 0 0 1 12 0v11" fill="#7f1d1d" />
            <rect x="141" y="27" width="4" height="7" rx="2" fill="#fecaca" fillOpacity="0.55" />
            <rect x="175" y="27" width="4" height="7" rx="2" fill="#fecaca" fillOpacity="0.55" />

            {/* 5. Brick-Red Victorian Clock Tower */}
            <rect x="193" y="27" width="42" height="20" fill="#c2410c" />
            <rect x="206" y="13" width="16" height="34" fill="#ea580c" />
            <path d="M206 13l8-9 8 9h-16Z" fill="#f8fafc" stroke="#9a3412" strokeWidth="0.7" />
            <circle cx="214" cy="21" r="3.4" fill="#ffffff" stroke="#7c2d12" strokeWidth="0.8" />
            <path d="M214 19.5v1.5l1.2.8" stroke="#1e293b" strokeWidth="0.8" strokeLinecap="round" />
            <rect x="197" y="32" width="4" height="6" rx="1" fill="#fed7aa" fillOpacity="0.65" />
            <rect x="227" y="32" width="4" height="6" rx="1" fill="#fed7aa" fillOpacity="0.65" />
            <path d="M211 47v-7a3 3 0 0 1 6 0v7" fill="#7c2d12" />

            {/* Foliage Right */}
            <circle cx="242" cy="43" r="4" fill="#15803d" />

            {/* 6. Stone Memorial Arch */}
            <rect x="252" y="29" width="42" height="18" fill="#cbd5e1" />
            <rect x="263" y="23" width="20" height="24" fill="#e2e8f0" />
            <path d="M267 47v-10a6 6 0 0 1 12 0v10" fill="#475569" />
            <rect x="266" y="25" width="14" height="2.5" fill="#94a3b8" />

            {/* Palm Accent Right */}
            <path d="M304 47v-9" stroke="#65a30d" strokeWidth="1.4" />
            <path d="M304 38c-3-2-6-1-7 1M304 38c3-2 6-1 7 1M304 38c-2-4-4-4-5-3M304 38c2-4 4-4 5-3" stroke="#16a34a" strokeWidth="1.3" strokeLinecap="round" />
          </>
        )
    }
  }

  return (
    <svg
      viewBox="0 0 320 52"
      className="presence-heading-skyline"
      fill="none"
      aria-hidden="true"
    >
      {/* Architectural Baseline */}
      <rect x="2" y="47" width="316" height="3" rx="1.5" fill="#1e293b" />
      {renderSkyline()}
    </svg>
  )
}

function Presence({ initialRegionId = null }) {
  const [selectedId, setSelectedId] = useState(initialRegionId)

  const selectedRegion =
    SOUTH_INDIA_REGIONS.find((region) => region.id === selectedId) ?? null

  const stateRegions = SOUTH_INDIA_REGIONS.filter((region) => !region.isEnclave)
  const enclaveRegion = SOUTH_INDIA_REGIONS.find((region) => region.isEnclave)

  const handleKeyActivate = (event, id) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      setSelectedId(id)
    }
  }

  return (
    <section className="presence-section" aria-label="South India Interactive Map">
      <style>{PRESENCE_STYLES}</style>

      <div className="presence-container">
        <LayoutGroup>
          <div
            className="presence-stage"
            data-has-selection={Boolean(selectedRegion)}
          >
            {/* Left / Centered Map Column */}
            <motion.div
              layout
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="presence-map-col"
            >
              {!selectedRegion && (
                <p className="presence-map-prompt">
                  Select any state or union territory to explore its landmarks
                </p>
              )}

              <div className="presence-svg-stage">
                <svg
                  viewBox={SOUTH_INDIA_VIEWBOX}
                  className="presence-svg"
                  role="img"
                  aria-label="Interactive geographical map of South India featuring Tamil Nadu, Karnataka, Kerala, Andhra Pradesh, Telangana, and Puducherry"
                >
                  <defs>
                    <filter
                      id="presence-pill-shadow"
                      x="-20%"
                      y="-20%"
                      width="140%"
                      height="150%"
                    >
                      <feDropShadow
                        dx="0"
                        dy="2"
                        stdDeviation="2.5"
                        floodColor="#0f172a"
                        floodOpacity="0.14"
                      />
                    </filter>
                  </defs>

                  {/* Mainland States */}
                  {stateRegions.map((region) => {
                    const isSelected = selectedRegion?.id === region.id
                    return (
                      <g
                        key={region.id}
                        className="presence-region-group"
                        data-selected={isSelected}
                        role="button"
                        tabIndex={0}
                        aria-label={`Select ${region.name}`}
                        aria-pressed={isSelected}
                        onClick={() => setSelectedId(region.id)}
                        onKeyDown={(e) => handleKeyActivate(e, region.id)}
                      >
                        <path
                          d={region.path}
                          fill={region.color}
                          fillOpacity={
                            isSelected ? 0.96 : selectedRegion ? 0.48 : 0.72
                          }
                          stroke="#ffffff"
                          strokeWidth={1.25}
                          strokeLinejoin="round"
                          className="presence-region-path"
                        />
                        <text
                          x={region.labelPos.x}
                          y={region.labelPos.y}
                          textAnchor="middle"
                          className="presence-state-label"
                        >
                          {region.name}
                        </text>
                      </g>
                    )
                  })}

                  {/* Puducherry (Union Territory) */}
                  {enclaveRegion && (
                    <g
                      className="presence-enclave-group"
                      data-selected={selectedRegion?.id === enclaveRegion.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${enclaveRegion.name}`}
                      aria-pressed={selectedRegion?.id === enclaveRegion.id}
                      onClick={() => setSelectedId(enclaveRegion.id)}
                      onKeyDown={(e) => handleKeyActivate(e, enclaveRegion.id)}
                    >
                      <path
                        d={enclaveRegion.path}
                        fill={enclaveRegion.color}
                        fillOpacity={
                          selectedRegion?.id === enclaveRegion.id ? 0.96 : 0.72
                        }
                        stroke="#ffffff"
                        strokeWidth={0.8}
                      />
                      <circle
                        cx={enclaveRegion.enclavePos.x}
                        cy={enclaveRegion.enclavePos.y}
                        r={18}
                        fill="transparent"
                      />
                      <circle
                        cx={enclaveRegion.enclavePos.x}
                        cy={enclaveRegion.enclavePos.y}
                        r={9}
                        fill={enclaveRegion.color}
                        fillOpacity={0.24}
                        className="presence-enclave-ring"
                      />
                      <circle
                        cx={enclaveRegion.enclavePos.x}
                        cy={enclaveRegion.enclavePos.y}
                        r={4.5}
                        fill={enclaveRegion.color}
                        stroke={
                          selectedRegion?.id === enclaveRegion.id
                            ? '#0f172a'
                            : '#ffffff'
                        }
                        strokeWidth={1.6}
                      />
                      {selectedRegion?.id !== enclaveRegion.id && (
                        <text
                          x={enclaveRegion.enclavePos.x + 12}
                          y={enclaveRegion.enclavePos.y + 3.5}
                          textAnchor="start"
                          className="presence-enclave-label"
                        >
                          Puducherry
                        </text>
                      )}
                    </g>
                  )}

                  {/* Selected Region Capital Marker */}
                  <AnimatePresence mode="wait">
                    {selectedRegion && (
                      <motion.g
                        key={selectedRegion.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        style={{ pointerEvents: 'none' }}
                      >
                        {(() => {
                          const cap = selectedRegion.capital
                          const capText = `★ ${cap.name}`
                          const pillW = estimatePillWidth(capText) + 4
                          const pillH = 22
                          const labelX = cap.x + cap.labelDx
                          const labelY = cap.y + cap.labelDy
                          const rectX = cap.anchor === 'end' ? labelX - pillW : labelX
                          const rectY = labelY - pillH / 2
                          const textX = rectX + pillW / 2

                          return (
                            <g>
                              <line
                                x1={cap.x}
                                y1={cap.y}
                                x2={labelX}
                                y2={labelY}
                                stroke="#8c6d3f"
                                strokeOpacity={0.75}
                                strokeWidth={1.1}
                              />
                              <circle
                                cx={cap.x}
                                cy={cap.y}
                                r={9.5}
                                fill="#8c6d3f"
                                fillOpacity={0.22}
                              />
                              <circle
                                cx={cap.x}
                                cy={cap.y}
                                r={4.6}
                                fill="#8c6d3f"
                                stroke="#ffffff"
                                strokeWidth={1.6}
                              />
                              <rect
                                x={rectX}
                                y={rectY}
                                width={pillW}
                                height={pillH}
                                rx={6}
                                fill="#0f172a"
                                filter="url(#presence-pill-shadow)"
                              />
                              <text
                                x={textX}
                                y={labelY + 3.6}
                                textAnchor="middle"
                                className="presence-capital-label"
                              >
                                {capText}
                              </text>
                            </g>
                          )
                        })()}
                      </motion.g>
                    )}
                  </AnimatePresence>
                </svg>
              </div>

              {/* Quick Region Selector Pills */}
              <div
                className="presence-selector-bar"
                role="group"
                aria-label="South India regions"
              >
                {SOUTH_INDIA_REGIONS.map((region) => {
                  const isSelected = selectedRegion?.id === region.id
                  return (
                    <button
                      key={region.id}
                      type="button"
                      className="presence-selector-btn"
                      data-selected={isSelected}
                      aria-pressed={isSelected}
                      onClick={() => setSelectedId(region.id)}
                    >
                      <span
                        className="presence-selector-dot"
                        style={{ backgroundColor: region.color }}
                        aria-hidden="true"
                      />
                      <span>{region.name}</span>
                    </button>
                  )
                })}
              </div>
            </motion.div>

            {/* Right Side: Selected State Details & Icon-Based Landmarks */}
            <AnimatePresence mode="wait">
              {selectedRegion && (
                <motion.aside
                  key={selectedRegion.id}
                  className="presence-info-col"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  aria-label={`${selectedRegion.name} details`}
                >
                  <div className="presence-info-top">
                    <div className="presence-meta-badge">
                      <span
                        className="presence-meta-dot"
                        style={{ backgroundColor: selectedRegion.color }}
                        aria-hidden="true"
                      />
                      <span className="presence-meta-text">
                        {selectedRegion.type} &bull; Capital: {selectedRegion.capital.name}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="presence-reset-btn"
                      onClick={() => setSelectedId(null)}
                    >
                      All Regions
                    </button>
                  </div>

                  <div className="presence-state-heading-row">
                    <h2 className="presence-state-heading">{selectedRegion.name}</h2>
                    <SkylineIllustration regionId={selectedRegion.id} />
                  </div>
                  <p className="presence-state-intro">{selectedRegion.summary}</p>

                  <h3 className="presence-landmarks-title">
                    Iconic Buildings &amp; Landmarks
                  </h3>
                  <div className="presence-landmarks-grid">
                    {selectedRegion.landmarks.map((place) => (
                      <article key={place.name} className="presence-landmark-card">
                        <div className="presence-landmark-media">
                          <img
                            src={place.image}
                            alt={`${place.name}, ${place.location}`}
                            className="presence-landmark-img"
                            loading="lazy"
                          />
                        </div>
                        <div className="presence-landmark-body">
                          <span className="presence-landmark-loc">{place.location}</span>
                          <h4 className="presence-landmark-name">{place.name}</h4>
                          <p className="presence-landmark-desc">{place.description}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </motion.aside>
              )}
            </AnimatePresence>
          </div>
        </LayoutGroup>
      </div>
    </section>
  )
}

export default Presence
