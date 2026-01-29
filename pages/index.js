import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion' // Ensure you are using framer-motion or motion/react
import styles from '../styles/home.module.css';

// Components
import Navbar from '../components/Navbar';
import PillLabel from '../components/PillLabel';
import HeroContent from '../components/HeroContent';
import HeroActions from '../components/HeroActions';
import HeroFeatures from '../components/HeroFeatures';
import StatGrid from '../components/StatGrid';
import BrandRating from '../components/BrandRating';
import MediaCarousel from '../components/MediaCarousel';
import AboutProduct from '../components/AboutProduct';
import Preloader from '../components/Preloader'; // Import the new Preloader

import ProductCategories from '../components/ProductCategories';
import ProductUniverse from '../components/ProductUniverse';
import BrandExperience from '../components/BrandExperience';
import CapsuleSection from '../components/CapsuleSection';
import Footer from '../components/Footer';
import Testimonials from '../components/Testimonials';  
import SocialGrid from '../components/SocialGrid';

export default function Home() {
  const [loading, setLoading] = useState(true)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    // 1. Handling the Preloader Timer
    const timer = setTimeout(() => {
      setLoading(false)
    }, 5000)

    // 2. Handling Navbar Scroll State
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="preloader"
            exit={{ opacity: 0, scale: 1.1 }} // Adds a slight zoom out as it disappears
            transition={{ duration: 0.8, ease: "easeInOut" }}
            style={{ position: 'fixed', zIndex: 9999, width: '100%', height: '100%' }}
          >
            <Preloader />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
      >
        <Navbar isScrolled={isScrolled} />
        
        <section className={styles.banner}>
          {/* Hero Background Video */}
          <video 
            autoPlay 
            muted 
            loop 
            playsInline 
            className={styles.bannerVideo}
          >
            <source src="/banner-video-1.mp4" type="video/mp4" />
          </video>
          
          {/* Subtle overlay to ensure white text pops */}
          <div className={styles.bannerOverlay} />

          <div className={styles.bannerContent}>
            <PillLabel />
            <HeroContent />
            <BrandRating />
            <HeroActions />
            <HeroFeatures />
            {/* <div className={styles.statWrapper}>
              <StatGrid />
            </div> */}
          </div>
        </section>

        <MediaCarousel />
        <AboutProduct />
        {/* <ProductCategories /> */}
        <ProductUniverse />
        <BrandExperience />
        <CapsuleSection />
        <Testimonials />
        <SocialGrid />
        <Footer />
      </motion.main>
    </>
  )
}