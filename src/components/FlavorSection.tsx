import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Wind, Flame, Star, Zap, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CardProps {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  textColor: string;
  icon?: React.ReactNode;
  category: string;
  price: number;
}

const flavorData: CardProps[] = [
  {
    title: "Blue Mist",
    subtitle: "Refined Coolness",
    description: "Our signature blend of sweet blueberries and a cooling icy finish, creating a smooth and aromatic experience.",
    image: "/images/flavors&coal/blue mist.jpg",
    textColor: "#FAF9F6",
    icon: <Wind size={20} />,
    category: "FLAVOUR",
    price: 550
  },
  {
    title: "Love 66",
    subtitle: "Tropical Passion",
    description: "An exotic and passionate mix of ripe melon, sweet passionfruit, and a hint of cooling peppermint.",
    image: "/images/flavors&coal/love 66.jpg",
    textColor: "#FAF9F6",
    icon: <Star size={20} />,
    category: "FLAVOUR",
    price: 550
  },
  {
    title: "Premium Coal",
    subtitle: "Sustainable Heat",
    description: "Eco-friendly natural coconut charcoal that provides long-lasting, odourless heat for the perfect session.",
    image: "/images/flavors&coal/premium coal.jpg",
    textColor: "#FAF9F6",
    icon: <Flame size={20} />,
    category: "COAL",
    price: 400
  },
  {
    title: "Lady Killer",
    subtitle: "Sweet Sophistication",
    description: "A seductive blend of mango, melon, and mixed berries with a subtle, refreshing cool touch.",
    image: "/images/flavors&coal/lady killer.jpg",
    textColor: "#FAF9F6",
    icon: <Zap size={20} />,
    category: "FLAVOUR",
    price: 550
  },
  {
    title: "Watermelon Chill",
    subtitle: "Summer Refreshment",
    description: "Juicy, sun-ripened watermelon notes paired with an intense arctic breeze for ultimate cooling.",
    image: "/images/flavors&coal/watermelon chili.jpg",
    textColor: "#FAF9F6",
    icon: <Wind size={20} />,
    category: "FLAVOUR",
    price: 550
  },
  {
    title: "Grape Mint",
    subtitle: "The Classic Duo",
    description: "Deep, rich concord grapes perfectly balanced with fresh, hand-picked garden mint.",
    image: "/images/flavors&coal/grape mint.jpg",
    textColor: "#FAF9F6",
    icon: <Star size={20} />,
    category: "FLAVOUR",
    price: 550
  },
  {
    title: "Two Apples",
    subtitle: "Traditional Heritage",
    description: "The iconic anise-forward blend of sweet and tart apples for the true shisha connoisseur.",
    image: "/images/flavors&coal/two apple.jpg",
    textColor: "#FAF9F6",
    icon: <Star size={20} />,
    category: "FLAVOUR",
    price: 550
  },
  {
    title: "Gum Mint",
    subtitle: "Smooth Revival",
    description: "A nostalgic sweet gum flavor meeting a sharp, invigorating peppermint edge.",
    image: "/images/flavors&coal/gum mint.jpg",
    textColor: "#FAF9F6",
    icon: <Wind size={20} />,
    category: "FLAVOUR",
    price: 550
  },
  {
    title: "Magic Coal",
    subtitle: "Instant Ignition",
    description: "Premium quick-light charcoal designed for convenience without compromising on session quality.",
    image: "/images/flavors&coal/magic coal.jpg",
    textColor: "#FAF9F6",
    icon: <Flame size={20} />,
    category: "COAL",
    price: 400
  }
];

