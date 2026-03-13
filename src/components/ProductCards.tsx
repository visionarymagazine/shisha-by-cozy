import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

const products = [
  { 
    id: 1, 
    name: 'Midnight Mint', 
    flavor: 'One Flavor', 
    duration: 'One Day', 
    price: 1200,
    tagline: 'Cool. Crisp. Essential.',
    color: '#0a0a0a',
    image: '/images/products/midnight mint.jpg',
    description: 'A deep, refreshing mint experience that captures the essence of a cool midnight breeze.'
  },
  { 
    id: 2, 
    name: 'Sakura Berry', 
    flavor: 'One Flavor', 
    duration: 'One Day', 
    price: 1200,
    tagline: 'A delicate fusion of Spring.',
    color: '#f8f1f1',
    image: '/images/products/sakura berry.jpg',
    description: 'Soft cherry blossoms meet juicy wild berries for a floral and fruity escape.'
  },
  { 
    id: 3, 
    name: 'Kyoto Citrus', 
    flavor: 'One Flavor', 
    duration: 'One Day', 
    price: 1200,
    tagline: 'Refresh your senses.',
    color: '#fffbf0',
    image: '/images/products/kyoto citrus.jpg',
    description: 'Vibrant yuzu and sweet orange notes from the heart of Kyoto.'
  },
  { 
    id: 4, 
    name: 'Tokyo Drift', 
    flavor: 'One Flavor', 
    duration: 'One Day', 
    price: 1200,
    tagline: 'High speed, high chill.',
    color: '#f5f5f7',
    image: '/images/products/tokyo drift.jpg',
    description: 'A dynamic blend of exotic fruits that keeps pace with the city life.'
  },
  { 
    id: 5, 
    name: 'Zen Garden', 
    flavor: 'One Flavor', 
    duration: 'One Day', 
    price: 1200,
    tagline: 'Find your center.',
    color: '#f2f9f2',
    image: '/images/products/zen garden.jpg',
    description: 'Peaceful herbal notes with a hint of green tea for ultimate relaxation.'
  },
  { 
    id: 6, 
    name: 'Fuji Apple', 
    flavor: 'One Flavor', 
    duration: 'One Day', 
    price: 1200,
    tagline: 'The peak of crispness.',
    color: '#fff9f9',
    image: '/images/products/fuji apple.jpg',
    description: 'Sweet, crunchy Fuji apples picked at the height of their flavor.'
  },
];

const ProductCards: React.FC = () => {
  const { addToCart } = useCart();

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <section id="products" style={{ backgroundColor: 'var(--color-bg-light)' }}>
      <style>{`
        #products {
          padding: 4rem 1.5rem;
        }
        .products-grid {
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
        }
        .product-card {
          height: 480px;
          padding: 2rem;
        }
        @media (min-width: 768px) {
          #products {
            padding: 8rem 2rem;
          }
          .products-grid {
            grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
            gap: 2rem;
          }
          .product-card {
            height: 550px;
            padding: 3rem;
          }
        }
      `}</style>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ 
          fontSize: 'clamp(2.2rem, 6vw, 4rem)', 
          fontWeight: 600, 
          letterSpacing: '-0.02em', 
          marginBottom: '3rem',
          color: 'var(--color-text-dark)'
        }}>
          Get to know Shisha.
        </h2>
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="products-grid"
          style={{
            display: 'grid',
            width: '100%'
          }}
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={cardVariants}
              whileHover={{ scale: 1.02 }}
              className="product-card"
              style={{
                borderRadius: '32px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden',
                backgroundColor: product.color,
                boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                cursor: 'pointer'
              }}
              onClick={() => addToCart({
                productId: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1,
                type: 'shisha'
              })}
            >
              {/* Product Image - Full Fill & Fit */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: 1,
                pointerEvents: 'none'
              }}>
                <img 
                  src={product.image} 
                  alt={product.name}
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover'
                  }}
                />
                {/* Visual Overlay Layer */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.4) 100%)',
                }} />
              </div>

              <div style={{ zIndex: 2 }}>
                <p style={{ 
                  fontSize: '0.9rem', 
                  fontWeight: 600, 
                  color: '#fff',
                  textShadow: '0 2px 4px rgba(0,0,0,0.3)',
                  marginBottom: '0.5rem'
                }}>
                  {product.flavor.toUpperCase()}
                </p>
                <h3 style={{ 
                  fontSize: '2rem', 
                  fontWeight: 600, 
                  color: '#fff',
                  textShadow: '0 2px 8px rgba(0,0,0,0.4)',
                  marginBottom: '1rem',
                  lineHeight: 1.1
                }}>
                  {product.name}.<br />
                  <span style={{ opacity: 0.9 }}>{product.tagline}</span>
                </h3>
              </div>

              <div style={{ 
                zIndex: 2, 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'flex-end',
                width: '100%'
              }}>
                <div style={{ maxWidth: '70%' }}>
                   <p style={{ 
                     fontSize: '0.9rem', 
                     color: '#fff',
                     opacity: 0.95,
                     marginBottom: '0.5rem',
                     fontWeight: 500,
                     textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                   }}>
                     {product.description}
                   </p>
                   <p style={{ fontSize: '1.2rem', fontWeight: 600, color: '#fff', textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
                     Kshs {product.price.toLocaleString()}/=
                   </p>
                </div>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255,255,255,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.2)'
                }}>
                  <Plus size={24} color="#fff" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProductCards;
