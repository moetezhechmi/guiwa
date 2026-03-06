
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Compass } from 'lucide-react';

const NotFound = () => {
    return (
        <div className="min-h-screen pt-40 flex items-center justify-center px-6 bg-heritage-cream">
            {/* Background Texture Overlay */}
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none"
                style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/az-subtle.png')` }} />

            <div className="text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="relative inline-block mb-10">
                        <h1 className="text-[180px] font-serif font-black text-heritage-gold/10 select-none leading-none">404</h1>
                        <Compass className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 text-heritage-gold animate-spin-slow" />
                    </div>

                    <h2 className="text-4xl font-serif font-black text-heritage-dark mb-4 uppercase tracking-tighter">Égarement Temporel</h2>
                    <p className="text-heritage-dark/40 text-lg mb-10 max-w-lg mx-auto font-light italic leading-relaxed">
                        Cette page ne fait pas partie de notre patrimoine répertorié. Laissez-nous vous guider vers le bon chemin.
                    </p>

                    <Link to="/" className="inline-flex items-center gap-3 px-10 py-5 bg-heritage-dark hover:bg-heritage-gold text-white font-black rounded-full transition-all shadow-2xl group uppercase tracking-widest text-[10px]">
                        <Home className="w-4 h-4" />
                        Retour à la Maison
                    </Link>
                </motion.div>
            </div>
        </div>
    );
};

export default NotFound;
