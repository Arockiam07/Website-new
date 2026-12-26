import { motion } from 'framer-motion'
import aboutVideo from '../assets/Abouts/About.mp4'
import About from '../components/About'

const ABOUT_PAGE_STYLES = `
  .abouts-page {
    flex: 1 1 auto;
    width: 100%;
    background: #ffffff;
    padding-top: 76px;
    text-align: left;
    overflow-x: clip;
  }

  .abouts-header {
    border-bottom: 1px solid rgba(15, 23, 42, 0.08);
    background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
  }

  .abouts-header-inner {
    width: 100%;
    max-width: 1280px;
    margin: 0 auto;
    padding: 36px 20px 30px;
  }

  @media (min-width: 768px) {
    .abouts-header-inner {
      padding: 52px 32px 40px;
    }
  }

  @media (min-width: 1024px) {
    .abouts-header-inner {
      padding: 64px 48px 46px;
    }
  }

  .abouts-eyebrow {
    display: inline-block;
    margin-bottom: 6px;
    font-family: var(--sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    font-size: 0.65rem;
    font-weight: 600;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #64748b;
  }

  .abouts-title {
    margin: 0;
    font-family: var(--heading, 'Cormorant Garamond', Georgia, serif);
    font-size: clamp(2rem, 3.6vw, 3rem);
    font-weight: 600;
    line-height: 1.1;
    color: #0a0a0a;
  }
`

const PROFILE_ITEMS = [
  {
    label: 'Founder',
    value: 'Nixon Arockiam',
  },
  {
    label: 'Region Served',
    value: 'South India',
  },
  {
    label: 'Specialisation',
    fullWidth: true,
    description:
      'Residential and commercial real estate consultancy, property sales, plot sales, and strategic property solutions.',
  },
]

const VISION_AND_MISSION = [
  {
    tag: 'Vision',
    title: 'Our Vision',
    description:
      'To become a trusted and leading name in real estate and property development across South India by creating valuable opportunities, developing quality spaces, and building lasting relationships.',
    secondary:
      'We envision a future where every property decision creates value, every development inspires growth, and every partnership is built on trust and transparency.',
  },
  {
    tag: 'Mission',
    title: 'Our Mission',
    description:
      "To deliver reliable, transparent, and value-driven real estate and construction solutions that turn our clients' aspirations into reality.",
    listHeading: 'We are committed to:',
    points: [
      {
        label: 'Trust & Transparency',
        text: 'Building long-term relationships through honesty, integrity and professional service.',
      },
      {
        label: 'Quality & Excellence',
        text: 'Maintaining high standards in every property transaction and development.',
      },
      {
        label: 'Customer Satisfaction',
        text: 'Understanding client needs and delivering solutions that exceed expectations.',
      },
      {
        label: 'Strategic Growth',
        text: 'Identifying valuable opportunities across residential and commercial real estate.',
      },
      {
        label: 'Professional Excellence',
        text: 'Providing end-to-end property consultancy, sales and construction services.',
      },
      {
        label: 'Sustainable Development',
        text: 'Creating functional, future-ready spaces that deliver lasting value.',
      },
    ],
  },
]

const CORE_VALUES = [
  {
    title: 'Integrity',
    description:
      'We believe in honesty, ethical practices and transparent dealings.',
  },
  {
    title: 'Trust',
    description: 'We build relationships that stand the test of time.',
  },
  {
    title: 'Excellence',
    description:
      'We strive for quality and professionalism in everything we do.',
  },
  {
    title: 'Innovation',
    description:
      'We embrace smart ideas and modern approaches to real estate.',
  },
  {
    title: 'Growth',
    description:
      'We create opportunities that generate lasting value for clients and partners.',
  },
]

function Abouts() {
  return (
    <main className="abouts-page">
      <style>{ABOUT_PAGE_STYLES}</style>

      <motion.header
        className="abouts-header"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="abouts-header-inner">
          <span className="abouts-eyebrow">About Us</span>
          <h1 className="abouts-title">
            Building Trust. Creating Opportunities. Delivering Value.
          </h1>
        </div>
      </motion.header>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        <About
          eyebrow="Arockiam Developers"
          heading="About Arockiam Developers"
          lead="Arockiam Developers is a real estate consultancy and property solutions company founded by Nixon Arockiam, with a vision to simplify property decisions and create valuable real estate opportunities."
          paragraphs={[
            'We specialise in residential and commercial real estate consultancy, property sales, plot sales, and strategic property solutions. Our services connect property owners, buyers, investors, and businesses with the right opportunities across South India.',
            'With a strong focus on market understanding, professional guidance, transparent dealings, and client relationships, we aim to make every property transaction smooth, informed, and rewarding.',
            'From identifying the right investment opportunity to facilitating property transactions, we are committed to delivering solutions that align with our clients’ goals and aspirations.',
            'At Arockiam Developers, we believe real estate is more than buying and selling properties — it is about building lasting relationships, creating opportunities, and shaping a better future.',
          ]}
          tagline="OUR COMMITMENT: YOUR VISION. OUR EXPERTISE. YOUR VALUE."
          videoSrc={aboutVideo}
          profileItems={PROFILE_ITEMS}
          visionMission={VISION_AND_MISSION}
          pillarsTitle="Our Core Values"
          pillars={CORE_VALUES}
        />
      </motion.div>
    </main>
  )
}

export default Abouts
