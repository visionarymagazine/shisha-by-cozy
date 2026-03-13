import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WelcomeSection from './components/WelcomeSection';
import ProductCards from './components/ProductCards';
import FlavorSection from './components/FlavorSection';
import SpecialsCards from './components/SpecialsCards';
import CustomerCare from './components/CustomerCare';
import Footer from './components/Footer';
import RulesSection from './components/RulesSection';
import CartModal from './components/CartModal';
import AdminDashboard from './pages/AdminDashboard';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import { CartProvider } from './context/CartContext';

function MainSite() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <WelcomeSection />
        <ProductCards />
        <FlavorSection />
        <SpecialsCards />
        <RulesSection />
        <CustomerCare />
      </main>
      <Footer />
      <CartModal />
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route path="/" element={<MainSite />} />
          <Route path="/frankiecoded/admin5" element={<AdminDashboard />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
