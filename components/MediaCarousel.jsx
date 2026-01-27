import React from 'react';
import styles from './MediaCarousel.module.css';

const logos = [
  'https://upload.wikimedia.org/wikipedia/fr/2/26/Mosaique_fm_logo.png',
  'https://www.jawharafm.net/ar/static/fr/image/png/logo-jfm-trans.png',
  'https://upload.wikimedia.org/wikipedia/fr/archive/6/64/20170309162206%21Attessia_TV.png',
//   'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Le_Figaro.svg/1280px-Le_Figaro.svg.png',
  'https://upload.wikimedia.org/wikipedia/fr/thumb/6/6b/EST_New_Logo_2012.png/250px-EST_New_Logo_2012.png',
  'https://cdn-radiotime-logos.tunein.com/s286906g.png'
];

const MediaCarousel = () => {
  return (
    <section className={styles.section}>
      <p className={styles.label}>Featured In:</p>
      
      <div className={styles.carouselContainer}>
        <div className={styles.track}>
          {/* Rendering the list twice for the infinite loop */}
          {[...logos, ...logos].map((logoUrl, index) => (
            <div key={index} className={styles.logoItem}>
              <img 
                src={logoUrl} 
                alt={`Media Partner ${index}`} 
                className={styles.logo} 
                loading="lazy" 
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MediaCarousel;