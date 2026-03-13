import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, Mail, Check, Smartphone } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CustomerCare: React.FC = () => {
  const [message, setMessage] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [sent, setSent] = useState(false);
  const { addConciergeMessage } = useCart();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && contactInfo.trim()) {
      addConciergeMessage(message, contactInfo);
      setSent(true);
      setTimeout(() => {
        setSent(false);
        setMessage('');
        setContactInfo('');
      }, 3000);
    } else if (!contactInfo.trim()) {
      alert('Please provide your contact information.');
    }
  };

  return (
    <section 
      id="contact" 
      style={{ 
        backgroundColor: '#1D1D1F', 
        color: '#fff', 
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        position: 'relative'
      }}
    >
      <style>{`
        #contact {
          padding: 5rem 1.5rem;
        }
        .contact-container {
          gap: 3rem !important;
        }
        .contact-grid {
          grid-template-columns: 1fr !important;
          gap: 3rem !important;
        }
        @media (min-width: 768px) {
          #contact {
            padding: 8rem 2rem;
          }
          .contact-container {
            gap: 5rem !important;
          }
          .contact-grid {
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)) !important;
            gap: 4rem !important;
          }
        }
      `}</style>
      <div className="contact-container" style={{ maxWidth: '1100px', width: '100%', display: 'flex', flexDirection: 'column', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'left' }}
        >
          <p style={{ color: 'var(--color-accent-oak)', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1.2rem', fontSize: '0.85rem' }}>
            Personal Concierge
          </p>
          <h2 style={{ fontSize: 'clamp(2.5rem, 7vw, 6rem)', fontWeight: 600, letterSpacing: '-0.05em', marginBottom: '1.2rem', color: '#fff', lineHeight: 1 }}>
            How can we <br />
            assist you?
          </h2>
        </motion.div>

        <div className="contact-grid" style={{ display: 'grid' }}>
          
          {/* Form */}
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2, duration: 0.8 }}
          >
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ position: 'relative' }}>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your requirements..."
                  rows={4}
                  style={{
                    width: '100%',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '24px',
                    padding: '2rem',
                    color: '#fff',
                    fontSize: '1.1rem',
                    resize: 'none',
                    outline: 'none',
                    fontFamily: 'inherit',
                    transition: 'all 0.3s ease',
                    fontWeight: 400,
                    marginBottom: '1rem'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'var(--color-accent-oak)';
                    e.target.style.background = 'rgba(255,255,255,0.05)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(255,255,255,0.1)';
                    e.target.style.background = 'rgba(255,255,255,0.03)';
                  }}
                />
                
                <div style={{ position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '1.5rem', top: '50%', transform: 'translateY(-50%)', opacity: 0.4 }}>
                    <Smartphone size={20} />
                  </div>
                  <input 
                    type="text"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="Your Email or Phone Number"
                    style={{
                      width: '100%',
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '20px',
                      padding: '1.2rem 1.2rem 1.2rem 3.5rem',
                      color: '#fff',
                      fontSize: '1rem',
                      outline: 'none',
                      fontFamily: 'inherit',
                      transition: 'all 0.3s ease'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'var(--color-accent-oak)';
                      e.target.style.background = 'rgba(255,255,255,0.05)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'rgba(255,255,255,0.1)';
                      e.target.style.background = 'rgba(255,255,255,0.03)';
                    }}
                  />
                </div>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={sent}
                style={{
                  padding: '1.4rem',
                  borderRadius: '50px',
                  border: 'none',
                  background: sent ? '#32d74b' : '#fff',
                  color: sent ? '#fff' : '#000',
                  fontSize: '1rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.8rem',
                  transition: 'background 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                  marginTop: '1rem'
                }}
              >
                {sent ? (
                  <>
                    <Check size={20} /> Request Sent
                  </>
                ) : (
                  <>
                    Connect with Concierge <Send size={18} />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Details */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '3rem', justifyContent: 'flex-start', paddingTop: '1rem' }}
          >
            <div className="contact-item" style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem' }}>
              <div style={{ color: 'var(--color-accent-oak)' }}>
                <Phone size={24} strokeWidth={1.5} />
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '0.25rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Direct Line</p>
                <p style={{ fontSize: '1.2rem', fontWeight: 500 }}>0746289906 / 0719279545</p>
              </div>
            </div>

            <div className="contact-item" style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem' }}>
              <div style={{ color: 'var(--color-accent-oak)' }}>
                <Mail size={24} strokeWidth={1.5} />
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '0.25rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Email</p>
                <p style={{ fontSize: '1.2rem', fontWeight: 500 }}>shishabycozy.uk@hotmail.com</p>
              </div>
            </div>

            <div style={{ marginTop: '2rem', padding: '2rem', borderRadius: '24px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
               <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                 Our concierge service is available from 10:00 AM to 2:00 AM daily. 
                 Average response time for new requests is under 15 minutes.
               </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CustomerCare;
