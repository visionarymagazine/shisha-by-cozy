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
        padding: '10rem 2rem',
        backgroundColor: 'var(--color-bg-light)',
        zIndex: 1
      }}
    >
      <motion.div
        style={{
          width: '100%',
          maxWidth: '1200px',
          scale: capsuleScale,
          borderRadius: capsuleRadius,
          backgroundColor: 'rgba(255, 255, 255, 0.6)',
          backdropFilter: 'blur(40px)',
          border: '1px solid rgba(255, 255, 255, 0.4)',
          padding: '10rem 4rem',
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
              fontSize: '0.9rem',
              textTransform: 'uppercase',
              marginBottom: '2rem'
            }}
          >
            Sophistication Redefined
          </motion.p>
          
          <motion.h2 
            variants={itemVariants} 
            style={{ 
              fontSize: 'clamp(3rem, 8vw, 6.5rem)', 
              fontWeight: 600,
              letterSpacing: '-0.05em',
              marginBottom: '2.5rem',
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
              width: '80px',
              height: '1px',
              background: 'var(--color-text-dark)',
              margin: '0 auto 3rem',
              opacity: 0.2
            }}
          />

          <motion.p 
            variants={itemVariants} 
            style={{ 
              fontSize: 'clamp(1.2rem, 3vw, 1.8rem)', 
              maxWidth: '800px', 
              margin: '0 auto 5rem', 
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
            style={{ 
              display: 'flex', 
              gap: '6rem', 
              justifyContent: 'center', 
              flexWrap: 'wrap',
              marginTop: '2rem'
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ fontSize: '4.5rem', fontWeight: 600, color: 'var(--color-text-dark)', letterSpacing: '-0.04em' }}>100%</h3>
              <p style={{ color: 'var(--color-text-secondary)', fontWeight: 500, fontSize: '1rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Honesty</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ fontSize: '4.5rem', fontWeight: 600, color: 'var(--color-text-dark)', letterSpacing: '-0.04em' }}>Elite</h3>
              <p style={{ color: 'var(--color-text-secondary)', fontWeight: 500, fontSize: '1rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Craft</p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default WelcomeSection;
