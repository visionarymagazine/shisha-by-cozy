import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const blurValue = useTransform(scrollYProgress, [0, 0.5], [0, 10]);
  const textY = useTransform(scrollYProgress, [0, 0.5], [0, -100]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  return (
    <section 
      ref={containerRef}
      id="home"
      style={{ 
        height: '110vh', 
        position: 'relative', 
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'var(--color-bg-light)',
        overflow: 'hidden'
      }}
    >
      <motion.div 
        style={{ 
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          scale,
          filter: `blur(${blurValue}px)`,
          zIndex: 0
        }}
      >
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        >
          <source src="/images/hero.mp4" type="video/mp4" />
        </video>

        {/* Dynamic Darkening Overlay */}
        <motion.div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.6) 100%)',
          zIndex: 1
        }} />
      </motion.div>

      {/* Floating Content */}
      <motion.div 
        style={{ 
          zIndex: 2,
          textAlign: 'center',
          y: textY,
          opacity: textOpacity,
          padding: '0 2rem'
        }}
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          style={{
            color: 'rgba(255,255,255,0.7)',
            textTransform: 'uppercase',
            letterSpacing: '0.4em',
            fontSize: '0.9rem',
            fontWeight: 500,
            display: 'block',
            marginBottom: '1.5rem'
          }}
        >
          Established 2026
        </motion.span>
        <h1 style={{ 
          fontSize: 'clamp(3rem, 10vw, 8rem)', 
          fontWeight: 600,
          lineHeight: 0.9,
          color: '#fff',
          letterSpacing: '-0.05em',
          textShadow: '0 10px 30px rgba(0,0,0,0.3)'
        }}>
          Pure <br />
          Experience.
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          style={{
            color: 'rgba(255,255,255,0.8)',
            fontSize: 'clamp(1.1rem, 2vw, 1.5rem)',
            marginTop: '2rem',
            fontWeight: 400,
            maxWidth: '600px',
            margin: '2rem auto 0'
          }}
        >
          Unforgettable moments, perfectly mixed. Step into the ultimate shisha lifestyle.
        </motion.p>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="scroll-indicator"
        style={{
          position: 'absolute',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          color: '#fff',
          fontSize: '0.7rem',
          opacity: 0.6,
          textAlign: 'center'
        }}
      >
        <style>{`
          .scroll-indicator {
            bottom: 5vh;
          }
          @media (min-width: 768px) {
            .scroll-indicator {
              bottom: 10vh;
            }
          }
        `}</style>
        <div style={{ width: '1px', height: 'clamp(30px, 8vh, 60px)', background: 'rgba(255,255,255,0.3)', margin: '0 auto 1rem' }} />
        SCROLL
      </motion.div>
    </section>
  );
};

export default Hero;
