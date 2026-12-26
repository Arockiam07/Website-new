import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import WhatsAppButton from './components/WhatsAppButton'
import Abouts from './pages/Abouts'
import Contacts from './pages/Contacts'
import Home from './pages/Home'
import Partners from './pages/Partners'
import Presence from './pages/Presence'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Properties from './pages/Properties'
import PropertyDetails from './pages/PropertyDetails'
import Services from './pages/Services'
import TermsAndConditions from './pages/TermsAndConditions'

function getInitialPath() {
  const { pathname } = window.location
  if (pathname.startsWith('/properties')) {
    return pathname
  }
  if (pathname === '/contact' || pathname.startsWith('/contact/')) {
    return '/contact'
  }
  if (pathname === '/about' || pathname.startsWith('/about/')) {
    return '/about'
  }
  if (pathname === '/services' || pathname.startsWith('/services/')) {
    return '/services'
  }
  if (pathname === '/presence' || pathname.startsWith('/presence/')) {
    return '/presence'
  }
  if (pathname === '/partner' || pathname.startsWith('/partner/') || pathname === '/partners' || pathname.startsWith('/partners/')) {
    return '/partner'
  }
  if (pathname === '/privacy-policy' || pathname.startsWith('/privacy-policy/')) {
    return '/privacy-policy'
  }
  if (pathname === '/terms-and-conditions' || pathname.startsWith('/terms-and-conditions/')) {
    return '/terms-and-conditions'
  }
  return '/'
}

function App() {
  const [currentPath, setCurrentPath] = useState(getInitialPath)

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(getInitialPath())
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (path) => {
    if (path !== currentPath) {
      window.history.pushState({}, '', path)
      setCurrentPath(path)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const renderPage = () => {
    if (currentPath === '/properties') {
      return (
        <Properties
          onSelectProperty={(id) => navigate(`/properties/${id}`)}
        />
      )
    }

    if (currentPath.startsWith('/properties/')) {
      const propertyId = currentPath.slice('/properties/'.length)
      return (
        <PropertyDetails
          propertyId={propertyId}
          onBack={() => navigate('/properties')}
        />
      )
    }

    if (currentPath === '/about') {
      return <Abouts />
    }

    if (currentPath === '/services') {
      return <Services onNavigate={navigate} />
    }

    if (currentPath === '/presence') {
      return <Presence />
    }

    if (currentPath === '/partner') {
      return <Partners onNavigate={navigate} />
    }

    if (currentPath === '/privacy-policy') {
      return <PrivacyPolicy onNavigate={navigate} />
    }

    if (currentPath === '/terms-and-conditions') {
      return <TermsAndConditions onNavigate={navigate} />
    }

    if (currentPath === '/contact') {
      return <Contacts />
    }

    return <Home onNavigate={navigate} />
  }

  return (
    <MotionConfig reducedMotion="user">
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPath}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: 'flex', flexDirection: 'column', flex: '1 1 auto', width: '100%' }}
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>
      <Footer onNavigate={navigate} />
      <WhatsAppButton />
    </MotionConfig>
  )
}

export default App
