import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import styles from './BrandExperience.module.css';
import { ChevronDown } from 'lucide-react';

const items = [
  { id: 1, title: "Cafés", img: "/hotesse.jpeg" },
  { id: 2, title: "Machines", img: "/brand-2.png" },
  { id: 3, title: "Accessoires", img: "/brand-3.png" },
  { id: 4, title: "Lifestyle", img: "/brand-4.png" },
];

const doubledItems = [...items, ...items, ...items];

const BrandExperience = () => {
  const videoRef = useRef(null);
  const stepSize = 255; 

  // Carousel Logic (5s still, 1s move)
  const xPositions = [0, 0, -stepSize, -stepSize, -stepSize*2, -stepSize*2, -stepSize*3, -stepSize*3, -stepSize*4];
  const stepTimes = [0, 0.20, 0.25, 0.45, 0.50, 0.70, 0.75, 0.95, 1];

  // Container Variants for the Entry Transition
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        delay: 0.5, // <--- ADJUST MAIN SECTION DELAY HERE
        staggerChildren: 0.3, // Time between Title, Subtitle, and Carousel appearing
        ease: "easeOut"
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.8, ease: "easeOut" } }
  };

  return (
    <motion.section 
      className={styles.section}
      onViewportEnter={() => videoRef.current?.play()}
      onViewportLeave={() => videoRef.current?.pause()}
    >
      <div className={styles.videoWrapper}>
        <div className={styles.overlay} />
        {/* <video
          ref={videoRef}
          src="/stella-brand.mp4"
          className={styles.videoElement}
          muted playsInline loop
        /> */}
      </div>

      {/* Main Container that handles the appearing transition */}
      <motion.div 
        className={styles.contentOverlay}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h2 variants={itemVariants} className={styles.videoTitle}>
          L'Expérience Stella
        </motion.h2>
        
        <motion.div variants={itemVariants} className={styles.titleDivider} />
        
        <motion.p variants={itemVariants} className={styles.videoSubtitle}>
          L'artisanat en mouvement
        </motion.p>

        <motion.div variants={itemVariants} className={styles.carouselContainer}>
          <motion.div 
            className={styles.carouselTrack}
            animate={{ x: xPositions }}
            transition={{
              duration: 24, 
              repeat: Infinity,
              ease: "easeInOut",
              times: stepTimes
            }}
          >
            {doubledItems.map((item, idx) => (
              <div key={idx} className={styles.card}>
                <img src={item.img} alt={item.title} className={styles.cardImage} />
                <h4 className={styles.cardTitle}>{item.title}</h4>
                {/* <p className={styles.cardSubtitle}>
                  L'artisanat en mouvement
                </p> */}
                <ChevronDown 
                  color="#fff" 
                  size={32} 
                  className={styles.cardIcon}
                />
              </div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default BrandExperience;