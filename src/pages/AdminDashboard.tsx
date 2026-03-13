import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  Calendar as CalendarIcon, 
  Lock, 
  TrendingUp, 
  MapPin, 
  Clock,
  LogOut,
  MessageSquare,
  Mail,
  Reply,
  Smartphone,
  LayoutGrid,
  GripVertical,
  ChevronLeft,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { format, addDays, startOfDay, isSameDay } from 'date-fns';
import { DayPicker } from 'react-day-picker';

const thStyle: React.CSSProperties = { padding: '1.5rem 2.5rem', fontSize: '0.85rem', fontWeight: 800, opacity: 0.4, letterSpacing: '0.12em', textTransform: 'uppercase' };
const tdStyle: React.CSSProperties = { padding: '2.5rem', verticalAlign: 'top' };

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const colors: any = {
    pending: { bg: '#fff9e6', text: '#ff9500' },
    confirmed: { bg: '#e6f7ff', text: '#0071e3' },
    delivered: { bg: '#f2ffed', text: '#34c759' },
    cancelled: { bg: '#fff2f0', text: '#ff3b30' }
  };
  const config = colors[status] || colors.pending;
  return (
    <span style={{ 
      padding: '8px 16px', borderRadius: '14px', fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase',
      background: config.bg, color: config.text, display: 'inline-block', marginTop: '0.8rem', letterSpacing: '0.08em'
    }}>
      {status}
    </span>
  );
};

const LegendCard: React.FC<{ color: string; title: string; desc: string }> = ({ color, title, desc }) => (
  <div style={{ padding: '2.5rem', background: '#fff', borderRadius: '35px', borderLeft: `10px solid ${color}`, boxShadow: '0 10px 30px rgba(0,0,0,0.03)', border: '1px solid #f2f2f7' }}>
     <h4 style={{ color, marginBottom: '0.8rem', fontWeight: 800, fontSize: '1.3rem', letterSpacing: '-0.02em' }}>{title}</h4>
     <p style={{ fontSize: '1.1rem', color: '#86868b', lineHeight: 1.6 }}>{desc}</p>
  </div>
);

interface SidebarLinkProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  badge?: number;
}

const SidebarLink: React.FC<SidebarLinkProps> = ({ active, onClick, icon, label, badge }) => (
  <button 
    onClick={onClick}
    style={{ 
      display: 'flex', alignItems: 'center', gap: '1.2rem', padding: '1.5rem 2rem', borderRadius: '24px', border: 'none', 
      background: active ? '#1d1d1f' : 'transparent', 
      color: active ? '#fff' : '#86868b', 
      fontWeight: active ? 700 : 600, 
      cursor: 'pointer',
      transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
      position: 'relative',
      width: '100%',
      justifyContent: 'flex-start',
      fontSize: '1.1rem',
      boxShadow: active ? '0 15px 30px rgba(0,0,0,0.12)' : 'none'
    }}
  >
    <span style={{ opacity: active ? 1 : 0.6 }}>{icon}</span>
    <span style={{ flex: 1, textAlign: 'left' }}>{label}</span>
    {badge && (
      <span style={{ background: '#ff3b30', color: '#fff', fontSize: '0.8rem', padding: '4px 12px', borderRadius: '14px', fontWeight: 900, boxShadow: '0 4px 10px rgba(255,59,48,0.3)' }}>
        {badge}
      </span>
    )}
  </button>
);

const StatCard: React.FC<{ label: string; value: string; color: string }> = ({ label, value, color }) => (
  <div style={{ 
    background: '#fff', 
    padding: '3rem', 
    borderRadius: '40px', 
    boxShadow: '0 20px 60px rgba(0,0,0,0.04)', 
    position: 'relative', 
    overflow: 'hidden',
    border: '1px solid #f2f2f7'
  }}>
    <div style={{ position: 'absolute', top: 0, left: 0, width: '8px', height: '100%', background: color }} />
    <p style={{ fontSize: '0.9rem', color: '#86868b', fontWeight: 800, textTransform: 'uppercase', marginBottom: '1.2rem', letterSpacing: '0.18em' }}>{label}</p>
    <p style={{ fontSize: '2.8rem', fontWeight: 800, letterSpacing: '-0.04em', color: '#1d1d1f' }}>{value}</p>
  </div>
);

