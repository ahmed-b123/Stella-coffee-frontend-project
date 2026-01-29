import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, SlidersHorizontal, Navigation, Clock, X } from 'lucide-react';
// 1. Import Google Maps components
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import styles from './locations.module.css';

const LocationsPage = () => {
  const [isLoading, setIsLoading] = useState(true);

  // Simulate data fetch
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  // Added coordinates to your dummy data
  const locations = [
    { id: 1, name: "Stella Boutique", address: "101 Av. des Champs-Élysées, 75008 Paris", status: "Open Now", closeTime: "20:00", position: { lat: 48.8705, lng: 2.3048 } },
    { id: 2, name: "Stella Le Marais", address: "24 Rue des Rosiers, 75004 Paris", status: "Closing Soon", closeTime: "19:00", position: { lat: 48.8575, lng: 2.3591 } },
    { id: 3, name: "Galeries Lafayette Corner", address: "40 Bd Haussmann, 75009 Paris", status: "Open Now", closeTime: "21:00", position: { lat: 48.8737, lng: 2.3320 } },
    { id: 4, name: "Stella Rive Gauche", address: "12 Rue de Sèvres, 75006 Paris", status: "Closed", closeTime: "09:00", position: { lat: 48.8510, lng: 2.3265 } },
  ];

  // Default map center (Paris)
  const defaultCenter = { lat: 48.8566, lng: 2.3522 };

  return (
    <APIProvider apiKey={'AIzaSyCuqQMk5Y29pYXc8BNHu83fFwMr2YQNG8o'}>
      <div className={styles.pageContainer}>
        
        {/* --- LEFT SIDE: SIDEBAR (Remains exactly the same) --- */}
        <div className={styles.sidebar}>
          <div className={styles.sidebarContent}>
            <header className={styles.header}>
              <h1>Find a <span>Boutique</span></h1>
              <div className={styles.searchWrapper}>
                <input type="text" placeholder="Address, city, or zip code..." className={styles.searchInput} />
                <Search className={styles.searchIcon} size={20} />
              </div>
              <div className={styles.filterBar}>
                  <button className={`${styles.filterBtn} ${styles.active}`}><MapPin size={14} /> Boutiques</button>
                  <button className={styles.filterBtn}>Retailers</button>
                  <button className={styles.filterBtn}><SlidersHorizontal size={14} /> Filter</button>
              </div>
            </header>

            <hr className={styles.divider} />

            <div className={styles.locationsList}>
               <h2 className={styles.listTitle}>{isLoading ? "Locating..." : `${locations.length} Locations Nearby`}</h2>
               
               <AnimatePresence mode="wait">
                 {isLoading ? (
                   <motion.div key="loader" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={styles.skeletonContainer}>
                      {[1, 2, 3, 4].map((i) => (
                          <div key={i} className={styles.locationCardSkeleton}>
                              <div className={styles.cardHeaderSkeleton}><div className={styles.skeletonTitle}></div><div className={styles.skeletonDot}></div></div>
                              <div className={styles.skeletonLineLong}></div>
                              <div className={styles.skeletonLineShort}></div>
                              <div className={styles.skeletonBtn}></div>
                          </div>
                      ))}
                   </motion.div>
                 ) : (
                   <motion.div key="content" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={styles.realList}>
                      {locations.map((loc) => (
                        <div key={loc.id} className={styles.realCard}>
                          <div className={styles.cardTopRow}>
                            <h3 className={styles.storeName}>{loc.name}</h3>
                            <span className={`${styles.statusBadge} ${loc.status === 'Closed' ? styles.closed : ''}`}>{loc.status}</span>
                          </div>
                          <p className={styles.storeAddress}>{loc.address}</p>
                          <div className={styles.cardMeta}>
                            <div className={styles.metaItem}><Clock size={14} /> <span>{loc.status === 'Closed' ? `Opens at ${loc.closeTime}` : `Closes at ${loc.closeTime}`}</span></div>
                          </div>
                          <div className={styles.cardActions}>
                             <button className={styles.actionBtnPrimary}><Navigation size={16} /> Get Directions</button>
                             <button className={styles.actionBtnSecondary}>View Details</button>
                          </div>
                        </div>
                      ))}
                   </motion.div>
                 )}
               </AnimatePresence>
            </div>
          </div>
        </div>

        {/* --- RIGHT SIDE: MAP AREA (Updated) --- */}
        <div className={styles.mapContainer}>
           <AnimatePresence mode="wait">
              {isLoading ? (
                  <motion.div key="map-loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={styles.mapPlaceholder}>
                      <MapPin size={64} strokeWidth={1} />
                      <span>Loading Map Data...</span>
                  </motion.div>
              ) : (
                  <motion.div key="map-loaded" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={styles.mapView}>
                      
                      {/* REAL GOOGLE MAP */}
                      <Map
                        defaultCenter={defaultCenter}
                        defaultZoom={13}
                        mapId={'YOUR_MAP_ID'}
                        disableDefaultUI={true}      // This removes all buttons/overlays
                        gestureHandling={'greedy'}   // Optional: makes it feel more responsive
                        className={styles.actualMap}
                      >
                        {locations.map((loc) => (
                          <AdvancedMarker key={loc.id} position={loc.position}>
                            <Pin background={'#C5A059'} glyphColor={'#1B3022'} borderColor={'#1B3022'} />
                          </AdvancedMarker>
                        ))}
                      </Map>

                      <button className={styles.closeMapBtn}>
                          <X size={18} /> FERMER
                      </button>
                  </motion.div>
              )}
           </AnimatePresence>
        </div>
      </div>
    </APIProvider>
  );
};

export default LocationsPage;