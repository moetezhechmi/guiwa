
import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import { Instagram, Facebook, Mail, Phone, Clock } from 'lucide-react';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import OrderSuccess from './pages/OrderSuccess';
import About from './pages/About';
import NotFound from './pages/NotFound';
import { CartProvider } from './context/CartContext';
import { LanguageProvider } from './context/LanguageContext';

// ScrollToTop component to fix scroll position on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

const AppContent = () => {
  const location = useLocation();

  return (
    <div className="bg-heritage-cream min-h-screen text-heritage-dark font-sans selection:bg-heritage-gold selection:text-white flex flex-col">
      <Navbar />
      <ScrollToTop />
      <main className="flex-grow">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="bg-white py-20 border-t border-heritage-gold/10 mt-auto backdrop-blur-md">
        <div className="container mx-auto px-8 grid lg:grid-cols-4 gap-16 text-heritage-dark">
          <div className="col-span-2 space-y-8">
            <Link to="/" className="flex items-center gap-4 group">
              <img src="/logo.jpg" alt="Logo" className="w-16 h-16 rounded-full border border-heritage-gold/20 group-hover:border-heritage-gold transition-all" />
              <div>
                <h2 className="text-2xl font-serif font-black text-heritage-dark tracking-tighter uppercase transition-colors group-hover:text-heritage-gold leading-none">
                  GUIWA <span className="text-heritage-gold">ACCESSOIRES</span>
                </h2>
                <div className="h-[1px] w-8 bg-heritage-gold/40 group-hover:w-full transition-all duration-700 mt-1" />
                <span className="text-[8px] font-sans font-bold tracking-[0.4em] text-heritage-gold uppercase">BY NESRINE KORMADI</span>
              </div>
            </Link>
            <p className="text-heritage-dark/60 max-w-lg leading-relaxed text-sm font-light italic">
              Location et vente de vêtements traditionnels djerbiens. Robes de mariage, abeya, bijoux et accessoires pour vos plus beaux événements.
            </p>
            <div className="flex gap-6">
              {[
                { icon: Instagram, href: "https://www.instagram.com/guiwa_accessoires/" },
                { icon: Facebook, href: "https://www.facebook.com/@GUIWAAccessoires/?locale=fr_FR" }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full border border-heritage-gold/20 flex items-center justify-center text-heritage-gold hover:bg-heritage-gold hover:text-white transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-heritage-gold font-bold text-xs uppercase tracking-[0.2em]">Navigation Heritage</h3>
            <ul className="space-y-4 text-heritage-dark/50 text-sm">
              <li><Link to="/shop" className="hover:text-heritage-gold transition-colors">Catalogue Heritage</Link></li>
              <li><Link to="/about" className="hover:text-heritage-gold transition-colors">Notre Maison</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="text-heritage-gold font-bold text-xs uppercase tracking-[0.2em]">Contact Maison</h3>
            <ul className="space-y-4 text-heritage-dark/50 text-sm">
              <li className="flex items-center gap-3">
                <Clock size={16} className="text-heritage-gold/40" />
                7/7 9h-20h
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-heritage-gold/40" />
                +216 29 278 290
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-heritage-gold/40" />
                contact@guiwa-accessoires.tn
              </li>
            </ul>
          </div>
        </div>

        <div className="container mx-auto px-8 mt-20 pt-10 border-t border-heritage-gold/5 flex flex-col md:flex-row justify-between items-center gap-4 text-heritage-dark/20 text-[10px] font-bold uppercase tracking-widest">
          <div>© 2026 GUIWA ACCESSOIRES. Tous droits réservés.</div>
          <div className="flex gap-8">
            <span className="hover:text-heritage-gold cursor-pointer transition-colors">Mentions Légales</span>
            <span className="hover:text-heritage-gold cursor-pointer transition-colors">Politique de Confidentialité</span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/21629278290"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#128C7E] hover:scale-110 hover:-translate-y-1 transition-all duration-300 group flex items-center justify-center flex-shrink-0"
        aria-label="Contactez-nous sur WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
        </svg>
      </a>
    </div>
  );
}

function App() {
  return (
    <Router>
      <LanguageProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </LanguageProvider>
    </Router>
  );
}

export default App;
