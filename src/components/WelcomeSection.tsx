import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform, type Variants } from 'framer-motion';

const WelcomeSection: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-200px" });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const capsuleScale = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0.8, 1, 1, 0.9]);
  const capsuleRadius = useTransform(scrollYProgress, [0, 0.4], ["100px", "48px"]);

  const itemVariants: Variants = {
    hidden: { y: 40, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 1, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <section 
      id="about" 
      ref={containerRef} 
      style={{ 
        minHeight: '120vh', 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        position: 'relative',
        backgroundColor: 'var(--color-bg-light)',
        zIndex: 1
      }}
    >
      <style>{`
        #about {
          padding: 6rem 1.5rem;
        }
        .about-capsule {
          padding: 4rem 2rem;
        }
        .stats-container {
          gap: 3rem;
        }
        .stat-value {
          font-size: 3rem;
        }
        @media (min-width: 768px) {
          #about {
            padding: 10rem 2rem;
          }
          .about-capsule {
            padding: 10rem 4rem;
          }
          .stats-container {
            gap: 6rem;
          }
          .stat-value {
            font-size: 4.5rem;
          }
        }
      `}</style>
      <motion.div
        className="about-capsule"
        style={{
          width: '100%',
          maxWidth: '1200px',
          scale: capsuleScale,
          borderRadius: capsuleRadius,
          backgroundColor: 'rgba(255, 255, 255, 0.6)',
          backdropFilter: 'blur(40px)',
          border: '1px solid rgba(255, 255, 255, 0.4)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          boxShadow: 'var(--shadow-deep)',
          overflow: 'hidden'
        }}
      >
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ staggerChildren: 0.2 }}
        >
          <motion.p
            variants={itemVariants}
            style={{
              color: 'var(--color-accent-oak)',
              fontWeight: 600,
              letterSpacing: '0.2em',
              fontSize: '0.85rem',
              textTransform: 'uppercase',
              marginBottom: '1.5rem'
            }}
          >
            Sophistication Redefined
          </motion.p>
          
          <motion.h2 
            variants={itemVariants} 
            style={{ 
              fontSize: 'clamp(2.5rem, 8vw, 6.5rem)', 
              fontWeight: 600,
              letterSpacing: '-0.05em',
              marginBottom: '2rem',
              color: 'var(--color-text-dark)',
              lineHeight: 0.95
            }}
          >
            Distilled to its <br />
            Purest Form.
          </motion.h2>
          
          <motion.div
            variants={itemVariants}
            style={{
              width: '60px',
              height: '1px',
              background: 'var(--color-text-dark)',
              margin: '0 auto 2.5rem',
              opacity: 0.2
            }}
          />

          <motion.p 
            variants={itemVariants} 
            style={{ 
              fontSize: 'clamp(1.1rem, 3vw, 1.8rem)', 
              maxWidth: '800px', 
              margin: '0 auto 4rem', 
              color: 'var(--color-text-secondary)',
              fontWeight: 400,
              lineHeight: 1.4,
              letterSpacing: '-0.01em'
            }}
          >
            The Vibe, Reserved for You. We’ve combined raw luxury with effortless fun. 
            Our online booking platform ensures your premium setup is ready when you are. 
            No wait, just pure clouds and intentional vibes.
          </motion.p>
          
          <motion.div 
            variants={itemVariants} 
            className="stats-container"
            style={{ 
              display: 'flex', 
              justifyContent: 'center', 
              flexWrap: 'wrap',
              marginTop: '1.5rem'
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <h3 className="stat-value" style={{ fontWeight: 600, color: 'var(--color-text-dark)', letterSpacing: '-0.04em' }}>100%</h3>
              <p style={{ color: 'var(--color-text-secondary)', fontWeight: 500, fontSize: '0.9rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Honesty</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <h3 className="stat-value" style={{ fontWeight: 600, color: 'var(--color-text-dark)', letterSpacing: '-0.04em' }}>Elite</h3>
              <p style={{ color: 'var(--color-text-secondary)', fontWeight: 500, fontSize: '0.9rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Craft</p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default WelcomeSection;
