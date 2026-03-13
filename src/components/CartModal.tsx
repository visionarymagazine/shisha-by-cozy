import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag, ArrowRight, Calendar, Smartphone, CheckCircle2, MapPin, User, Info, Zap, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { format } from 'date-fns';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';

const CartModal: React.FC = () => {
  const { 
    cart, 
    removeFromCart, 
    updateQuantity, 
    cartTotal, 
    dueNow, 
    payLater, 
    isCartOpen, 
    setIsCartOpen,
    bookingDetails,
    setBookingDetails,
    completeBooking,
    unavailableDates,
    fullDates
  } = useCart();

  const [step, setStep] = useState<'bag' | 'details' | 'checkout'>('bag');
  const [isProcessing, setIsProcessing] = useState(false);

  const modalVariants = {
    hidden: { x: '100%', transition: { type: 'spring', damping: 25, stiffness: 200 } },
    visible: { x: 0, transition: { type: 'spring', damping: 25, stiffness: 200 } }
  } as const;

  const stepVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  const handleNext = () => {
    if (step === 'bag') setStep('details');
    else if (step === 'details') setStep('checkout');
  };

  const handleBack = () => {
    if (step === 'details') setStep('bag');
    else if (step === 'checkout') setStep('details');
  };

  const isDateDisabled = (date: Date) => {
    const dateStr = date.toISOString();
    return unavailableDates.includes(dateStr) || fullDates.includes(dateStr);
  };

  // Strict 10 digit validation for M-Pesa
  const isPhoneValid = bookingDetails.phone.length === 10 && /^\d+$/.test(bookingDetails.phone);
  const isDetailsValid = bookingDetails.date && bookingDetails.customerName.trim() !== '' && isPhoneValid;

  const handlePayment = () => {
    setIsProcessing(true);
    
    // Simulate M-Pesa STK Push response time
    setTimeout(() => {
      setIsProcessing(false);
      completeBooking();
      alert(`Success! STK Push sent to ${bookingDetails.phone}. Please enter your M-Pesa PIN to confirm the Kshs ${dueNow.toLocaleString()} booking fee.`);
      setStep('bag');
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !isProcessing && setIsCartOpen(false)}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundColor: 'rgba(0,0,0,0.3)',
              backdropFilter: 'blur(10px)',
              zIndex: 999
            }}
          />
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="cart-modal"
            style={{
              position: 'fixed',
              backgroundColor: 'rgba(255, 255, 255, 0.85)',
              backdropFilter: 'blur(50px) saturate(200%)',
              border: '1px solid rgba(255, 255, 255, 0.4)',
              borderRadius: '32px',
              zIndex: 1000,
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 30px 60px rgba(0,0,0,0.12)',
              overflow: 'hidden'
            }}
          >
            <style>{`
              .cart-modal {
                top: 0.5rem;
                right: 0.5rem;
                bottom: 0.5rem;
                width: calc(100% - 1rem);
                max-width: 500px;
              }
              .cart-content {
                padding: 0 1.5rem;
              }
              .cart-header {
                padding: 1.5rem;
              }
              .cart-footer {
                padding: 1.5rem;
              }
              .rdp {
                margin: 0;
                --rdp-cell-size: 40px;
              }
              @media (min-width: 768px) {
                .cart-modal {
                  top: 1rem;
                  right: 1rem;
                  bottom: 1rem;
                  width: calc(100% - 2rem);
                }
                .cart-content {
                  padding: 0 2rem;
                }
                .cart-header {
                  padding: 2rem;
                }
                .cart-footer {
                  padding: 2rem;
                }
                .rdp {
                  --rdp-cell-size: 45px;
                }
              }
            `}</style>
            {/* Header */}
            <div className="cart-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  {step !== 'bag' && !isProcessing && (
                    <button onClick={handleBack} style={{ background: 'none', border: 'none', cursor: 'pointer', opacity: 0.5, display: 'flex' }}>
                       <ArrowRight style={{ transform: 'rotate(180deg)' }} size={20} />
                    </button>
                  )}
                  <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
                      {step === 'bag' ? 'Bag' : step === 'details' ? 'Booking' : 'Checkout'}
                    </h2>
                  </div>
               </div>
               <button 
                 onClick={() => !isProcessing && setIsCartOpen(false)}
                 style={{ background: 'rgba(0,0,0,0.05)', border: 'none', borderRadius: '50%', padding: '0.6rem', cursor: 'pointer', display: 'flex' }}
               >
                 <X size={20} />
               </button>
            </div>

            {/* Content Container */}
            <div className="cart-content" style={{ flex: 1, overflowY: 'auto' }}>
              <AnimatePresence mode="wait">
                {step === 'bag' && (
                  <motion.div 
                    key="bag"
                    variants={stepVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
                  >
                    {cart.length === 0 ? (
                      <div style={{ padding: '4rem 0', textAlign: 'center', opacity: 0.3 }}>
                         <ShoppingBag size={64} style={{ marginBottom: '1rem' }} />
                         <p>Your bag is empty</p>
                      </div>
                    ) : (
                      cart.map((item) => (
                        <div key={item.id} style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                          <div style={{ width: '90px', height: '90px', borderRadius: '20px', background: item.type === 'express' ? 'linear-gradient(135deg, #1d1d1f 0%, #434343 100%)' : 'rgba(0,0,0,0.03)', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                             {item.type === 'express' ? (
                               <Zap color="#ffe66d" fill="#ffe66d" size={32} />
                             ) : (
                               <img src={item.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                             )}
                          </div>
                          <div style={{ flex: 1 }}>
                             <h4 style={{ fontWeight: 600, fontSize: '1.1rem' }}>{item.name}</h4>
                             <p style={{ fontSize: '0.9rem', opacity: 0.5 }}>{item.type.toUpperCase()}</p>
                             <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.6rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', background: 'rgba(0,0,0,0.05)', padding: '4px 12px', borderRadius: '20px' }}>
                                   <button onClick={() => updateQuantity(item.id, -1)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}><Minus size={14} /></button>
                                   <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>{item.quantity}</span>
                                   <button onClick={() => updateQuantity(item.id, 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}><Plus size={14} /></button>
                                </div>
                                <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', color: '#ff3b30', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer' }}>Remove</button>
                             </div>
                          </div>
                          <div style={{ fontWeight: 700 }}>Kshs {(item.price * item.quantity).toLocaleString()}</div>
                        </div>
                      ))
                    )}
                  </motion.div>
                )}

                {step === 'details' && (
                  <motion.div 
                    key="details"
                    variants={stepVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <style>{`
                        .rdp { --rdp-accent-color: #0071e3; margin: 0; }
                        .rdp-day_selected { background-color: #0071e3 !important; }
                        .day-unavail { color: #ff3b30 !important; text-decoration: line-through; opacity: 0.3; }
                        .day-full { color: #ff9500 !important; font-weight: 800; }
                      `}</style>
                      <DayPicker
                        mode="single"
                        selected={bookingDetails.date || undefined}
                        onSelect={(date) => setBookingDetails({ ...bookingDetails, date: date || null })}
                        disabled={[{ before: new Date() }, isDateDisabled]}
                        modifiers={{ unavail: unavailableDates.map(d => new Date(d)), full: fullDates.map(d => new Date(d)) }}
                        modifiersClassNames={{ unavail: 'day-unavail', full: 'day-full' }}
                      />
                    </div>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                       <InputBox 
                         icon={<User size={18} />} 
                         label="FULL NAME" 
                         placeholder="e.g. John Doe" 
                         required 
                         value={bookingDetails.customerName}
                         onChange={(val) => setBookingDetails({ ...bookingDetails, customerName: val })}
                       />
                       <InputBox 
                         icon={<Smartphone size={18} />} 
                         label="CONTACT INFO (M-PESA)" 
                         placeholder="e.g. 0712345678" 
                         required 
                         value={bookingDetails.phone}
                         maxLength={10}
                         onChange={(val) => setBookingDetails({ ...bookingDetails, phone: val.replace(/\D/g, '').slice(0, 10) })}
                       />
                       <InputBox 
                         icon={<MapPin size={18} />} 
                         label="ADDRESS (TSAVO PHASE & HOUSE NO)" 
                         placeholder="e.g. Tsavo Phase 2, Room A4" 
                         value={bookingDetails.address}
                         onChange={(val) => setBookingDetails({ ...bookingDetails, address: val })}
                       />
                       <div style={{ 
                         display: 'flex', 
                         flexDirection: 'column', 
                         gap: '0.5rem', 
                         background: 'rgba(0,0,0,0.03)', 
                         padding: '1.2rem', 
                         borderRadius: '20px'
                       }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', opacity: 0.5 }}>
                             <Info size={18} />
                             <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>ADDITIONAL INFO</span>
                          </div>
                          <textarea 
                            placeholder="Any special requests or instructions..."
                            value={bookingDetails.additionalInfo}
                            onChange={(e) => setBookingDetails({ ...bookingDetails, additionalInfo: e.target.value })}
                            style={{ 
                              width: '100%', 
                              height: '60px', 
                              background: 'none', 
                              border: 'none', 
                              outline: 'none', 
                              fontSize: '0.95rem', 
                              resize: 'none',
                              fontFamily: 'inherit'
                            }}
                          />
                       </div>
                    </div>
                  </motion.div>
                )}

                {step === 'checkout' && (
                  <motion.div 
                    key="checkout"
                    variants={stepVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}
                  >
                     <div>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '1.5rem' }}>Payment Summary</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                           <div style={{ display: 'flex', justifyContent: 'space-between', opacity: 0.6 }}>
                              <span>Bag Total</span>
                              <span>Kshs {cartTotal.toLocaleString()}</span>
                           </div>
                           <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1.5rem', background: 'rgba(0,0,0,0.03)', borderRadius: '20px' }}>
                              <div style={{ display: 'flex', gap: '0.8rem' }}>
                                 <CheckCircle2 color="#34c759" size={20} />
                                 <div>
                                    <span style={{ fontWeight: 600, display: 'block' }}>Due Now (Booking Fee)</span>
                                    <span style={{ fontSize: '0.8rem', opacity: 0.5 }}>Confirm with M-Pesa to book</span>
                                 </div>
                              </div>
                              <span style={{ fontSize: '1.2rem', fontWeight: 700 }}>Kshs {dueNow.toLocaleString()}</span>
                           </div>
                           <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 1rem', fontSize: '0.9rem', opacity: 0.6 }}>
                              <span>Pay Later (On Arrival)</span>
                              <span>Kshs {payLater.toLocaleString()}</span>
                           </div>
                        </div>
                     </div>

                     <div style={{ background: '#f5f5f7', padding: '1.5rem', borderRadius: '24px', border: '1px solid rgba(0,0,0,0.05)' }}>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                           <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <User size={16} opacity={0.5} />
                           </div>
                           <span style={{ fontWeight: 600 }}>{bookingDetails.customerName}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                           <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <Smartphone size={16} opacity={0.5} />
                           </div>
                           <span style={{ fontWeight: 600 }}>{bookingDetails.phone}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                           <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <Calendar size={16} opacity={0.5} />
                           </div>
                           <span style={{ fontWeight: 600 }}>{bookingDetails.date ? format(bookingDetails.date, 'EEEE, MMM do') : ''}</span>
                        </div>
                     </div>

                     {isProcessing && (
                       <motion.div 
                         initial={{ opacity: 0 }}
                         animate={{ opacity: 1 }}
                         style={{ textAlign: 'center', padding: '1rem' }}
                       >
                          <Loader2 className="animate-spin" style={{ margin: '0 auto 1rem', color: '#34c759' }} />
                          <p style={{ fontWeight: 600, color: '#34c759' }}>Processing M-Pesa Prompt...</p>
                       </motion.div>
                     )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="cart-footer" style={{ background: 'rgba(255,255,255,0.6)', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
               {step === 'bag' && (
                 <button 
                  onClick={handleNext}
                  disabled={cart.length === 0}
                  style={{ 
                   width: '100%', padding: '1.2rem', borderRadius: '18px', background: cart.length === 0 ? '#ccc' : '#000', color: '#fff', border: 'none', fontWeight: 600, cursor: cart.length === 0 ? 'not-allowed' : 'pointer', fontSize: '1.1rem', transition: 'all 0.3s'
                 }}>
                   Check Out
                 </button>
               )}
               {step === 'details' && (
                 <button 
                  onClick={handleNext}
                  disabled={!isDetailsValid}
                  style={{ 
                   width: '100%', padding: '1.2rem', borderRadius: '18px', background: isDetailsValid ? '#0071e3' : '#ccc', color: '#fff', border: 'none', fontWeight: 600, cursor: !isDetailsValid ? 'not-allowed' : 'pointer', fontSize: '1.1rem', transition: 'all 0.3s'
                 }}>
                   Done
                 </button>
               )}
               {step === 'checkout' && (
                 <button 
                  onClick={handlePayment}
                  disabled={isProcessing}
                  style={{ 
                   width: '100%', padding: '1.2rem', borderRadius: '18px', background: '#34c759', color: '#fff', border: 'none', fontWeight: 700, fontSize: '1.1rem', transition: 'all 0.3s', cursor: isProcessing ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem'
                 }}>
                   {isProcessing ? 'Processing...' : `Pay Kshs ${dueNow.toLocaleString()}`}
                 </button>
               )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

interface InputBoxProps {
  icon: React.ReactNode;
  label: string;
  placeholder: string;
  required?: boolean;
  value: string;
  maxLength?: number;
  onChange: (val: string) => void;
}

const InputBox: React.FC<InputBoxProps> = ({ icon, label, placeholder, required, value, maxLength, onChange }) => (
  <div style={{ 
    display: 'flex', 
    flexDirection: 'column', 
    gap: '0.5rem', 
    background: 'rgba(0,0,0,0.03)', 
    padding: '1rem 1.2rem', 
    borderRadius: '20px',
    border: required && value.trim() === '' ? '1px solid rgba(255,59,48,0.1)' : '1px solid transparent'
  }}>
     <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', opacity: 0.5 }}>
        {icon}
        <span style={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.05em' }}>{label} {required && '*'}</span>
     </div>
     <input 
       type="text" 
       placeholder={placeholder} 
       value={value}
       maxLength={maxLength}
       onChange={(e) => onChange(e.target.value)}
       style={{ background: 'none', border: 'none', outline: 'none', fontSize: '1rem', fontWeight: 500, width: '100%' }}
     />
  </div>
);

export default CartModal;