const AdminDashboard: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'schedule' | 'bookings' | 'calendar' | 'messages'>('overview');
  const { 
    bookings, 
    updateBookingStatus, 
    updateBookingDate,
    unavailableDates, 
    fullDates, 
    toggleDateStatus,
    conciergeMessages,
    updateMessageStatus
  } = useCart();

  const [draggedBookingId, setDraggedBookingId] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'Voldemort(578)') {
      setIsAuthenticated(true);
    } else {
      alert('Access Denied: Incorrect Password');
    }
  };

  // Schedule Board Logic - 60 Day (2 Months) Rolling Window
  const [scheduleDays, setScheduleDays] = useState<Date[]>([]);

  useEffect(() => {
    const updateDays = () => {
      const today = startOfDay(new Date());
      const days = Array.from({ length: 60 }, (_, i) => addDays(today, i));
      setScheduleDays(days);
    };

    updateDays();
    const interval = setInterval(updateDays, 60000); 
    return () => clearInterval(interval);
  }, []);

  const onDrop = (e: React.DragEvent<HTMLDivElement>, date: Date) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('bookingId');
    if (id) {
      const normalizedDate = new Date(date);
      normalizedDate.setHours(0,0,0,0);
      updateBookingDate(id, normalizedDate.toISOString());
    }
    setDraggedBookingId(null);
  };

  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const scrollBoard = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const amount = direction === 'left' ? -600 : 600;
      scrollContainerRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  if (!isAuthenticated) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ 
            padding: '4rem', 
            background: 'rgba(255, 255, 255, 0.8)', 
            backdropFilter: 'blur(40px)',
            borderRadius: '40px', 
            boxShadow: '0 30px 100px rgba(0,0,0,0.08)', 
            textAlign: 'center', 
            width: '100%',
            maxWidth: '450px',
            zIndex: 1,
            border: '1px solid rgba(255,255,255,0.4)'
          }}
        >
          <div style={{ background: '#1d1d1f', color: '#fff', width: '70px', height: '70px', borderRadius: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2.5rem', boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }}>
            <Lock size={32} />
          </div>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 700, marginBottom: '0.8rem', letterSpacing: '-0.03em' }}>Authorized Access</h2>
          <p style={{ color: '#86868b', marginBottom: '3rem', fontSize: '1.1rem' }}>Please enter the administrative password.</p>
          <form onSubmit={handleLogin}>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ padding: '1.4rem', width: '100%', borderRadius: '20px', border: '1px solid #e5e5e7', marginBottom: '1.5rem', outline: 'none', fontSize: '1.2rem', textAlign: 'center', background: '#fff', letterSpacing: '0.2em' }}
            />
            <button type="submit" style={{ padding: '1.4rem', width: '100%', background: '#1d1d1f', color: '#fff', border: 'none', borderRadius: '20px', fontWeight: 600, cursor: 'pointer', fontSize: '1.1rem', transition: 'all 0.3s' }}>
              Unlock Dashboard
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  const totalRevenue = bookings.reduce((acc, b) => acc + b.total, 0);
  const totalDeposits = bookings.reduce((acc, b) => acc + b.dueNow, 0);
  const newMessages = conciergeMessages.filter(m => m.status === 'new').length;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', position: 'relative', overflowX: 'hidden' }}>
      
      {/* Sidebar - Apple Dock Style */}
      <div style={{ 
        width: '300px', 
        background: 'rgba(255, 255, 255, 0.7)', 
        backdropFilter: 'blur(40px) saturate(180%)',
        borderRight: '1px solid rgba(0,0,0,0.05)', 
        padding: '3rem 2rem', 
        display: 'flex', 
        flexDirection: 'column', 
        position: 'fixed', 
        height: '100vh', 
        zIndex: 10 
      }}>
        <div style={{ marginBottom: '4rem' }}>
           <h1 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.05em', color: '#1d1d1f' }}>
             shisha<span style={{ color: 'var(--color-accent-oak)' }}>.</span>
           </h1>
           <p style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-accent-oak)', letterSpacing: '0.1em', marginTop: '0.2rem' }}>
             Admin Terminal
           </p>
        </div>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', flex: 1 }}>
          <SidebarLink active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} icon={<TrendingUp size={22} />} label="Overview" />
          <SidebarLink active={activeTab === 'schedule'} onClick={() => setActiveTab('schedule')} icon={<LayoutGrid size={22} />} label="Schedule Board" />
          <SidebarLink active={activeTab === 'bookings'} onClick={() => setActiveTab('bookings')} icon={<Users size={22} />} label="Bookings" />
          <SidebarLink active={activeTab === 'calendar'} onClick={() => setActiveTab('calendar')} icon={<CalendarIcon size={22} />} label="Availability" />
          <SidebarLink 
            active={activeTab === 'messages'} 
            onClick={() => setActiveTab('messages')} 
            icon={<MessageSquare size={22} />} 
            label="Concierge" 
            badge={newMessages > 0 ? newMessages : undefined}
          />
        </nav>

        <button 
          onClick={() => setIsAuthenticated(false)} 
          style={{ 
            display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.2rem', background: 'rgba(255,59,48,0.05)', 
            border: 'none', color: '#ff3b30', fontWeight: 700, borderRadius: '18px', cursor: 'pointer', marginTop: 'auto',
            transition: 'all 0.3s'
          }}
        >
          <LogOut size={20} /> Logout
        </button>
      </div>

      {/* Main Content Area */}
      <div style={{ flex: 1, padding: '4rem 5rem', marginLeft: '300px', position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div 
                key="overview"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <header style={{ marginBottom: '4rem' }}>
                  <h2 style={{ fontSize: '3.5rem', fontWeight: 700, letterSpacing: '-0.04em', marginBottom: '0.5rem' }}>Good Morning, Admin.</h2>
                  <p style={{ fontSize: '1.2rem', color: '#86868b' }}>Here's the current state of Shisha by Cozy.</p>
                </header>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
                   <StatCard label="Projected Revenue" value={`Kshs ${totalRevenue.toLocaleString()}`} color="#0071e3" />
                   <StatCard label="Total Deposits" value={`Kshs ${totalDeposits.toLocaleString()}`} color="#34c759" />
                   <StatCard label="Active Bookings" value={bookings.filter(b => b.status === 'pending').length.toString()} color="#ff9500" />
                   <StatCard label="Concierge Requests" value={newMessages.toString()} color="#ff3b30" />
                </div>

                <div style={{ background: 'rgba(255,255,255,0.6)', backdropFilter: 'blur(20px)', borderRadius: '40px', padding: '3rem', border: '1px solid rgba(255,255,255,0.4)', boxShadow: '0 20px 50px rgba(0,0,0,0.03)' }}>
                   <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '2rem' }}>Recent Activity</h3>
                   <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                     {bookings.slice(0, 5).map(b => (
                       <div key={b.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', borderRadius: '24px', background: '#fff', border: '1px solid #f2f2f7', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
                          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                             <div style={{ width: '56px', height: '56px', borderRadius: '18px', background: '#f5f5f7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Users size={24} opacity={0.4} />
                             </div>
                             <div>
                                <p style={{ fontWeight: 700, fontSize: '1.1rem' }}>{b.customerName}</p>
                                <p style={{ fontSize: '0.9rem', opacity: 0.5 }}>{b.phone} • {format(new Date(b.date), 'MMM dd')}</p>
                             </div>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                             <p style={{ fontWeight: 800, color: '#34c759', fontSize: '1.2rem' }}>+Kshs {b.dueNow.toLocaleString()}</p>
                             <StatusBadge status={b.status} />
                          </div>
                       </div>
                     ))}
                     {bookings.length === 0 && <p style={{ opacity: 0.3, textAlign: 'center', padding: '4rem' }}>No recent activity.</p>}
                   </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'schedule' && (
              <motion.div 
                key="schedule"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                style={{ height: 'calc(100vh - 180px)', display: 'flex', flexDirection: 'column' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
                  <header>
                    <h2 style={{ fontSize: '3rem', fontWeight: 700, letterSpacing: '-0.04em' }}>Schedule Board</h2>
                    <p style={{ fontSize: '1.1rem', color: '#86868b' }}>60-Day Interactive Outlook. Swipe to manage future bookings.</p>
                  </header>
                  <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.5rem' }}>
                    <button onClick={() => scrollBoard('left')} style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#fff', border: '1px solid #e5e5e7', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', transition: 'all 0.3s' }}>
                      <ChevronLeft size={24} />
                    </button>
                    <button onClick={() => scrollBoard('right')} style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#fff', border: '1px solid #e5e5e7', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', transition: 'all 0.3s' }}>
                      <ChevronRight size={24} />
                    </button>
                  </div>
                </div>

                {/* Horizontal Carousel Board */}
                <div 
                  ref={scrollContainerRef}
                  style={{ 
                    display: 'flex', 
                    gap: '1.5rem', 
                    flex: 1, 
                    overflowX: 'auto',
                    paddingBottom: '2.5rem',
                    scrollSnapType: 'x mandatory',
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none',
                    paddingRight: '100px'
                  }}
                >
                  <style>{`div::-webkit-scrollbar { display: none; }`}</style>
                  {scheduleDays.map((day, idx) => {
                    const dayBookings = bookings.filter(b => isSameDay(new Date(b.date), day));
                    const isToday = isSameDay(day, new Date());
                    
                    return (
                      <div 
                        key={idx}
                        onDragOver={onDragOver}
                        onDrop={(e) => onDrop(e, day)}
                        style={{ 
                          background: isToday ? 'rgba(0,113,227,0.04)' : 'rgba(255,255,255,0.5)',
                          backdropFilter: 'blur(10px)',
                          borderRadius: '35px',
                          padding: '1.8rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '1.5rem',
                          border: isToday ? '2px solid rgba(0,113,227,0.15)' : '1px solid rgba(0,0,0,0.03)',
                          minWidth: '320px',
                          flexShrink: 0,
                          scrollSnapAlign: 'start',
                          boxShadow: isToday ? '0 20px 50px rgba(0,113,227,0.08)' : '0 10px 30px rgba(0,0,0,0.02)',
                          transition: 'background 0.3s'
                        }}
                      >
                        <div style={{ textAlign: 'center', paddingBottom: '1.2rem', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                          <p style={{ fontSize: '0.85rem', fontWeight: 800, opacity: 0.4, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.2rem' }}>
                            {format(day, 'EEEE')}
                          </p>
                          <p style={{ fontSize: '2.2rem', fontWeight: 800, color: isToday ? '#0071e3' : '#1d1d1f', letterSpacing: '-0.02em' }}>
                            {format(day, 'MMM d')}
                          </p>
                        </div>

                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.2rem', overflowY: 'auto', paddingRight: '4px' }}>
                          {dayBookings.map(booking => (
                            <div
                              key={booking.id}
                              draggable
                              onDragStart={(e) => {
                                setDraggedBookingId(booking.id);
                                e.dataTransfer.setData('bookingId', booking.id);
                                e.dataTransfer.effectAllowed = 'move';
                              }}
                              style={{
                                background: '#fff',
                                padding: '1.5rem',
                                borderRadius: '24px',
                                boxShadow: draggedBookingId === booking.id ? '0 40px 80px rgba(0,0,0,0.2)' : '0 8px 24px rgba(0,0,0,0.04)',
                                border: '1px solid #f2f2f7',
                                cursor: 'grab',
                                opacity: draggedBookingId === booking.id ? 0.4 : 1,
                                transition: 'box-shadow 0.3s, border 0.3s',
                                userSelect: 'none',
                                position: 'relative'
                              }}
                            >
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.8rem' }}>
                                 <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                    <p style={{ fontWeight: 800, fontSize: '1.1rem', color: '#1d1d1f', letterSpacing: '-0.01em' }}>{booking.customerName}</p>
                                 </div>
                                 <GripVertical size={18} opacity={0.1} />
                              </div>
                              <p style={{ fontSize: '0.9rem', color: '#86868b', marginBottom: '1.2rem', fontWeight: 500 }}>{booking.phone}</p>
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                 {booking.items.slice(0, 3).map((item, i) => (
                                   <span key={i} style={{ fontSize: '0.75rem', background: '#f5f5f7', padding: '5px 12px', borderRadius: '10px', fontWeight: 700, color: '#1d1d1f', border: '1px solid rgba(0,0,0,0.03)' }}>
                                     {item.name}
                                   </span>
                                 ))}
                                 {booking.items.length > 3 && (
                                   <span style={{ fontSize: '0.75rem', background: 'var(--color-accent-oak)', padding: '5px 12px', borderRadius: '10px', fontWeight: 700, color: '#fff' }}>
                                     +{booking.items.length - 3}
                                   </span>
                                 )}
                              </div>
                            </div>
                          ))}
                          {dayBookings.length === 0 && (
                            <div style={{ flex: 1, border: '2px dashed rgba(0,0,0,0.05)', borderRadius: '28px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: 0.15, gap: '1rem' }}>
                               <Sparkles size={40} strokeWidth={1} />
                               <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>No Bookings</p>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {activeTab === 'bookings' && (
              <motion.div 
                key="bookings"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <header style={{ marginBottom: '3rem' }}>
                  <h2 style={{ fontSize: '3rem', fontWeight: 700, letterSpacing: '-0.04em' }}>Master Records</h2>
                  <p style={{ fontSize: '1.1rem', color: '#86868b' }}>Every detail captured with absolute precision.</p>
                </header>

                <div style={{ background: 'rgba(255,255,255,0.6)', backdropFilter: 'blur(20px)', borderRadius: '40px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.4)', boxShadow: '0 20px 50px rgba(0,0,0,0.03)' }}>
                   <div style={{ overflowX: 'auto' }}>
                     <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                          <tr style={{ background: 'rgba(0,0,0,0.02)', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                             <th style={thStyle}>BOOKING DATE</th>
                             <th style={thStyle}>CUSTOMER</th>
                             <th style={thStyle}>ADDRESS & INFO</th>
                             <th style={thStyle}>ITEMS</th>
                             <th style={thStyle}>PAYMENTS</th>
                             <th style={thStyle}>STATUS</th>
                             <th style={thStyle}>ACTION</th>
                          </tr>
                        </thead>
                        <tbody>
                          {bookings.map(b => (
                            <tr key={b.id} style={{ borderBottom: '1px solid rgba(0,0,0,0.03)', background: '#fff' }}>
                               <td style={tdStyle}>
                                  <div style={{ fontWeight: 700, fontSize: '1rem' }}>{format(new Date(b.date), 'EEE, MMM dd')}</div>
                                  <div style={{ fontSize: '0.75rem', opacity: 0.4 }}>ID: #{b.id}</div>
                               </td>
                               <td style={tdStyle}>
                                  <div style={{ fontWeight: 700 }}>{b.customerName}</div>
                                  <div style={{ fontSize: '0.9rem', color: '#0071e3', fontWeight: 600 }}>{b.phone}</div>
                               </td>
                               <td style={tdStyle}>
                                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', marginBottom: '0.5rem' }}>
                                     <MapPin size={16} style={{ marginTop: '2px', color: 'var(--color-accent-oak)' }} />
                                     <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{b.address || 'Tsavo Area'}</span>
                                  </div>
                                  {b.additionalInfo && (
                                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', background: '#f5f5f7', padding: '0.8rem', borderRadius: '12px' }}>
                                       <MessageSquare size={14} style={{ marginTop: '3px', opacity: 0.4 }} />
                                       <span style={{ fontSize: '0.85rem', color: '#1d1d1f', lineHeight: 1.4 }}>{b.additionalInfo}</span>
                                    </div>
                                  )}
                               </td>
                               <td style={tdStyle}>
                                  <div style={{ fontSize: '0.85rem' }}>
                                     {b.items.map((i, idx) => (
                                       <div key={idx} style={{ marginBottom: '4px' }}>
                                          <span style={{ fontWeight: 800, color: 'var(--color-accent-oak)' }}>{i.quantity}x</span> {i.name}
                                       </div>
                                     ))}
                                  </div>
                               </td>
                               <td style={tdStyle}>
                                  <div style={{ color: '#34c759', fontWeight: 800, fontSize: '1.1rem' }}>{b.dueNow.toLocaleString()}</div>
                                  <div style={{ fontWeight: 600, opacity: 0.4, fontSize: '0.85rem' }}>Total: {b.total.toLocaleString()}</div>
                               </td>
                               <td style={tdStyle}>
                                  <StatusBadge status={b.status} />
                               </td>
                               <td style={tdStyle}>
                                  <select 
                                    value={b.status} 
                                    onChange={(e) => updateBookingStatus(b.id, e.target.value as any)}
                                    style={{ padding: '0.8rem', borderRadius: '12px', border: '1px solid #e5e5e7', outline: 'none', fontSize: '0.9rem', cursor: 'pointer', background: '#fff', fontWeight: 600 }}
                                  >
                                     <option value="pending">Pending</option>
                                     <option value="confirmed">Confirmed</option>
                                     <option value="delivered">Delivered</option>
                                     <option value="cancelled">Cancelled</option>
                                  </select>
                               </td>
                            </tr>
                          ))}
                        </tbody>
                     </table>
                   </div>
                   {bookings.length === 0 && <div style={{ padding: '6rem', textAlign: 'center', opacity: 0.3 }}>No records found.</div>}
                </div>
              </motion.div>
            )}

            {activeTab === 'calendar' && (
              <motion.div 
                key="calendar"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <header style={{ marginBottom: '3rem' }}>
                  <h2 style={{ fontSize: '3rem', fontWeight: 700, letterSpacing: '-0.04em' }}>Availability Hub</h2>
                  <p style={{ fontSize: '1.1rem', color: '#86868b' }}>Designate black-out days and manage service windows.</p>
                </header>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '4rem', alignItems: 'start' }}>
                   <div style={{ background: '#fff', borderRadius: '40px', padding: '3rem', boxShadow: '0 30px 80px rgba(0,0,0,0.05)', border: '1px solid #f2f2f7' }}>
                      <style>{`
                        .admin-rdp { --rdp-accent-color: #1d1d1f; margin: 0; width: 100%; }
                        .admin-rdp .rdp-month_caption { font-size: 1.5rem; font-weight: 700; margin-bottom: 2rem; color: #1d1d1f; }
                        .admin-rdp .rdp-day_button { font-size: 1.1rem; width: 50px; height: 50px; border-radius: 16px !important; }
                        .admin-rdp .rdp-day_selected { background-color: #1d1d1f !important; }
                        .day-unavailable { background-color: #ff3b30 !important; color: #fff !important; border-radius: 16px !important; }
                        .day-full { background-color: #ff9500 !important; color: #fff !important; border-radius: 16px !important; }
                        .rdp-cell { padding: 6px; }
                      `}</style>
                      <DayPicker
                        mode="single"
                        className="admin-rdp"
                        modifiers={{ 
                          unavailable: unavailableDates.map(d => new Date(d)),
                          full: fullDates.map(d => new Date(d))
                        }}
                        modifiersClassNames={{
                          unavailable: 'day-unavailable',
                          full: 'day-full'
                        }}
                        onSelect={(date) => {
                          if (!date) return;
                          const d = new Date(date);
                          d.setHours(0,0,0,0);
                          const dateStr = d.toISOString();
                          const isUnavail = unavailableDates.includes(dateStr);
                          const isFull = fullDates.includes(dateStr);
                          if (!isUnavail && !isFull) toggleDateStatus(dateStr, 'unavailable');
                          else if (isUnavail) toggleDateStatus(dateStr, 'full');
                          else toggleDateStatus(dateStr, 'available');
                        }}
                      />
                   </div>

                   <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                      <LegendCard color="#ff3b30" title="Unavailable" desc="Disable bookings for this day. Useful for holidays or team events." />
                      <LegendCard color="#ff9500" title="Fully Booked" desc="Indicate that service capacity has been reached." />
                      <div style={{ padding: '2.5rem', background: '#1d1d1f', borderRadius: '32px', color: '#fff', boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}>
                         <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <div style={{ padding: '0.8rem', borderRadius: '14px', background: 'rgba(255,255,255,0.1)' }}>
                               <Clock size={24} color="var(--color-accent-oak)" />
                            </div>
                            <h4 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Smart Cycle</h4>
                         </div>
                         <p style={{ fontSize: '1rem', opacity: 0.7, lineHeight: 1.6 }}>
                            {'Click any date to cycle through states:'}<br/><br/>
                            <strong>Available {'->'} Unavailable {'->'} Full</strong>
                         </p>
                      </div>
                   </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'messages' && (
              <motion.div 
                key="messages"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <header style={{ marginBottom: '3rem' }}>
                  <h2 style={{ fontSize: '3rem', fontWeight: 700, letterSpacing: '-0.04em' }}>Concierge Desk</h2>
                  <p style={{ fontSize: '1.1rem', color: '#86868b' }}>High-priority requests from your VIP customers.</p>
                </header>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '2.5rem' }}>
                   {conciergeMessages.map(m => (
                     <div 
                       key={m.id} 
                       style={{ 
                         background: 'rgba(255,255,255,0.8)', 
                         backdropFilter: 'blur(20px)',
                         padding: '2.5rem', 
                         borderRadius: '35px', 
                         boxShadow: '0 15px 40px rgba(0,0,0,0.03)',
                         border: '1px solid rgba(255,255,255,0.4)',
                         borderLeft: m.status === 'new' ? '10px solid #ff3b30' : '10px solid #e5e5e7',
                         position: 'relative'
                       }}
                     >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                           <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                              <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
                                 <Mail size={22} opacity={0.4} />
                              </div>
                              <div>
                                 <p style={{ fontWeight: 800, fontSize: '1.2rem' }}>{m.contact}</p>
                                 <p style={{ fontSize: '0.9rem', opacity: 0.4, fontWeight: 700 }}>{format(new Date(m.createdAt), 'MMM dd, h:mm a')}</p>
                              </div>
                           </div>
                           <select 
                             value={m.status} 
                             onChange={(e) => updateMessageStatus(m.id, e.target.value as any)}
                             style={{ padding: '0.7rem 1.2rem', borderRadius: '14px', border: '1px solid #e5e5e7', fontSize: '0.85rem', background: '#fff', fontWeight: 800, outline: 'none', cursor: 'pointer' }}
                           >
                              <option value="new">New</option>
                              <option value="read">Read</option>
                              <option value="replied">Replied</option>
                           </select>
                        </div>
                        <p style={{ fontSize: '1.2rem', lineHeight: 1.6, color: '#1d1d1f', background: '#fff', padding: '2rem', borderRadius: '24px', marginBottom: '2rem', fontStyle: 'italic', border: '1px solid #f2f2f7' }}>
                           "{m.message}"
                        </p>
                        <div style={{ display: 'flex', gap: '1.2rem' }}>
                           <button 
                             onClick={() => {
                               updateMessageStatus(m.id, 'replied');
                               window.location.href = `mailto:${m.contact}?subject=Shisha Concierge Request`;
                             }}
                             style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', padding: '1.4rem', borderRadius: '18px', border: 'none', background: '#1d1d1f', color: '#fff', fontWeight: 700, cursor: 'pointer', transition: 'all 0.3s' }}
                           >
                              <Reply size={20} /> Email
                           </button>
                           <button 
                             onClick={() => {
                               updateMessageStatus(m.id, 'replied');
                               window.location.href = `tel:${m.contact}`;
                             }}
                             style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', padding: '1.4rem', borderRadius: '18px', border: '1px solid #e5e5e7', background: '#fff', color: '#1d1d1f', fontWeight: 700, cursor: 'pointer', transition: 'all 0.3s' }}
                           >
                              <Smartphone size={20} /> Call
                           </button>
                        </div>
                     </div>
                   ))}
                   {conciergeMessages.length === 0 && (
                     <div style={{ gridColumn: '1/-1', padding: '10rem', textAlign: 'center', opacity: 0.2 }}>
                        <MessageSquare size={100} strokeWidth={1} style={{ marginBottom: '2rem' }} />
                        <p style={{ fontSize: '1.4rem', fontWeight: 600 }}>The inbox is perfectly clean.</p>
                     </div>
                   )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
