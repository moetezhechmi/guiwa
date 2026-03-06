
import React from 'react';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, getCartTotal } = useCart();

    const subtotal = getCartTotal();
    const taxes = 0; // Removing taxes for now, usually total is TTC
    const total = subtotal;

    if (cart.length === 0) {
        return (
            <div className="pt-32 pb-20 bg-heritage-cream min-h-screen flex flex-col items-center justify-center text-center px-6">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 shadow-xl border border-heritage-gold/10">
                    <ShoppingBag className="w-10 h-10 text-heritage-gold/40" />
                </div>
                <h1 className="text-3xl font-serif font-black text-heritage-dark mb-4 uppercase tracking-tighter">Votre Panier est Vide</h1>
                <p className="text-heritage-dark/40 mb-8 max-w-md font-light italic">L'élégance n'attend que vous. Explorez notre collection et trouvez la pièce qui racontera votre histoire.</p>
                <Link to="/shop" className="bg-heritage-dark hover:bg-heritage-gold text-white font-black py-4 px-10 rounded-full transition-all shadow-2xl uppercase tracking-widest text-xs">
                    Découvrir la Collection
                </Link>
            </div>
        );
    }

    return (
        <div className="pt-40 pb-20 bg-heritage-cream min-h-screen">
            <div className="max-w-7xl mx-auto px-6">
                <h1 className="text-4xl font-serif font-black text-heritage-dark mb-12 tracking-tighter uppercase">
                    VOTRE PANIER <span className="text-heritage-gold/40">({cart.length})</span>
                </h1>

                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-6">
                        {cart.map((item) => (
                            <div key={item.uniqueId} className="flex flex-col sm:flex-row gap-6 p-6 bg-white rounded-2xl border border-heritage-gold/10 hover:border-heritage-gold/30 transition-all shadow-sm hover:shadow-xl group">
                                <div className="w-full sm:w-32 h-40 sm:h-32 rounded-xl overflow-hidden bg-heritage-cream shrink-0 border border-heritage-gold/5">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                </div>
                                <div className="flex-1 flex flex-col justify-between">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="text-heritage-dark font-serif font-bold text-xl">{item.name}</h3>
                                            <div className="flex flex-wrap gap-3 text-[10px] font-black uppercase tracking-widest text-heritage-dark/40 mt-2">
                                                {item.options?.color && (
                                                    <span className="flex items-center gap-1.5 px-3 py-1 bg-heritage-cream rounded-full border border-heritage-gold/10">
                                                        <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: item.options.color.hex }}></span>
                                                        {item.options.color.name}
                                                    </span>
                                                )}
                                                {item.options?.size && (
                                                    <span className="px-3 py-1 bg-heritage-cream rounded-full border border-heritage-gold/10">
                                                        {item.options.size}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(item.uniqueId)}
                                            className="text-heritage-dark/20 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-full"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                    <div className="flex justify-between items-center mt-6">
                                        <div className="flex items-center gap-4 bg-heritage-cream rounded-full px-4 py-1.5 border border-heritage-gold/10">
                                            <button
                                                onClick={() => updateQuantity(item.uniqueId, item.quantity - 1)}
                                                className="text-heritage-dark/40 hover:text-heritage-gold disabled:opacity-30 font-bold text-xl"
                                                disabled={item.quantity <= 1}
                                            >
                                                -
                                            </button>
                                            <span className="text-heritage-dark text-sm font-black w-4 text-center">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.uniqueId, item.quantity + 1)}
                                                className="text-heritage-dark/40 hover:text-heritage-gold font-bold text-xl"
                                            >
                                                +
                                            </button>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-heritage-gold font-mono font-bold text-xl">{(item.price * item.quantity).toLocaleString()} DT</span>
                                            {item.quantity > 1 && <p className="text-[10px] text-heritage-dark/30 font-black uppercase tracking-widest">{item.price.toLocaleString()} DT / unité</p>}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-8 rounded-3xl border border-heritage-gold/10 sticky top-40 shadow-2xl">
                            <h2 className="text-xl font-serif font-black text-heritage-dark mb-8 uppercase tracking-widest border-b border-heritage-gold/10 pb-4">Résumé Heritage</h2>
                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between text-heritage-dark/60 font-medium">
                                    <span>Sous-total</span>
                                    <span className="text-heritage-dark font-mono font-bold">{subtotal.toLocaleString()} DT</span>
                                </div>
                                <div className="flex justify-between text-heritage-dark/60 font-medium">
                                    <span>Livraison Prestige</span>
                                    <span className="text-emerald-600 font-black uppercase tracking-widest text-[10px]">Offerte</span>
                                </div>
                                <div className="border-t border-heritage-gold/10 pt-6 flex justify-between text-heritage-dark font-black text-2xl tracking-tighter">
                                    <span>TOTAL</span>
                                    <span className="text-heritage-gold font-mono">{total.toLocaleString()} DT</span>
                                </div>
                            </div>

                            <Link to="/checkout" className="w-full bg-heritage-dark text-white font-black py-5 rounded-full hover:bg-heritage-gold transition-all flex items-center justify-center gap-3 group shadow-xl uppercase tracking-widest text-xs">
                                Procéder au Paiement
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>

                            <div className="mt-8 flex items-center justify-center gap-3 text-[10px] text-heritage-dark/30 font-black uppercase tracking-[0.2em]">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                Paiement 100% Sécurisé
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
