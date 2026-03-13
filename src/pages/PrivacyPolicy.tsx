import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { ArrowLeft, Mail } from 'lucide-react';

const PrivacyPolicy: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ backgroundColor: 'var(--color-bg-light)', minHeight: '100vh' }}>
      <Navbar />
      <main className="privacy-main" style={{ backgroundColor: 'var(--color-bg-light)' }}>
        <style>{`
          .privacy-main {
            padding: 8rem 1.5rem 4rem;
          }
          @media (min-width: 768px) {
            .privacy-main {
              padding: 12rem 2rem 8rem;
            }
          }
        `}</style>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <Link 
            to="/" 
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              color: 'var(--color-accent-oak)', 
              textDecoration: 'none', 
              fontWeight: 600,
              marginBottom: '2rem',
              fontSize: '0.9rem'
            }}
          >
            <ArrowLeft size={16} /> Back to Home
          </Link>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ fontSize: 'clamp(2.5rem, 8vw, 4rem)', fontWeight: 700, marginBottom: '4rem', letterSpacing: '-0.02em' }}
          >
            Privacy Policy.
          </motion.h1>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', color: '#424245', lineHeight: 1.6, fontSize: '1.1rem' }}>
            <section>
              <h2 style={{ color: '#1d1d1f', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: 600 }}>1. Introduction</h2>
              <p>
                At Shisha by Cozy, we respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.
              </p>
            </section>

            <section>
              <h2 style={{ color: '#1d1d1f', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: 600 }}>2. The Data We Collect</h2>
              <p>
                We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
              </p>
              <ul style={{ paddingLeft: '1.5rem', marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                <li><strong>Identity Data:</strong> Includes your full name provided during the booking process.</li>
                <li><strong>Contact Data:</strong> Includes delivery address, house numbers, and telephone numbers used for M-Pesa transactions.</li>
                <li><strong>Transaction Data:</strong> Includes details about booking fee payments and service history.</li>
                <li><strong>Technical Data:</strong> Includes device information and browser settings to optimize your high-end browsing experience.</li>
              </ul>
            </section>

            <section>
              <h2 style={{ color: '#1d1d1f', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: 600 }}>3. How We Use Your Data</h2>
              <p>
                We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
              </p>
              <ul style={{ paddingLeft: '1.5rem', marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                <li>To process and deliver your shisha experience to your Tsavo address.</li>
                <li>To facilitate secure M-Pesa STK push notifications for booking confirmations.</li>
                <li>To communicate with you via our Personal Concierge service.</li>
              </ul>
            </section>

            <section>
              <h2 style={{ color: '#1d1d1f', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: 600 }}>4. Data Security</h2>
              <p>
                We have implemented rigorous security measures to prevent your personal data from being accidentally lost, used, or accessed in an unauthorized way. Booking details are stored securely and accessed only by authorized concierge staff.
              </p>
            </section>

            <section style={{ 
              background: 'rgba(0,0,0,0.02)', 
              padding: '2.5rem', 
              borderRadius: '24px', 
              border: '1px solid rgba(0,0,0,0.05)',
              marginTop: '2rem'
            }}>
              <h2 style={{ color: '#1d1d1f', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: 600 }}>5. Contact Our Concierge</h2>
              <p style={{ marginBottom: '1.5rem' }}>
                If you have any questions regarding this policy or your data, please reach out to our dedicated support channel.
              </p>
              <a 
                href="mailto:shishabycozy.uk@hotmail.com" 
                style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '0.8rem', 
                  backgroundColor: '#000', 
                  color: '#fff', 
                  padding: '1rem 2rem', 
                  borderRadius: '12px', 
                  textDecoration: 'none', 
                  fontWeight: 600,
                  fontSize: '1rem'
                }}
              >
                <Mail size={18} /> shishabycozy.uk@hotmail.com
              </a>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
