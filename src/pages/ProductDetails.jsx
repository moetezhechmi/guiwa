
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingBag, ArrowLeft, Gem, History, Sparkles, Calendar, CheckCircle, Clock, XCircle } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import AppointmentModal from '../components/AppointmentModal';

const ProductDetails = () => {
    const { id } = useParams();
    const product = products.find(p => p.id === parseInt(id));
    const { addToCart } = useCart();

    const [selectedSize, setSelectedSize] = useState('Taille Unique');
    const [selectedColor, setSelectedColor] = useState({ name: 'Standard', hex: '#333' });
    const [quantity, setQuantity] = useState(1);
    const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);

    React.useEffect(() => {
        if (product) {
            setSelectedSize(product.storageOptions?.[0] || 'Taille Unique');
            setSelectedColor(product.colors?.[0] || { name: 'Standard', hex: '#333' });
        }
    }, [product]);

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

    if (!product) {
        return (
            <div className="min-h-screen bg-heritage-cream flex items-center justify-center text-heritage-dark flex-col">
                <h1 className="text-4xl font-serif font-bold mb-4">Pièce Introuvable</h1>
                <Link to="/shop" className="text-heritage-gold font-bold hover:underline flex items-center gap-2">
                    <ArrowLeft size={16} /> Retour au catalogue
                </Link>
            </div>
        )
    }

    const specs = product.specs || [
        { label: "Matière", value: "Soie Noble" },
        { label: "Finition", value: "Brodé Main" },
        { label: "Origine", value: "Tunis, Medina" }
    ];

    return (
        <div className="pt-32 pb-32 bg-heritage-cream min-h-screen selection:bg-heritage-gold selection:text-white">
            {/* Background Texture Overlay */}
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none"
                style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/az-subtle.png')` }} />

            <div className="max-w-7xl mx-auto px-6 relative z-10">

                {/* Breadcrumbs */}
                <Link to="/shop" className="inline-flex items-center gap-3 text-heritage-gold/60 hover:text-heritage-gold mb-12 transition-all font-bold text-xs uppercase tracking-widest group">
                    <div className="w-8 h-[1px] bg-heritage-gold/40 group-hover:w-12 transition-all" />
                    Explorer le Catalogue
                </Link>

                <div className="grid lg:grid-cols-2 gap-20 items-start">

                    {/* Left: Gallery (Premium Display) */}
                    <div className="space-y-6">
                        <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-white border border-heritage-gold/10 group relative shadow-2xl">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-110"
                            />
                            {/* Heritage Watermark */}
                            <div className="absolute bottom-8 right-8 opacity-10 group-hover:opacity-20 transition-opacity">
                                <span className="text-7xl font-serif text-heritage-gold italic select-none">Heritage</span>
                            </div>
                        </div>
                    </div>

                    {/* Right: Info (Elegant Typography) */}
                    <div className="text-heritage-dark space-y-10">
                        <div className="space-y-4">
                            <div className="flex items-center gap-4 text-heritage-gold/60 text-xs font-bold uppercase tracking-[0.3em]">
                                <span>Collection Guiwa accessoires</span>
                                <span className="h-px w-8 bg-heritage-gold/20" />
                                <span>{product.category}</span>
                            </div>

                            <h1 className="text-4xl md:text-6xl font-serif font-black leading-[0.9] tracking-tighter text-heritage-dark">
                                {product.name}
                            </h1>

                            <div className="flex items-center gap-6 pt-4">
                                <p className="text-4xl text-heritage-gold font-mono font-bold">{product.price.toLocaleString()} DT</p>
                                <div className="h-8 w-px bg-heritage-gold/20" />
                                <div className="flex items-center gap-2">
                                    <div className="flex text-heritage-gold">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={14} className={`${i < Math.floor(product.rating) ? 'fill-current' : 'opacity-20'}`} />
                                        ))}
                                    </div>
                                    <span className="text-heritage-dark/30 text-[10px] font-bold uppercase tracking-widest mt-1">Excellent</span>
                                </div>
                            </div>
                        </div>

                        <div className="p-8 bg-heritage-gold/[0.03] border-l-4 border-heritage-gold rounded-r-2xl italic font-light text-xl leading-relaxed text-heritage-dark/70">
                            {product.description}
                        </div>

                        {/* Artisan Specs Grid */}
                        <div className="grid grid-cols-3 gap-1 shadow-sm">
                            {specs.map((spec, i) => (
                                <div key={i} className="bg-white p-6 text-center border border-heritage-gold/5 flex flex-col justify-center gap-2 group hover:bg-heritage-gold/5 transition-colors">
                                    <p className="text-[10px] text-heritage-gold/40 uppercase font-black tracking-widest">{spec.label}</p>
                                    <p className="text-sm text-heritage-dark font-serif font-bold group-hover:text-heritage-gold transition-colors">{spec.value}</p>
                                </div>
                            ))}
                        </div>

                        {/* Options Selection */}
                        <div className="space-y-8 pt-10 border-t border-heritage-gold/10">

                            {/* Color Selection */}
                            {product.colors && (
                                <div className="space-y-4">
                                    <h3 className="text-[10px] font-black text-heritage-gold/60 uppercase tracking-widest flex items-center gap-2">
                                        Coloris Sélectionné:
                                        <span className="text-heritage-dark border-b border-heritage-gold/20 pb-0.5">{selectedColor.name}</span>
                                    </h3>
                                    <div className="flex gap-4">
                                        {product.colors.map((color, index) => (
                                            <button
                                                key={index}
                                                onClick={() => setSelectedColor(color)}
                                                className={`w-12 h-12 rounded-full border-2 transition-all p-1 relative shadow-xl ${selectedColor.name === color.name ? 'border-heritage-gold scale-110 shadow-heritage-gold/20' : 'border-transparent hover:scale-105'}`}
                                            >
                                                <div className="w-full h-full rounded-full border border-black/20" style={{ backgroundColor: color.hex }} />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Size Selection */}
                            {product.storageOptions && product.storageOptions.length > 0 && (
                                <div className="space-y-4">
                                    <h3 className="text-[10px] font-black text-heritage-gold/60 uppercase tracking-widest">Taille & Ajustement</h3>
                                    <div className="flex flex-wrap gap-3">
                                        {product.storageOptions.map((size, index) => (
                                            <button
                                                key={index}
                                                onClick={() => setSelectedSize(size)}
                                                className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border ${selectedSize === size ? 'bg-heritage-dark text-white border-heritage-dark shadow-2xl' : 'bg-transparent text-heritage-dark/40 border-heritage-gold/20 hover:border-heritage-gold/50'}`}
                                            >
                                                {size}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Add to Order Section */}
                        <div className="flex flex-col sm:flex-row gap-6 pt-10">
                            {!product.isRental && (
                                <div className="flex items-center border border-heritage-gold/20 rounded-full px-6 bg-white h-16 shadow-sm">
                                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-2xl text-heritage-gold/40 hover:text-heritage-gold transition-colors pr-4 px-2">-</button>
                                    <span className="w-8 text-center font-bold font-mono text-xl">{quantity}</span>
                                    <button onClick={() => setQuantity(quantity + 1)} className="text-2xl text-heritage-gold/40 hover:text-heritage-gold transition-colors pl-4 px-2">+</button>
                                </div>
                            )}
                            {product.isRental ? (
                                <button
                                    onClick={() => setIsAppointmentOpen(true)}
                                    className="flex-1 bg-heritage-gold text-white font-black uppercase tracking-[0.2em] text-base sm:text-sm rounded-full h-16 sm:h-16 shadow-2xl flex items-center justify-center gap-4 transition-all hover:bg-[#D4AF37] hover:scale-[1.02] active:scale-95 duration-500 px-6"
                                >
                                    <Calendar className="w-6 h-6 sm:w-5 sm:h-5" />
                                    <span className="text-base sm:text-sm font-black">Prendre un Rendez-vous</span>
                                </button>
                            ) : (
                                <button
                                    onClick={() => addToCart(product, quantity, { color: selectedColor, size: selectedSize })}
                                    className="flex-1 bg-heritage-dark text-white font-black uppercase tracking-[0.2em] text-base sm:text-sm rounded-full h-16 sm:h-16 shadow-2xl flex items-center justify-center gap-4 transition-all hover:bg-heritage-gold hover:scale-[1.02] active:scale-95 duration-500 px-6"
                                >
                                    <ShoppingBag className="w-6 h-6 sm:w-5 sm:h-5" />
                                    <span className="text-base sm:text-sm font-black">Ajouter au Panier</span>
                                </button>
                            )}
                        </div>

                        {/* Heritage Guarantees */}
                        <div className="grid grid-cols-3 gap-6 pt-12 border-t border-heritage-gold/10">
                            {[
                                { icon: Gem, text: "Matériaux Nobles" },
                                { icon: History, text: "Savoir-Faire" },
                                { icon: Sparkles, text: "Atelier Unique" }
                            ].map((item, i) => (
                                <div key={i} className="text-center space-y-4 group">
                                    <div className="w-12 h-12 mx-auto rounded-full bg-heritage-gold/5 flex items-center justify-center text-heritage-gold border border-heritage-gold/10 group-hover:bg-heritage-gold/20 transition-all">
                                        <item.icon size={20} />
                                    </div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-heritage-dark/30 group-hover:text-heritage-gold transition-colors">{item.text}</p>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </div>

            {/* Appointment Modal */}
            <AppointmentModal 
                isOpen={isAppointmentOpen} 
                onClose={() => setIsAppointmentOpen(false)}
                product={product}
            />
        </div>
    );
};

export default ProductDetails;
