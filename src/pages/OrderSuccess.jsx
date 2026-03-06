
import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Home, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';

const OrderSuccess = () => {
    return (
        <div className="min-h-screen pt-40 flex items-center justify-center px-6 bg-heritage-cream">
            {/* Background Texture Overlay */}
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none"
                style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/az-subtle.png')` }} />

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-lg w-full bg-white rounded-3xl p-12 text-center border border-heritage-gold/10 shadow-2xl relative overflow-hidden z-10"
            >
                {/* Background Glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-emerald-500/10 blur-[60px] rounded-full"></div>

                <div className="relative z-10">
                    <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-8 border border-emerald-100 shadow-sm">
                        <CheckCircle className="w-12 h-12 text-emerald-500" />
                    </div>

                    <h1 className="text-4xl font-serif font-black text-heritage-dark mb-4 uppercase tracking-tighter">Commande Reçue</h1>
                    <p className="text-heritage-dark/60 text-lg mb-8 font-light italic leading-relaxed">
                        Votre commande <span className="text-heritage-gold font-mono font-bold not-italic">#H-2026</span> est désormais entre les mains de nos artisans. Une confirmation de votre pièce unique vous a été envoyée.
                    </p>

                    <div className="bg-heritage-cream/30 rounded-2xl p-6 mb-10 text-center border border-heritage-gold/5">
                        <p className="text-[10px] font-black text-heritage-dark/30 uppercase tracking-[0.2em] mb-2">Suivi par e-mail</p>
                        <p className="text-heritage-dark font-bold">moez.bensalem@heritage.tn</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/" className="px-8 py-4 bg-heritage-cream text-heritage-dark/60 border border-heritage-gold/10 rounded-full font-black text-[10px] uppercase tracking-widest transition-all hover:bg-heritage-gold hover:text-white flex items-center justify-center gap-3">
                            <Home className="w-4 h-4" />
                            Retour à l'Accueil
                        </Link>
                        <Link to="/profile" className="px-8 py-4 bg-heritage-dark text-white rounded-full font-black text-[10px] uppercase tracking-widest transition-all hover:bg-heritage-gold shadow-xl flex items-center justify-center gap-3">
                            <ShoppingBag className="w-4 h-4" />
                            Suivre mon Colis
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default OrderSuccess;
