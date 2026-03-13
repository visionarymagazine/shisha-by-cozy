import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Sparkles, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

const SpecialsCards: React.FC = () => {
  const { addToCart } = useCart();

  return (
    <section id="specials" style={{ backgroundColor: 'var(--color-bg-light)' }}>
      <style>{`
        #specials {
          padding: 4rem 0;
        }
        .specials-banner {
          padding: 2.5rem !important;
          min-height: auto !important;
        }
        .specials-content {
          flex: 1 1 100% !important;
        }
        .specials-visual {
          flex: 1 1 100% !important;
          margin-top: 3rem;
        }
        @media (min-width: 768px) {
          #specials {
            padding: 8rem 0;
          }
          .specials-banner {
            padding: 4rem !important;
            min-height: 500px !important;
          }
          .specials-content {
            flex: 1 1 500px !important;
          }
          .specials-visual {
            flex: 1 1 300px !important;
            margin-top: 0;
          }
        }
      `}</style>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
        <h2 style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)', fontWeight: 600, marginBottom: '3rem', color: '#1d1d1f', letterSpacing: '-0.03em' }}>
          Express Shisha.
        </h2>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="specials-banner"
          style={{
            width: '100%',
            borderRadius: '40px',
            background: 'linear-gradient(135deg, #1d1d1f 0%, #434343 100%)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            color: '#fff',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 40px 100px rgba(0,0,0,0.3)'
          }}
        >
          {/* Animated Background Elements */}
          <motion.div 
            animate={{ 
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            style={{ 
              position: 'absolute', 
              top: '-20%', 
              right: '-10%', 
              opacity: 0.1,
              zIndex: 0
            }}
          >
            <Sparkles size={600} color="#fff" />
          </motion.div>

          <div className="specials-content" style={{ zIndex: 1, position: 'relative' }}>
              <motion.div 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}
              >
                 <div style={{ background: '#32d74b', padding: '0.4rem 0.8rem', borderRadius: '50px', fontSize: '0.75rem', fontWeight: 700 }}>LIVE NOW</div>
                 <Zap size={28} color="#ffe66d" fill="#ffe66d" />
              </motion.div>

              <h3 style={{ fontSize: 'clamp(2.5rem, 8vw, 5rem)', fontWeight: 600, marginBottom: '1.5rem', lineHeight: 1, letterSpacing: '-0.04em' }}>
                 The Express.<br />
                 <span style={{ color: '#86868b' }}>Immediate Bliss.</span>
              </h3>
              
              <p style={{ fontSize: 'clamp(1.1rem, 2vw, 1.5rem)', color: '#d2d2d7', marginBottom: '2.5rem', maxWidth: '500px', fontWeight: 400 }}>
                 Skip the wait. Our master mixers are ready to serve your premium pot the instant you hit the button.
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
                 <div style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 600 }}>
                    Kshs 1,800/=
                 </div>
                 <motion.button
                   whileHover={{ scale: 1.05, backgroundColor: '#fff', color: '#000' }}
                   whileTap={{ scale: 0.95 }}
                   onClick={() => addToCart({
                     productId: 'express-shisha',
                     name: 'The Express',
                     price: 1800,
                     image: '/images/hero.mp4', // Representing with hero visual or specific placeholder
                     quantity: 1,
                     type: 'express'
                   })}
                   style={{
                     padding: '1rem 2.5rem',
                     borderRadius: '50px',
                     backgroundColor: 'transparent',
                     border: '2px solid #fff',
                     color: '#fff',
                     fontSize: '1.1rem',
                     fontWeight: 600,
                     cursor: 'pointer',
                     transition: 'all 0.3s'
                   }}
                 >
                   Get it Now
                 </motion.button>
              </div>
          </div>

          <div className="specials-visual" style={{ display: 'flex', justifyContent: 'center', zIndex: 1 }}>
             <motion.div
               animate={{ 
                 y: [0, -20, 0],
                 rotate: [-2, 2, -2]
               }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               style={{
                 width: '200px',
                 height: '340px',
                 background: 'linear-gradient(180deg, #fff 0%, #d2d2d7 100%)',
                 borderRadius: '50px',
                 boxShadow: '0 50px 100px rgba(0,0,0,0.5)',
                 position: 'relative',
                 display: 'flex',
                 flexDirection: 'column',
                 alignItems: 'center',
                 justifyContent: 'center',
                 overflow: 'hidden'
               }}
             >
                <div style={{ position: 'absolute', top: '10%', fontSize: '3rem' }}>⭐</div>
                <div style={{ textAlign: 'center' }}>
                   <p style={{ color: '#000', fontWeight: 800, fontSize: '1.3rem', marginBottom: '0.4rem' }}>EXPRESS</p>
                   <p style={{ color: '#86868b', fontWeight: 500, fontSize: '0.9rem' }}>READY IN 60s</p>
                </div>
                <div style={{ position: 'absolute', bottom: '10%', fontSize: '3rem' }}>💨</div>
                <div style={{ 
                  position: 'absolute', 
                  top: 0, 
                  left: 0, 
                  width: '100%', 
                  height: '100%', 
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 50%)',
                  pointerEvents: 'none'
                }} />
             </motion.div>
          </div>
        </motion.div>

        {/* Fun Mini Cards Below Express */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
           {[
             { title: 'Fast Delivery', icon: <Zap color="#ffe66d" />, text: 'Within 30 mins.' },
             { title: 'Quality Build', icon: <Sparkles color="#a5b4fc" />, text: 'Premium hardware.' },
             { title: 'Best Rated', icon: <Star color="#fbbf24" />, text: '5.0 Customer Score.' }
           ].map((item, i) => (
             <motion.div
               key={i}
               whileHover={{ y: -5 }}
               style={{
                 padding: '2rem',
                 background: '#fff',
                 borderRadius: '24px',
                 display: 'flex',
                 alignItems: 'center',
                 gap: '1.5rem',
                 boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
                 border: '1px solid rgba(0,0,0,0.02)'
               }}
             >
                <div style={{ padding: '1rem', background: 'rgba(0,0,0,0.03)', borderRadius: '18px' }}>
                   {item.icon}
                </div>
                <div>
                   <h4 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{item.title}</h4>
                   <p style={{ color: '#86868b', fontSize: '0.9rem' }}>{item.text}</p>
                </div>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialsCards;