const specialsData: CardProps[] = [
  {
    title: "Pineapple Bowl",
    subtitle: "Exotic Craftsmanship",
    description: "A fresh, hand-carved pineapple bowl that infuses your session with natural tropical sweetness.",
    image: "/images/specials/pineapple bowl.jpg",
    textColor: "#FAF9F6",
    icon: <Star size={20} />,
    category: "SPECIAL",
    price: 1800
  },
  {
    title: "Watermelon Bowl",
    subtitle: "Grand Statement",
    description: "The ultimate centerpiece experience served in a chilled, hollowed-out fresh watermelon.",
    image: "/images/specials/watermelon bowl.jpg",
    textColor: "#FAF9F6",
    icon: <Star size={20} />,
    category: "SPECIAL",
    price: 1800
  },
  {
    title: "Ice Bucket",
    subtitle: "Sub-Zero Chill",
    description: "Your shisha base encased in a deep ice bucket for the smoothest, coldest smoke possible.",
    image: "/images/specials/ice bucket.jpg",
    textColor: "#FAF9F6",
    icon: <Wind size={20} />,
    category: "SPECIAL",
    price: 1800
  },
  {
    title: "Pomegranate Bowl",
    subtitle: "Rich & Tart",
    description: "Unique tartness and deep flavor profiles from a fresh pomegranate bowl setup.",
    image: "/images/specials/pomegrande bowl.jpg",
    textColor: "#FAF9F6",
    icon: <Star size={20} />,
    category: "SPECIAL",
    price: 1800
  },
  {
    title: "Coco-Melon",
    subtitle: "Fusion Special",
    description: "A hybrid masterpiece featuring a melon bowl with a creamy coconut water base.",
    image: "/images/specials/coco melon.jpg",
    textColor: "#FAF9F6",
    icon: <Zap size={20} />,
    category: "SPECIAL",
    price: 1800
  }
];

