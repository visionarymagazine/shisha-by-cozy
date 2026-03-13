import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { ArrowLeft, ShieldAlert } from 'lucide-react';

const TermsOfService: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ backgroundColor: 'var(--color-bg-light)', minHeight: '100vh' }}>
      <Navbar />
      <main className="terms-main" style={{ backgroundColor: 'var(--color-bg-light)' }}>
        <style>{`
          .terms-main {
            padding: 8rem 1.5rem 4rem;
          }
          @media (min-width: 768px) {
            .terms-main {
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
            Terms of Service.
          </motion.h1>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', color: '#424245', lineHeight: 1.6, fontSize: '1.1rem' }}>
            <section>
              <h2 style={{ color: '#1d1d1f', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: 600 }}>1. Agreement to Terms</h2>
              <p>
                By accessing or using our shisha booking platform, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, then you may not access the service.
              </p>
            </section>

            <section>
              <h2 style={{ color: '#1d1d1f', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: 600 }}>2. Equipment Hire & Responsibility</h2>
              <p>
                All shisha equipment remains the exclusive property of Shisha by Cozy. By booking our services, you accept full responsibility for the care and safety of all equipment provided during the rental period.
              </p>
              
              <div style={{ 
                marginTop: '2rem', 
                padding: '2.5rem', 
                background: '#fff', 
                borderRadius: '32px', 
                borderLeft: '8px solid #ff3b30',
                boxShadow: '0 10px 40px rgba(0,0,0,0.03)',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem', color: '#ff3b30' }}>
                   <ShieldAlert size={24} />
                   <h4 style={{ fontWeight: 700, fontSize: '1.2rem' }}>Liability Disclosure</h4>
                </div>
                <p style={{ fontStyle: 'italic', color: '#1d1d1f', fontWeight: 600, fontSize: '1.15rem', lineHeight: 1.5 }}>
                  "In the event that authorities seize or intervene during your possession of the equipment, you shall be held solely liable for any legal consequences, fines, or loss of property. Shisha by Cozy is not responsible for any legal issues arising from your use or possession of the equipment in your chosen location."
                </p>
              </div>
            </section>

            <section>
              <h2 style={{ color: '#1d1d1f', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: 600 }}>3. Damage & Loss Fees</h2>
              <p>
                Any damage, breakage, or loss of components will incur a standard replacement fee of <strong>Kshs 10,000/=</strong>. This fee is non-negotiable and must be settled immediately upon notification.
              </p>
            </section>

            <section>
              <h2 style={{ color: '#1d1d1f', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: 600 }}>4. Age Verification</h2>
              <p>
                Our services are restricted to individuals aged 18 and above. A valid national ID or passport must be presented upon delivery. We maintain a zero-tolerance policy regarding underage service.
              </p>
            </section>

            <section>
              <h2 style={{ color: '#1d1d1f', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: 600 }}>5. Booking & Payments</h2>
              <p>
                A non-refundable booking fee is required to secure your reservation. This fee is processed via M-Pesa STK push. The remaining balance must be cleared in full upon arrival of the concierge staff.
              </p>
            </section>

            <section style={{ 
              marginTop: '3rem', 
              paddingTop: '3rem', 
              borderTop: '1px solid #eee',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem'
            }}>
              <p style={{ fontSize: '0.95rem', opacity: 0.6 }}>
                Last Updated: March 2026. For legal inquiries, please contact:
              </p>
              <a 
                href="mailto:shishabycozy.uk@hotmail.com" 
                style={{ 
                  color: '#0071e3', 
                  textDecoration: 'none', 
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                shishabycozy.uk@hotmail.com
              </a>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TermsOfService;
