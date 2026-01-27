import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Minus, Info } from 'lucide-react';
import styles from './ProductDetails.module.css';

const ProductDetails = () => {
  const [quantity, setQuantity] = useState(1);

  return (
    <section className={styles.container}>
      {/* LEFT: Massive Product Gallery */}
      <div className={styles.gallery}>
        <button className={styles.navArrow}><ChevronLeft size={32} /></button>
        
        <div className={styles.visualStack}>
          {/* Main Image - Now much larger */}
          <img 
            src="/product.png" 
            alt="Stella Dark Roast Box" 
            className={styles.mainBox} 
          />
          {/* Static Capsule positioned relative to the massive box */}
          {/* <img 
            src="/assets/products/single-capsule.png" 
            alt="Stella Capsule" 
            className={styles.floatingCapsule}
          /> */}
          <div className={styles.groundShadow} />
        </div>

        <button className={styles.navArrow}><ChevronRight size={32} /></button>
      </div>

      {/* RIGHT: Detail & Conversion */}
      <div className={styles.infoSide}>
        <div className={styles.promoLabel}>
            <p>PROMO 10+2</p>
        </div>
        
        <h1 className={styles.title}>
          INTENSO ALUMINIUM <br /> 
          <span className={styles.subtitle}>ARCHITECTURAL SERIES — 10 UNITS</span>
        </h1>

        <p className={styles.description}>
          A powerful, full-bodied extraction with notes of toasted grain and dark chocolate. 
          The ultimate expression of the Stella architectural roasting philosophy.
        </p>

        <div className={styles.processLabel}>
            <p>Processus De Dra Shnawa Wakteli Teshri</p>
            <Info size={17} />
        </div>

        <div className={styles.attributes}>
          <div className={styles.attributeRow}>
            <span className={styles.attrLabel}>Intensity</span>
            <div className={styles.scale}>
              {[...Array(9)].map((_, i) => (
                <div key={i} className={i < 7 ? styles.scaleActive : styles.scaleInactive} />
              ))}
            </div>
          </div>
        </div>

        <div className={styles.purchaseBox}>
          <div className={styles.priceRow}>
            <div className={styles.priceDisplay}>
              <span className={styles.price}>€5,49</span>
              <span className={styles.vat}>TTC</span>
            </div>
          </div>

          <div className={styles.ctaRow}>
            <button className={styles.addBtn}>ADD TO BASKET</button>
            <div className={styles.counter}>
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))}><Minus size={14} /></button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)}><Plus size={14} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;