const Carousel: React.FC<{ title: string; items: CardProps[] }> = ({ title, items }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const { addToCart } = useCart();

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.8;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div style={{ marginBottom: '6rem', position: 'relative' }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'flex-end', 
        marginBottom: '2.5rem',
        padding: '0 2rem',
        maxWidth: '1200px',
        margin: '0 auto 2.5rem'
      }}>
        <h2 style={{ 
          fontSize: 'clamp(2.2rem, 5vw, 3rem)', 
          fontWeight: 600, 
          letterSpacing: '-0.02em',
          color: 'var(--color-text-dark)'
        }}>
          {title}
        </h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              border: 'none',
              backgroundColor: 'rgba(0,0,0,0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: canScrollLeft ? 'pointer' : 'default',
              opacity: canScrollLeft ? 1 : 0.3,
              transition: 'all 0.3s'
            }}
          >
            <ChevronLeft size={24} color="var(--color-text-dark)" />
          </button>
          <button 
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              border: 'none',
              backgroundColor: 'rgba(0,0,0,0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: canScrollRight ? 'pointer' : 'default',
              opacity: canScrollRight ? 1 : 0.3,
              transition: 'all 0.3s'
            }}
          >
            <ChevronRight size={24} color="var(--color-text-dark)" />
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        onScroll={checkScroll}
        style={{
          display: 'flex',
          gap: '1.5rem',
          overflowX: 'auto',
          padding: '0 2rem 2rem',
          scrollSnapType: 'x mandatory',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          WebkitOverflowScrolling: 'touch'
        }}
      >
        <style>
          {`
            div::-webkit-scrollbar {
              display: none;
            }
          `}
        </style>
        {items.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -10 }}
            className="carousel-card"
            onClick={() => addToCart({
              productId: `flavor-${index}`,
              name: item.title,
              price: item.price,
              image: item.image,
              quantity: 1,
              type: item.category === 'SPECIAL' ? 'special' : item.category as any
            })}
            style={{
              flex: '0 0 auto',
              borderRadius: '40px',
              position: 'relative',
              overflow: 'hidden',
              scrollSnapAlign: 'start',
              backgroundColor: '#000',
              boxShadow: '0 25px 50px rgba(0,0,0,0.12)',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <style>{`
              .carousel-card {
                width: 280px;
                height: 500px;
                padding: 2rem;
              }
              .carousel-card h3 {
                font-size: 2.2rem !important;
              }
              .carousel-card-bg-text {
                font-size: 15rem !important;
              }
              @media (min-width: 768px) {
                .carousel-card {
                  width: clamp(300px, 80vw, 420px);
                  height: clamp(550px, 75vh, 700px);
                  padding: 3rem;
                }
                .carousel-card h3 {
                  font-size: 2.8rem !important;
                }
                .carousel-card-bg-text {
                  font-size: 20rem !important;
                }
              }
            `}</style>
            {/* Background Image & Immersive Overlay */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              zIndex: 0
            }}>
              <img 
                src={item.image} 
                alt={item.title}
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover',
                  opacity: 0.85
                }} 
              />
              {/* Dynamic Gradient for Max Legibility */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.8) 100%)',
              }} />
            </div>

            {/* Header Content with Accent Color */}
            <div style={{ zIndex: 2 }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.6rem', 
                marginBottom: '1.2rem'
              }}>
                <div style={{ 
                  padding: '0.6rem', 
                  borderRadius: '14px', 
                  backgroundColor: 'rgba(201, 173, 167, 0.25)', // Muted Oak with transparency
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-accent-oak)', // Muted Oak for icons
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(201, 173, 167, 0.3)'
                }}>
                  {item.icon}
                </div>
                <span style={{ 
                  fontSize: '0.85rem', 
                  fontWeight: 700, 
                  letterSpacing: '0.12em',
                  color: 'var(--color-accent-oak)', // Muted Oak for labels
                  textTransform: 'uppercase'
                }}>
                  {item.category}
                </span>
              </div>
              <h3 style={{ 
                fontSize: '2.8rem', 
                fontWeight: 700, 
                color: '#FAF9F6', // Aesthetic Creamy White
                lineHeight: 1.05,
                marginBottom: '0.6rem',
                letterSpacing: '-0.02em',
                textShadow: '0 2px 10px rgba(0,0,0,0.3)'
              }}>
                {item.title}
              </h3>
              <p style={{ 
                fontSize: '1.2rem', 
                fontWeight: 500, 
                color: '#FAF9F6',
                opacity: 0.9,
                textShadow: '0 2px 4px rgba(0,0,0,0.2)'
              }}>
                {item.subtitle}
              </p>
            </div>

            {/* Footer Content */}
            <div style={{ zIndex: 2 }}>
              <p style={{ 
                fontSize: '1.05rem', 
                lineHeight: 1.6, 
                color: '#FAF9F6',
                opacity: 0.95,
                maxWidth: '90%',
                fontWeight: 400,
                marginBottom: '1.5rem',
                textShadow: '0 2px 4px rgba(0,0,0,0.2)'
              }}>
                {item.description}
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                 <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#FAF9F6' }}>Kshs {item.price.toLocaleString()}</span>
                 <div style={{ 
                   width: '44px', 
                   height: '44px', 
                   borderRadius: '50%', 
                   background: 'rgba(255,255,255,0.2)', 
                   backdropFilter: 'blur(10px)', 
                   display: 'flex', 
                   alignItems: 'center', 
                   justifyContent: 'center', 
                   border: '1px solid rgba(255,255,255,0.2)',
                   color: '#FAF9F6'
                 }}>
                    <Plus size={24} />
                 </div>
              </div>
            </div>

            {/* Graphical Text Overlay - Huge Initial Letter */}
            <div 
              className="carousel-card-bg-text"
              style={{
                position: 'absolute',
                bottom: '-5%',
                right: '-5%',
                fontWeight: 900,
                opacity: 0.12,
                pointerEvents: 'none',
                transform: 'rotate(-10deg)',
                color: 'var(--color-accent-oak)', // Muted Oak for the background graphic
                userSelect: 'none',
                zIndex: 1
              }}
            >
              {item.title.charAt(0)}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const FlavorSection: React.FC = () => {
  return (
    <section id="flavors" style={{ padding: '6rem 0', backgroundColor: 'var(--color-bg-light)' }}>
      <Carousel title="Flavours & Coal" items={flavorData} />
      <Carousel title="Specials" items={specialsData} />
    </section>
  );
};

export default FlavorSection;
