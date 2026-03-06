
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Search, ShoppingCart, ArrowLeft, Calendar, CheckCircle, Clock, XCircle } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import AppointmentModal from '../components/AppointmentModal';

const Shop = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const { addToCart } = useCart();
    const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
    const [selectedProductForAppointment, setSelectedProductForAppointment] = useState(null);

    // Get initial values from URL
    const initialCat = searchParams.get('cat') || 'All';
    const initialSubCat = searchParams.get('sub') || 'All';
    const initialSubSubCat = searchParams.get('subsub') || 'All';

    const [activeCategory, setActiveCategory] = useState(initialCat);
    const [activeSubCategory, setActiveSubCategory] = useState(initialSubCat);
    const [activeSubSubCategory, setActiveSubSubCategory] = useState(initialSubSubCat);

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    const [searchQuery, setSearchQuery] = useState('');
    const [showFilters, setShowFilters] = useState(false);
    const [priceRange, setPriceRange] = useState([0, 10000]);

    const brands = [...new Set(products.map(p => p.brand))];

    // Effect to handle URL changes and sync state
    useEffect(() => {
        const cat = searchParams.get('cat') || 'All';
        const sub = searchParams.get('sub') || 'All';
        const subsub = searchParams.get('subsub') || 'All';

        setActiveCategory(cat);
        setActiveSubCategory(sub);
        setActiveSubSubCategory(subsub);

        setCurrentPage(1);
        setSearchQuery('');
    }, [searchParams]);

    // Update URL when filters change
    const updateFilters = (cat, sub, subsub) => {
        const params = {};
        if (cat && cat !== 'All') params.cat = cat;
        if (sub && sub !== 'All') params.sub = sub;
        if (subsub && subsub !== 'All') params.subsub = subsub;
        setSearchParams(params);
    };

    // Derived Lists for Dropdowns
    const availableSubCategories = [...new Set(products
        .filter(p => activeCategory === 'All' || p.category === activeCategory)
        .map(p => p.subCategory)
        .filter(Boolean))];

    const availableSubSubCategories = [...new Set(products
        .filter(p => (activeCategory === 'All' || p.category === activeCategory) &&
            (activeSubCategory === 'All' || p.subCategory === activeSubCategory))
        .map(p => p.subSubCategory)
        .filter(Boolean))];

    // Filtering Logic
    const filteredProducts = products.filter(product => {
        const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
        const matchesSubCategory = activeSubCategory === 'All' || product.subCategory === activeSubCategory;
        const matchesSubSubCategory = activeSubSubCategory === 'All' || product.subSubCategory === activeSubSubCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];

        return matchesCategory && matchesSubCategory && matchesSubSubCategory && matchesSearch && matchesPrice;
    });

    // Pagination Logic
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);

    const paginate = (pageNumber) => {
        setCurrentPage(pageNumber);
        window.scrollTo({ top: 300, behavior: 'smooth' });
    };

    const getCategoryName = (cat) => {
        if (cat === 'All') return 'Tout';
        const mapping = {
            'Robes': 'Robes de Mariage',
            'Jebbas': 'Jebbas & Farasiya',
            'Kaftans': 'Kaftans & Robes',
            'Bijoux': 'Ornements & Bijoux',
            'Accessoires': 'Accessoires'
        };
        return mapping[cat] || cat;
    };

    const getAvailabilityBadge = (availability) => {
        const badges = {
            'disponible': {
                icon: CheckCircle,
                text: 'Disponible',
                color: 'bg-green-500/20 text-green-700 border-green-500/30',
                iconColor: 'text-green-600'
            },
            'en_location': {
                icon: Clock,
                text: 'En Location',
                color: 'bg-yellow-500/20 text-yellow-700 border-yellow-500/30',
                iconColor: 'text-yellow-600'
            },
            'reserve': {
                icon: XCircle,
                text: 'Réservé',
                color: 'bg-red-500/20 text-red-700 border-red-500/30',
                iconColor: 'text-red-600'
            }
        };
        return badges[availability] || badges['disponible'];
    };

    const handleAppointmentClick = (e, product) => {
        e.preventDefault();
        e.stopPropagation();
        setSelectedProductForAppointment(product);
        setIsAppointmentOpen(true);
    };

    return (
        <div className="pt-40 min-h-screen bg-heritage-cream px-6 pb-32 selection:bg-heritage-gold selection:text-white text-heritage-dark">
            {/* Background Texture Overlay */}
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
                style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/az-subtle.png')` }} />

            <div className="max-w-7xl mx-auto relative z-10">

                {/* Header Section */}
                <div className="mb-20 space-y-8">
                    <div className="flex items-center gap-4">
                        <Link to="/" className="text-heritage-gold/60 hover:text-heritage-gold transition-colors flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
                            <ArrowLeft size={14} />
                            Retour
                        </Link>
                    </div>

                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
                        <div className="space-y-4">
                            <h1 className="text-5xl md:text-7xl font-serif font-black text-heritage-dark tracking-tighter leading-none">
                                CATALOGUE <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-heritage-gold via-heritage-dark to-heritage-gold drop-shadow-2xl">
                                    GUIWA ACCESSOIRES
                                </span>
                            </h1>
                            <p className="text-heritage-dark/40 max-w-2xl font-light italic text-lg leading-relaxed border-l-2 border-heritage-gold/20 pl-6">
                                Chaque pièce de notre catalogue est le fruit d'un mois de travail attentif. Explorez l'élégance à travers les âges.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                            <div className="relative group flex-1 sm:flex-none flex items-center">
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                                    placeholder="Rechercher une pièce..."
                                    className="bg-white border border-heritage-gold/20 text-heritage-dark px-6 py-4 pl-12 rounded-full focus:outline-none focus:border-heritage-gold transition-all w-full sm:w-72 font-sans placeholder:text-heritage-dark/20"
                                />
                                <Search className="absolute left-5 w-4 h-4 text-heritage-gold/40 pointer-events-none" />
                            </div>
                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className={`flex items-center justify-center gap-3 px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs transition-all border ${showFilters ? 'bg-heritage-dark text-white border-heritage-dark shadow-xl' : 'border-heritage-gold/20 text-heritage-dark hover:bg-heritage-gold/5'}`}
                            >
                                <Filter size={16} />
                                Affiner
                            </button>
                        </div>
                    </div>
                </div>

                {/* Filter Panel (Modern Collapsible) */}
                <AnimatePresence>
                    {showFilters && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden mb-12"
                        >
                            <div className="bg-heritage-gold/[0.03] rounded-3xl p-10 border border-heritage-gold/10 backdrop-blur-xl">
                                <div className="grid md:grid-cols-3 gap-12">
                                    {/* Refining Options */}
                                    <div className="space-y-6">
                                        <h3 className="text-heritage-gold font-bold text-xs uppercase tracking-widest mb-6">Affiner la Noblesse</h3>
                                        <div className="space-y-4">
                                            <div className="relative group transition-all duration-300">
                                                <label className="text-[10px] text-heritage-dark/40 uppercase font-black mb-2 block group-hover:text-heritage-gold transition-colors">Tissage & Matière</label>
                                                <select
                                                    value={activeSubCategory}
                                                    onChange={(e) => updateFilters(activeCategory, e.target.value, 'All')}
                                                    className="w-full appearance-none bg-transparent border-b border-heritage-gold/20 text-heritage-dark py-2 pr-8 focus:border-heritage-gold outline-none text-sm font-serif italic transition-all cursor-pointer hover:border-heritage-gold/60"
                                                >
                                                    <option value="All">Toutes les matières</option>
                                                    {availableSubCategories.map(sub => (
                                                        <option key={sub} value={sub} className="font-sans not-italic text-sm">{sub}</option>
                                                    ))}
                                                </select>
                                                <div className="absolute right-0 bottom-3 pointer-events-none">
                                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-heritage-gold"><path d="m6 9 6 6 6-6" /></svg>
                                                </div>
                                            </div>
                                            <div className="relative group transition-all duration-300">
                                                <label className="text-[10px] text-heritage-dark/40 uppercase font-black mb-2 block group-hover:text-heritage-gold transition-colors">Style de Broderie</label>
                                                <select
                                                    value={activeSubSubCategory}
                                                    onChange={(e) => updateFilters(activeCategory, activeSubCategory, e.target.value)}
                                                    className="w-full appearance-none bg-transparent border-b border-heritage-gold/20 text-heritage-dark py-2 pr-8 focus:border-heritage-gold outline-none text-sm font-serif italic transition-all cursor-pointer hover:border-heritage-gold/60"
                                                >
                                                    <option value="All">Tous les styles</option>
                                                    {availableSubSubCategories.map(subsub => (
                                                        <option key={subsub} value={subsub} className="font-sans not-italic text-sm">{subsub}</option>
                                                    ))}
                                                </select>
                                                <div className="absolute right-0 bottom-3 pointer-events-none">
                                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-heritage-gold"><path d="m6 9 6 6 6-6" /></svg>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Price Slider Heritage */}
                                    <div className="space-y-6">
                                        <h3 className="text-heritage-gold font-bold text-xs uppercase tracking-widest mb-6">Gamme de Prix</h3>
                                        <div className="space-y-6">
                                            <input
                                                type="range"
                                                min="0"
                                                max="10000"
                                                step="100"
                                                value={priceRange[1]}
                                                onChange={(e) => { setPriceRange([0, parseInt(e.target.value)]); setCurrentPage(1); }}
                                                className="w-full accent-heritage-gold h-1.5 bg-heritage-gold/10 rounded-lg appearance-none cursor-pointer"
                                            />
                                            <div className="flex justify-between items-center text-xs font-mono font-bold text-heritage-gold">
                                                <span>0 DT</span>
                                                <span className="bg-heritage-gold text-heritage-dark px-4 py-1.5 rounded-full text-sm">MAX: {priceRange[1]} DT</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Visual Decor Element */}
                                    <div className="hidden md:flex flex-col items-center justify-center p-6 border-l border-heritage-gold/10 text-center space-y-4">
                                        <Sparkles className="w-12 h-12 text-heritage-gold/20" />
                                        <p className="text-[10px] text-heritage-dark/30 uppercase tracking-[0.2em] leading-relaxed">
                                            L'Héritage ne se vend pas, <br /> il se transmet par Guiwa accessoires.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Main Category Switches */}
                <div className="flex overflow-x-auto items-center gap-4 mb-16 pb-4 border-b border-heritage-gold/5 scrollbar-hide no-scrollbar snap-x">
                    {['All', 'Robes', 'Jebbas', 'Kaftans', 'Bijoux', 'Accessoires'].map((cat) => (
                        <button
                            key={cat}
                            onClick={() => updateFilters(cat, 'All', 'All')}
                            className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 border whitespace-nowrap snap-center shrink-0 ${activeCategory === cat
                                ? 'bg-heritage-dark text-white border-heritage-dark shadow-xl'
                                : 'bg-transparent text-heritage-dark/40 border-heritage-gold/10 hover:border-heritage-gold/40 hover:text-heritage-dark'
                                }`}
                        >
                            {getCategoryName(cat)}
                        </button>
                    ))}
                </div>

                {/* Products Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16"
                >
                    <AnimatePresence mode="popLayout">
                        {currentItems.map((product) => (
                            <Link to={`/product/${product.id}`} key={product.id} className="group flex flex-col h-full">
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.5 }}
                                    className="flex flex-col h-full"
                                >
                                    <div className="aspect-[3.5/5] rounded-2xl overflow-hidden bg-white mb-8 relative border border-heritage-gold/10 group-hover:border-heritage-gold/40 transition-all duration-700 shadow-sm group-hover:shadow-2xl">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-cover transition-transform duration-[2500ms] group-hover:scale-110"
                                            loading="lazy"
                                        />

                                        {/* Availability Badge */}
                                        {product?.isRental && product?.availability && (
                                            <div className="absolute top-6 left-6 z-10">
                                                {(() => {
                                                    const badge = getAvailabilityBadge(product.availability);
                                                    const Icon = badge.icon;
                                                    return (
                                                        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border backdrop-blur-md ${badge.color}`}>
                                                            <Icon size={14} className={badge.iconColor} />
                                                            <span className="text-[9px] font-black uppercase tracking-wider">{badge.text}</span>
                                                        </div>
                                                    );
                                                })()}
                                            </div>
                                        )}

                                        {/* Luxury Badge */}
                                        {!product?.isRental && (
                                            <div className="absolute top-6 left-6 font-serif italic text-heritage-gold/60 text-xs tracking-widest">
                                                Signature Piece
                                            </div>
                                        )}

                                        {/* Hover Quick Actions */}
                                        <div className="absolute inset-x-8 bottom-8 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 space-y-2">
                                            {product?.isRental ? (
                                                <button
                                                    onClick={(e) => handleAppointmentClick(e, product)}
                                                    className="w-full bg-heritage-gold text-white py-5 rounded-full font-bold text-[10px] uppercase tracking-[0.3em] hover:bg-[#D4AF37] transition-all shadow-2xl flex items-center justify-center gap-2"
                                                >
                                                    <Calendar size={14} />
                                                    Prendre Rendez-vous
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        addToCart(product, 1, {
                                                            size: 'Taille Unique'
                                                        });
                                                    }}
                                                    className="w-full bg-heritage-dark text-white py-5 rounded-full font-bold text-[10px] uppercase tracking-[0.3em] hover:bg-heritage-gold transition-all shadow-2xl"
                                                >
                                                    Ajouter au Panier
                                                </button>
                                            )}
                                        </div>
                                    </div>

                                    <div className="space-y-3 flex-grow">
                                        <div className="flex items-center gap-2">
                                            <span className="text-[10px] font-black text-heritage-gold tracking-widest uppercase opacity-40">
                                                {product.subCategory}
                                            </span>
                                            <span className="h-[1px] w-4 bg-heritage-gold/20" />
                                        </div>
                                        <h3 className="text-heritage-dark font-serif text-2xl font-bold leading-tight group-hover:text-heritage-gold transition-colors duration-500">
                                            {product.name}
                                        </h3>
                                        <div className="flex items-center justify-between pt-2">
                                            <span className="text-heritage-gold font-mono text-xl">{product.price.toLocaleString()} DT</span>
                                            <div className="text-[10px] text-heritage-dark/20 font-bold uppercase tracking-widest flex items-center gap-1">
                                                <Sparkles size={10} className="text-heritage-gold/40" />
                                                Luxe
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </Link>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Empty State */}
                {filteredProducts.length === 0 && (
                    <div className="text-center py-40 space-y-6">
                        <div className="w-20 h-20 bg-heritage-gold/5 border border-heritage-gold/10 rounded-full flex items-center justify-center mx-auto">
                            <Search className="w-8 h-8 text-heritage-gold/20" />
                        </div>
                        <p className="text-heritage-dark/40 text-xl font-light italic">Aucune pièce ne correspond à vos critères d'excellence.</p>
                        <button
                            onClick={() => updateFilters('All', 'All', 'All')}
                            className="text-heritage-gold font-bold uppercase tracking-widest text-[10px] border-b border-heritage-gold/20 hover:border-heritage-gold pb-1 transition-all"
                        >
                            Réinitialiser le catalogue
                        </button>
                    </div>
                )}

                {/* Pagination (Heritage Style) */}
                {filteredProducts.length > itemsPerPage && (
                    <div className="flex justify-center items-center gap-8 mt-32 pt-16 border-t border-heritage-gold/5">
                        <button
                            onClick={() => paginate(currentPage - 1)}
                            disabled={currentPage === 1}
                            className={`flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] transition-all ${currentPage === 1 ? 'text-heritage-dark/10 cursor-not-allowed' : 'text-heritage-gold hover:text-heritage-dark'}`}
                        >
                            <ArrowLeft size={14} />
                            Précédent
                        </button>

                        <div className="flex gap-4">
                            {Array.from({ length: Math.ceil(filteredProducts.length / itemsPerPage) }).map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => paginate(i + 1)}
                                    className={`w-12 h-12 rounded-full font-serif text-lg flex items-center justify-center transition-all ${currentPage === i + 1 ? 'bg-heritage-dark text-white shadow-2xl' : 'text-heritage-dark/30 hover:text-heritage-gold'}`}
                                >
                                    {i + 1}
                                </button>
                            ))}
                        </div>

                        <button
                            onClick={() => paginate(currentPage + 1)}
                            disabled={currentPage === Math.ceil(filteredProducts.length / itemsPerPage)}
                            className={`flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] transition-all ${currentPage === Math.ceil(filteredProducts.length / itemsPerPage) ? 'text-heritage-dark/10 cursor-not-allowed' : 'text-heritage-gold hover:text-heritage-dark'}`}
                        >
                            Suivant
                            <ArrowRight size={14} />
                        </button>
                    </div>
                )}
            </div>

            {/* Appointment Modal */}
            <AppointmentModal
                isOpen={isAppointmentOpen}
                onClose={() => {
                    setIsAppointmentOpen(false);
                    setSelectedProductForAppointment(null);
                }}
                product={selectedProductForAppointment}
            />
        </div>
    );
};

// Internal icons
const Sparkles = ({ size = 24, className }) => (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" /><path d="M5 3v4" /><path d="M3 5h4" /><path d="M21 17v4" /><path d="M19 19h4" /></svg>
);

const ArrowRight = ({ size = 24 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
);

export default Shop;
