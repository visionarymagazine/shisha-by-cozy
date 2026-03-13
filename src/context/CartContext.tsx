import React, { createContext, useContext, useState, useEffect } from 'react';

export interface CartItem {
  id: string;
  productId: string | number;
  name: string;
  price: number;
  image?: string;
  quantity: number;
  type: 'shisha' | 'special' | 'express' | 'FLAVOUR' | 'COAL';
}

export interface Booking {
  id: string;
  items: CartItem[];
  total: number;
  dueNow: number;
  date: string;
  customerName: string;
  phone: string;
  address: string;
  additionalInfo: string;
  status: 'pending' | 'confirmed' | 'delivered' | 'cancelled';
  createdAt: string;
}

export interface ConciergeMessage {
  id: string;
  message: string;
  contact: string;
  createdAt: string;
  status: 'new' | 'read' | 'replied';
}

interface BookingDetails {
  date: Date | null;
  customerName: string;
  phone: string;
  address: string;
  additionalInfo: string;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, 'id'>) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  dueNow: number;
  payLater: number;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  bookingDetails: BookingDetails;
  setBookingDetails: (details: BookingDetails) => void;
  
  // Admin & Backend logic
  bookings: Booking[];
  completeBooking: () => void;
  updateBookingStatus: (id: string, status: Booking['status']) => void;
  updateBookingDate: (id: string, date: string) => void;
  unavailableDates: string[];
  fullDates: string[];
  toggleDateStatus: (date: string, status: 'unavailable' | 'full' | 'available') => void;

  // Concierge logic
  conciergeMessages: ConciergeMessage[];
  addConciergeMessage: (message: string, contact: string) => void;
  updateMessageStatus: (id: string, status: ConciergeMessage['status']) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const safeParse = (key: string, defaultValue: any) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultValue;
  } catch (e) {
    console.error(`Error parsing localStorage key "${key}":`, e);
    return defaultValue;
  }
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => safeParse('shisha_cart_v5', []));
  
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<BookingDetails>({
    date: null,
    customerName: '',
    phone: '',
    address: '',
    additionalInfo: ''
  });

  const [bookings, setBookings] = useState<Booking[]>(() => safeParse('shisha_bookings_v5', []));
  const [conciergeMessages, setConciergeMessages] = useState<ConciergeMessage[]>(() => safeParse('shisha_messages_v5', []));
  const [unavailableDates, setUnavailableDates] = useState<string[]>(() => safeParse('shisha_unavailable_dates_v5', []));
  const [fullDates, setFullDates] = useState<string[]>(() => safeParse('shisha_full_dates_v5', []));

  useEffect(() => {
    localStorage.setItem('shisha_cart_v5', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('shisha_bookings_v5', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('shisha_messages_v5', JSON.stringify(conciergeMessages));
  }, [conciergeMessages]);

  useEffect(() => {
    localStorage.setItem('shisha_unavailable_dates_v5', JSON.stringify(unavailableDates));
  }, [unavailableDates]);

  useEffect(() => {
    localStorage.setItem('shisha_full_dates_v5', JSON.stringify(fullDates));
  }, [fullDates]);

  const addToCart = (item: Omit<CartItem, 'id'>) => {
    setCart(prev => {
      const existing = prev.find(i => i.name === item.name);
      if (existing) {
        return prev.map(i => i.name === item.name ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, id: Math.random().toString(36).substr(2, 9) }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));
  };

  const clearCart = () => {
    setCart([]);
    setBookingDetails({ date: null, customerName: '', phone: '', address: '', additionalInfo: '' });
  };

  const completeBooking = () => {
    if (!bookingDetails.date) return;
    
    const d = new Date(bookingDetails.date);
    d.setHours(0,0,0,0);

    const newBooking: Booking = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      items: [...cart],
      total: cartTotal,
      dueNow: dueNow,
      date: d.toISOString(),
      customerName: bookingDetails.customerName,
      phone: bookingDetails.phone,
      address: bookingDetails.address,
      additionalInfo: bookingDetails.additionalInfo,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    setBookings(prev => [newBooking, ...prev]);
    clearCart();
    setIsCartOpen(false);
  };

  const updateBookingStatus = (id: string, status: Booking['status']) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
  };

  const updateBookingDate = (id: string, date: string) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, date } : b));
  };

  const addConciergeMessage = (message: string, contact: string) => {
    const newMessage: ConciergeMessage = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      message,
      contact,
      createdAt: new Date().toISOString(),
      status: 'new'
    };
    setConciergeMessages(prev => [newMessage, ...prev]);
  };

  const updateMessageStatus = (id: string, status: ConciergeMessage['status']) => {
    setConciergeMessages(prev => prev.map(m => m.id === id ? { ...m, status } : m));
  };

  const toggleDateStatus = (date: string, status: 'unavailable' | 'full' | 'available') => {
    if (status === 'unavailable') {
      setUnavailableDates(prev => prev.includes(date) ? prev : [...prev, date]);
      setFullDates(prev => prev.filter(d => d !== date));
    } else if (status === 'full') {
      setFullDates(prev => prev.includes(date) ? prev : [...prev, date]);
      setUnavailableDates(prev => prev.filter(d => d !== date));
    } else {
      setUnavailableDates(prev => prev.filter(d => d !== date));
      setFullDates(prev => prev.filter(d => d !== date));
    }
  };

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  const calculateFees = () => {
    let deposit = 0;
    cart.forEach(item => {
      if (item.type === 'shisha') deposit += 300 * item.quantity;
      else if (item.type === 'special') deposit += 500 * item.quantity;
      else if (item.type === 'express') deposit += item.price * item.quantity;
      else deposit += item.price * item.quantity;
    });
    return deposit;
  };

  const dueNow = calculateFees();
  const payLater = Math.max(0, cartTotal - dueNow);

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      cartCount,
      dueNow,
      payLater,
      isCartOpen,
      setIsCartOpen,
      bookingDetails,
      setBookingDetails,
      bookings,
      completeBooking,
      updateBookingStatus,
      updateBookingDate,
      unavailableDates,
      fullDates,
      toggleDateStatus,
      conciergeMessages,
      addConciergeMessage,
      updateMessageStatus
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
