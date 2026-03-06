
import React from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

const Newsletter = () => {
    return (
        <section className="py-24 bg-heritage-dark relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none"
                style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/az-subtle.png')` }} />

            <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="space-y-12"
                >
                    <div className="flex justify-center mb-8">
                        <div className="w-20 h-[1px] bg-heritage-gold shadow-[0_0_15px_rgba(191,149,63,0.5)]" />
                    </div>

                    <h2 className="text-4xl md:text-6xl font-serif font-black text-white tracking-tighter uppercase leading-none">
                        REJOIGNEZ LE CERCLE <br />
                        <span className="text-heritage-gold italic">Privilège</span>
                    </h2>

                    <p className="text-white/40 text-lg md:text-xl font-light italic max-w-2xl mx-auto leading-relaxed">
                        Inscrivez-vous pour recevoir nos invitations aux ventes privées et découvrir en avant-première nos nouvelles pièces uniques.
                    </p>

                    <form className="relative max-w-xl mx-auto mt-16" onSubmit={(e) => e.preventDefault()}>
                        <input
                            type="email"
                            placeholder="votre@prestige.com"
                            className="w-full bg-white/5 border border-white/10 rounded-full py-6 px-10 text-white placeholder:text-white/20 focus:outline-none focus:border-heritage-gold transition-all backdrop-blur-md"
                        />
                        <button className="absolute right-3 top-3 bottom-3 px-10 bg-heritage-gold hover:bg-[#D4AF37] text-white rounded-full font-black text-[10px] uppercase tracking-widest transition-all shadow-xl flex items-center gap-3">
                            S'inscrire
                            <Send className="w-3 h-3" />
                        </button>
                    </form>

                    <p className="text-[10px] text-white/20 font-black uppercase tracking-[0.3em] pt-8">
                        L'Héritage est un secret qui se partage avec parcimonie.
                    </p>
                </motion.div>
            </div>

            {/* Floating Orbs */}
            <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-heritage-gold/5 rounded-full blur-[120px]" />
            <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-heritage-gold/5 rounded-full blur-[120px]" />
        </section>
    );
};

export default Newsletter;
