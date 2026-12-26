import { motion } from 'framer-motion'
import Service from '../components/Service'

const SERVICES_PAGE_STYLES = `
  .services-page {
    flex: 1 1 auto;
    width: 100%;
    background: #ffffff;
    padding-top: 76px;
    text-align: left;
    overflow-x: clip;
  }
`

const CORE_SERVICES = [
  {
    id: 'commercial-real-estate-consultancy',
    iconType: 'commercial',
    number: '01',
    title: 'Commercial Real Estate Consultancy',
    points: [
      'Commercial property buying and selling',
      'Retail showroom and office space leasing',
      'High-street retail property sourcing',
      'Corporate office space consultancy',
      'Commercial property investment advisory',
    ],
  },
  {
    id: 'residential-real-estate-consultancy',
    iconType: 'residential',
    number: '02',
    title: 'Residential Real Estate Consultancy',
    points: [
      'Residential property buying and selling',
      'Independent houses and villas',
      'Apartments and flats',
      'Residential land and plot sales',
      'Property investment consultancy',
    ],
  },
  {
    id: 'land-plot-development',
    iconType: 'plots',
    number: '03',
    title: 'Land & Plot Development',
    points: [
      'Residential plot sales',
      'Commercial land acquisition',
      'Land sourcing and identification',
      'Joint venture development opportunities',
      'Landowner and developer coordination',
    ],
  },
  {
    id: 'construction-property-development',
    iconType: 'construction',
    number: '04',
    title: 'Construction & Property Development',
    points: [
      'Residential building construction',
      'Commercial building construction',
      'Independent villas and apartments',
      'Property development projects',
      'Renovation and redevelopment',
    ],
  },
  {
    id: 'retail-corporate-property-consultancy',
    iconType: 'advisory',
    number: '05',
    title: 'Retail & Corporate Property Consultancy',
    points: [
      'Retail showroom expansion consultancy',
      'Retail property identification',
      'Corporate office space sourcing',
      'Property acquisition support',
      'Lease negotiation and documentation coordination',
    ],
  },
  {
    id: 'property-management-leasing',
    iconType: 'consultancy',
    number: '06',
    title: 'Property Management & Leasing',
    points: [
      'Residential and commercial leasing',
      'Tenant and landlord coordination',
      'Rental property management',
      'Lease renewal coordination',
      'Property marketing and sales support',
    ],
  },
]

function Services({ onNavigate }) {
  return (
    <main className="services-page">
      <style>{SERVICES_PAGE_STYLES}</style>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      >
        <Service
          eyebrow="Our Services"
          heading="Our Core Services"
          intro="Focused expertise across every stage of property discovery, evaluation, and transaction."
          services={CORE_SERVICES}
          onConsult={() => onNavigate?.('/contact')}
          onExploreProperties={() => onNavigate?.('/properties')}
        />
      </motion.div>
    </main>
  )
}

export default Services
