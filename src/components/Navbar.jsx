
import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, User, Search, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const { getCartCount } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Robes de Mariage', path: '/shop?cat=Robes' },
        { name: 'Abeya', path: '/shop?cat=Jebbas' },
        { name: 'Vêtements Traditionnels', path: '/shop?cat=Kaftans' },
        { name: 'Bijoux & Accessoires', path: '/shop?cat=Bijoux' },
    ];

    const isCurrentPath = (path) => location.pathname + location.search === path;

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-heritage-cream/95 backdrop-blur-xl border-b border-heritage-gold/20 shadow-2xl' : 'bg-transparent py-4'
                }`}
        >
            <div className="max-w-[1920px] mx-auto px-8 md:px-12">
                <div className="flex items-center justify-between h-20">

                    {/* Brand / Logo */}
                    <Link to="/" className="flex-shrink-0 cursor-pointer flex items-center gap-3 group mr-12">
                        <div className="relative">
                            <img
                                src="/logo.jpg"
                                alt="Guiwa accessoires"
                                className="h-12 w-12 object-cover rounded-full border border-heritage-gold/30 group-hover:border-heritage-gold shadow-lg transition-all duration-500 filter contrast-[1.05] brightness-105"
                            />
                            <div className="absolute inset-0 rounded-full bg-heritage-gold/5 group-hover:bg-transparent transition-colors" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xl md:text-2xl font-serif font-black tracking-tight text-heritage-dark uppercase leading-none group-hover:text-heritage-gold transition-colors duration-500">
                                GUIWA ACCESSOIRES
                            </span>
                            <span className="text-[9px] font-sans font-bold tracking-[0.4em] text-heritage-gold uppercase mt-1">BY NESRINE KORMADI</span>
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden xl:flex items-center gap-10">
                        {navLinks.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`text-[13px] font-sans font-bold uppercase tracking-[0.1em] transition-all relative group whitespace-nowrap ${isCurrentPath(item.path) ? 'text-heritage-gold' : 'text-heritage-dark/70 hover:text-heritage-gold'}`}
                            >
                                {item.name}
                                <span className={`absolute -bottom-2 left-1/2 -translate-x-1/2 h-[2px] bg-heritage-gold transition-all duration-500 ${isCurrentPath(item.path) ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                            </Link>
                        ))}
                    </div>

                    {/* Right Action Icons */}
                    <div className="hidden md:flex items-center gap-8">

                        {/* Search (Modern) */}
                        <div className="relative group">
                            <Search className="w-5 h-5 text-heritage-dark/60 hover:text-heritage-gold transition-colors cursor-pointer" />
                        </div>

                        {/* User Profile */}
                        <div onClick={() => navigate('/login')} className="cursor-pointer group">
                            <User className="w-5 h-5 text-heritage-dark/60 group-hover:text-heritage-gold transition-colors" />
                        </div>

                        {/* Cart */}
                        <div onClick={() => navigate('/cart')} className="relative cursor-pointer group">
                            <ShoppingBag className="w-5 h-5 text-heritage-dark/60 group-hover:text-heritage-gold transition-colors" />
                            {getCartCount() > 0 && (
                                <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-heritage-gold text-[8px] text-white font-black border border-white">
                                    {getCartCount()}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="lg:hidden flex items-center gap-6">
                        <div onClick={() => navigate('/cart')} className="relative cursor-pointer">
                            <ShoppingBag className="w-6 h-6 text-heritage-dark" />
                            {getCartCount() > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-heritage-gold text-[8px] text-white font-black">
                                    {getCartCount()}
                                </span>
                            )}
                        </div>
                        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-heritage-dark p-1 border border-heritage-dark/20 rounded-lg">
                            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-heritage-cream border-b border-heritage-gold/20 overflow-hidden shadow-2xl"
                    >
                        <div className="px-8 py-10 space-y-6 flex flex-col">
                            {navLinks.map((item) => (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className="text-lg font-serif font-bold text-heritage-dark/80 hover:text-heritage-gold flex items-center justify-between group"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {item.name}
                                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </Link>
                            ))}
                            <Link
                                to="/about"
                                className="text-lg font-serif font-bold text-heritage-dark/80 hover:text-heritage-gold flex items-center justify-between group"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Notre Maison
                                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </Link>
                            <Link
                                to="/profile"
                                className="text-lg font-serif font-bold text-heritage-dark/80 hover:text-heritage-gold flex items-center justify-between group"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Profile
                                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
