
import React, { useRef } from 'react';
import { ShoppingBag, Sparkles, ArrowRight, ArrowLeft } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { products as allProducts } from '../data/products';

const products = allProducts.filter(p => [101, 102, 201, 301, 401].includes(p.id));

const FeaturedProducts = () => {
    const { addToCart } = useCart();
    const scrollRef = useRef(null);

    const scroll = (direction) => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            // Scroll by full width on mobile, or halfway on larger screens, to ensure cards clear the viewport cleanly
            const scrollAmount = window.innerWidth < 768 ? clientWidth : clientWidth / 2;
            const scrollTo = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
            scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
        }
    };

    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                <div className="space-y-4 w-full md:w-auto">
                    <div className="flex items-center gap-3">
                        <span className="h-px w-12 bg-heritage-gold" />
                        <span className="text-heritage-gold font-black tracking-[0.4em] text-[10px] uppercase">Location Disponible</span>
                    </div>
                    <h2 className="text-4xl sm:text-5xl md:text-7xl font-serif font-black text-heritage-dark tracking-tighter">NOS PIÈCES <br /> <span className="text-heritage-gold italic">À Louer.</span></h2>
                </div>

                <div className="flex gap-4 w-full md:w-auto justify-end">
                    <button
                        onClick={() => scroll('left')}
                        className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-heritage-gold/20 flex items-center justify-center hover:bg-heritage-dark hover:text-white hover:border-heritage-dark transition-all transition-colors shrink-0"
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <button
                        onClick={() => scroll('right')}
                        className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-heritage-gold/20 flex items-center justify-center hover:bg-heritage-dark hover:text-white hover:border-heritage-dark transition-all transition-colors shrink-0"
                    >
                        <ArrowRight size={20} />
                    </button>
                </div>
            </div>

            {/* Horizontal Scroll Container */}
            <div
                ref={scrollRef}
                className="flex gap-12 overflow-x-auto px-6 md:px-[calc((100vw-1280px)/2)] scrollbar-hide snap-x snap-mandatory pb-12"
            >
                {products.map((product, index) => (
                    <motion.div
                        key={product.id}
                        initial={{ opacity: 0, x: 100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: index * 0.1 }}
                        className="min-w-[320px] md:min-w-[450px] snap-start group"
                    >
                        <Link to={`/product/${product.id}`}>
                            <div className="aspect-[3.5/5] rounded-[30px] overflow-hidden bg-heritage-cream mb-8 relative border border-heritage-gold/10 group-hover:border-heritage-gold/30 transition-all duration-700 shadow-sm group-hover:shadow-2xl">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110"
                                />

                                {/* Overlay on Hover */}
                                <div className="absolute inset-x-8 bottom-8 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
                                    <button
                                        onClick={(e) => {
                                            e.preventDefault();
                                            addToCart(product, 1, { size: 'Standard' });
                                        }}
                                        className="w-full bg-heritage-dark text-white py-5 rounded-full font-black text-[10px] uppercase tracking-[0.3em] hover:bg-heritage-gold transition-all shadow-2xl flex items-center justify-center gap-3"
                                    >
                                        <ShoppingBag className="w-4 h-4" />
                                        Mettre au Panier
                                    </button>
                                </div>

                                <div className="absolute top-6 left-6">
                                    <div className="bg-white/80 backdrop-blur-md px-4 py-2 rounded-full border border-heritage-gold/10 flex items-center gap-2">
                                        <Sparkles size={10} className="text-heritage-gold" />
                                        <span className="text-[8px] font-black uppercase tracking-widest text-heritage-dark">Pièce Rare</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-black text-heritage-gold uppercase tracking-[0.3em] opacity-60">{product.category}</span>
                                    <span className="text-xl font-mono font-bold text-heritage-gold">{product.price.toLocaleString()} DT</span>
                                </div>
                                <h3 className="text-3xl font-serif font-black text-heritage-dark leading-tight group-hover:text-heritage-gold transition-colors duration-500">
                                    {product.name}
                                </h3>
                            </div>
                        </Link>
                    </motion.div>
                ))}

                {/* Last Card - Explore More */}
                <div className="min-w-[320px] md:min-w-[450px] snap-start h-[100%] flex items-center justify-center">
                    <Link to="/shop" className="group flex flex-col items-center gap-6">
                        <div className="w-32 h-32 rounded-full border border-heritage-gold/20 flex items-center justify-center group-hover:bg-heritage-dark group-hover:border-heritage-dark transition-all duration-500">
                            <ArrowRight className="w-10 h-10 text-heritage-gold group-hover:text-white transition-all transition-transform group-hover:translate-x-2" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-[0.5em] text-heritage-gold">Voir l'Atelier</span>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default FeaturedProducts;
