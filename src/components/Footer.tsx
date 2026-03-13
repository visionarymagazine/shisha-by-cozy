import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer style={{ backgroundColor: '#fff', padding: '4rem 2rem', borderTop: '1px solid #eee' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '4rem' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem' }}>
          <div style={{ flex: '1 1 250px' }}>
             <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontFamily: 'var(--font-display)' }}>shisha</h3>
             <p style={{ color: '#666', lineHeight: '1.6', marginBottom: '1.5rem' }}>
               Crafting the perfect smoke. Premium shisha delivery at your fingertips.
             </p>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: '#666', fontSize: '0.9rem' }}>
                   <Phone size={16} />
                   <span>0746289906 / 0719279545</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: '#666', fontSize: '0.9rem' }}>
                   <Mail size={16} />
                   <span>shishabycozy.uk@hotmail.com</span>
                </div>
             </div>
          </div>

          <div style={{ flex: '1 1 150px' }}>
            <h4 style={{ fontWeight: '600', marginBottom: '1.5rem' }}>Explore</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <li><a href="#products" style={{ textDecoration: 'none', color: '#666', fontSize: '0.95rem' }}>Collection</a></li>
              <li><a href="#about" style={{ textDecoration: 'none', color: '#666', fontSize: '0.95rem' }}>About Us</a></li>
              <li><a href="#contact" style={{ textDecoration: 'none', color: '#666', fontSize: '0.95rem' }}>Concierge</a></li>
            </ul>
          </div>

          <div style={{ flex: '1 1 150px' }}>
            <h4 style={{ fontWeight: '600', marginBottom: '1.5rem' }}>Legal</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <li><Link to="/privacy" style={{ textDecoration: 'none', color: '#666', fontSize: '0.95rem' }}>Privacy Policy</Link></li>
              <li><Link to="/terms" style={{ textDecoration: 'none', color: '#666', fontSize: '0.95rem' }}>Terms of Service</Link></li>
            </ul>
          </div>

          <div style={{ flex: '1 1 200px' }}>
            <h4 style={{ fontWeight: '600', marginBottom: '1.5rem' }}>Location</h4>
            <p style={{ color: '#666', fontSize: '0.95rem', lineHeight: '1.6' }}>
              Serving Tsavo and surrounding areas. Premium doorstep delivery.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f5f5f5', paddingTop: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ color: '#aaa', fontSize: '0.85rem' }}>© 2026 Shisha Inc. All rights reserved.</p>
          <p style={{ fontFamily: 'var(--font-script)', color: 'var(--color-accent-oak)', fontSize: '1.2rem' }}>Handcrafted by Cozy</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
