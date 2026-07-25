import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetails from './pages/ProductDetails';
import Contacts from './pages/Contacts';
import Checkout from './pages/Checkout';
import Profile from './pages/Profile';
import About from './pages/About';
import Faq from './pages/Faq';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import CartDrawer from './components/CartDrawer';
import AuthModal from './components/AuthModal';

// Scroll to top on route change component
const ScrollToTop = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
            <ScrollToTop />
            <div className="flex flex-col min-h-screen bg-[#FAF8F8] text-zinc-900 font-display">
                <Header />
                <main className="flex-grow">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/catalog" element={<Catalog />} />
                        <Route path="/product/:id" element={<ProductDetails />} />
                        <Route path="/contacts" element={<Contacts />} />
                        <Route path="/checkout" element={<Checkout />} />
                        <Route path="/profile" element={<Profile />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/faq" element={<Faq />} />
                    </Routes>
                </main>
                <Footer />
                <CartDrawer />
                <AuthModal />
            </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
