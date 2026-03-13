import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/global.css';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { setIsCartOpen, cartCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuVariants: Variants = {
    hidden: { opacity: 0, y: -20, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: { 
        duration: 0.4, 
        ease: [0.22, 1, 0.36, 1]
      }
    },
    exit: { opacity: 0, y: -20, scale: 0.95, transition: { duration: 0.2 } }
  };

  return (
    <nav 
      style={{
        position: 'fixed',
        top: scrolled ? '1.5rem' : '2.5rem',
        left: '50%',
        transform: 'translateX(-50%)',
        width: scrolled ? 'calc(100% - 2rem)' : 'calc(100% - 4rem)',
        maxWidth: '1600px',
        zIndex: 100,
        transition: 'all 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: scrolled ? '1rem 3rem' : '1.8rem 4.5rem',
        borderRadius: scrolled ? '60px' : '0px',
        backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.75)' : 'transparent',
        backdropFilter: scrolled ? 'blur(30px)' : 'none',
        boxShadow: scrolled ? '0 10px 40px rgba(0,0,0,0.08)' : 'none',
        border: scrolled ? '1px solid rgba(255,255,255,0.4)' : 'none'
      }}
    >
      <Link to="/" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
        <h1 style={{ 
          fontFamily: 'var(--font-display)', 
          fontSize: '2.2rem', 
          lineHeight: '1', 
          margin: 0, 
          fontWeight: 700, 
          letterSpacing: '-0.05em',
          color: scrolled ? 'var(--color-text-dark)' : '#fff',
          transition: 'color 0.4s'
        }}>
          shisha
        </h1>
        <span style={{ 
          fontFamily: 'var(--font-script)', 
          fontSize: '1.1rem', 
          color: 'var(--color-accent-oak)',
          marginTop: '-2px'
        }}>
          by cozy
        </span>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
        <div className="desktop-menu" style={{ display: 'none', gap: '3.5rem' }}> 
          <style>{`
            @media (min-width: 768px) {
              .desktop-menu { display: flex !important; }
              .mobile-toggle { display: none !important; }
            }
          `}</style>
          {['Products', 'About', 'Contact'].map((item) => (
             <a key={item} href={`#${item.toLowerCase()}`} style={{ 
               textDecoration: 'none', 
               color: scrolled ? 'var(--color-text-dark)' : '#fff', 
               fontSize: '1rem', 
               fontWeight: 500,
               opacity: 0.7,
               transition: 'all 0.3s'
             }}
             onMouseEnter={(e) => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
             onMouseLeave={(e) => { e.currentTarget.style.opacity = '0.7'; e.currentTarget.style.transform = 'translateY(0)'; }}
             >
               {item}
             </a>
          ))}
        </div>
        
        <div 
          onClick={() => setIsCartOpen(true)}
          style={{ position: 'relative', cursor: 'pointer', transform: 'scale(1.2)' }}
        >
          <ShoppingBag size={22} color={scrolled ? 'var(--color-text-dark)' : '#fff'} style={{ opacity: 0.8 }} />
          {cartCount > 0 && (
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              style={{ 
                position: 'absolute', 
                top: '-5px', 
                right: '-5px', 
                width: '16px', 
                height: '16px', 
                background: 'var(--color-accent-oak)', 
                borderRadius: '50%',
                fontSize: '9px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontWeight: 700
              }}
            >
              {cartCount}
            </motion.div>
          )}
        </div>

        <button 
          className="mobile-toggle"
          onClick={() => setIsOpen(!isOpen)} 
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: scrolled ? 'var(--color-text-dark)' : '#fff', padding: 0, transform: 'scale(1.2)' }}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={menuVariants}
            style={{
              position: 'fixed',
              top: '80px',
              right: '0',
              width: '100%',
              maxWidth: '350px',
              background: 'rgba(255,255,255,0.9)',
              backdropFilter: 'blur(40px)',
              borderRadius: '32px',
              padding: '2.5rem',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: 'var(--shadow-deep)',
              border: '1px solid rgba(255,255,255,0.3)',
              marginRight: '1.5rem',
              zIndex: 99,
            }}
          >
            {['Products', 'About', 'Contact'].map((item, index) => (
              <motion.a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                whileHover={{ x: 10 }}
                style={{ 
                  padding: '1.2rem 0',
                  fontSize: '1.5rem', 
                  textDecoration: 'none', 
                  color: 'var(--color-text-dark)', 
                  fontWeight: 600,
                  borderBottom: index !== 2 ? '1px solid rgba(0,0,0,0.05)' : 'none',
                  letterSpacing: '-0.03em'
                }}
              >
                {item}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
