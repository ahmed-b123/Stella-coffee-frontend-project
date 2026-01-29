import React from 'react';
import { motion } from 'framer-motion';
import styles from './MediaCarousel.module.css';

const logos = [
  { url: 'https://upload.wikimedia.org/wikipedia/fr/2/26/Mosaique_fm_logo.png', scale: 1 },
  { url: 'https://www.jawharafm.net/ar/static/fr/image/png/logo-jfm-trans.png', scale: 1 },
  { url: 'https://upload.wikimedia.org/wikipedia/fr/archive/6/64/20170309162206%21Attessia_TV.png', scale: 1.2 },
  { url: 'https://upload.wikimedia.org/wikipedia/fr/thumb/6/6b/EST_New_Logo_2012.png/250px-EST_New_Logo_2012.png', scale: 1.2 },
  { url: 'https://cdn-radiotime-logos.tunein.com/s286906g.png', scale: 1 },
  { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/CNN.svg/1280px-CNN.svg.png', scale: 0.8 },
  { url: 'https://upload.wikimedia.org/wikipedia/fr/thumb/0/0f/Al_Jazeera.svg/960px-Al_Jazeera.svg.png', scale: 1.3 },
  { url: 'https://upload.wikimedia.org/wikipedia/fr/archive/8/86/20181006144340%21Paris_Saint-Germain_Logo.svg', scale: 1.1 }
];

const MediaCarousel = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className={styles.titleLine} />
          <h2 className={styles.mainTitle}>Reconnu Par La Critique</h2>
          <div className={styles.titleLine} />
        </motion.div>

        <div className={styles.logoGrid}>
          {logos.map((logo, index) => (
            <motion.div 
              key={index}
              className={styles.logoCard}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className={styles.imageContainer}>
                <img 
                  src={logo.url} 
                  alt="Partner Logo" 
                  className={styles.logo} 
                  style={{ transform: `scale(${logo.scale})` }}
                />
              </div>
              <div className={styles.cardGlow} />
            </motion.div>
          ))}
        </div>
      </div>
      
      <div className={styles.watermark}>STELLA</div>
    </section>
  );
};

export default MediaCarousel;