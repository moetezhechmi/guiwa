
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Philosophy = () => {
    return (
        <section className="py-20 bg-heritage-cream relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-20">

                {/* Left Side: Image Bloc */}
                <motion.div
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex-1 relative aspect-[4/5] md:aspect-auto md:h-[700px] w-full rounded-[40px] overflow-hidden shadow-2xl group"
                >
                    <img
                        src="https://www.elissar.tn/wp-content/uploads/2023/02/Site-8-1.jpg"
                        alt="Héritage Guiwa accessoires"
                        className="w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-heritage-dark/10 group-hover:bg-transparent transition-colors duration-1000" />

                    {/* Artistic Badge Overlapping */}
                    <div className="absolute -bottom-8 -right-8 w-44 h-44 bg-heritage-gold rounded-full flex flex-col items-center justify-center text-white p-6 shadow-2xl border-[6px] border-white active:scale-95 transition-transform cursor-default z-20">
                        <span className="text-3xl font-serif font-black italic">100%</span>
                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-center leading-tight mt-1">Savoir-faire <br /> Ancestral</span>
                    </div>
                </motion.div>

                {/* Right Side: Text Bloc */}
                <div className="flex-1 space-y-12">
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                    >
                        <div className="inline-flex items-center gap-4 mb-6">
                            <span className="h-[2px] w-12 bg-heritage-gold" />
                            <span className="text-[10px] font-black text-heritage-gold uppercase tracking-[0.4em]">ADN de la Maison</span>
                        </div>

                        <h2 className="text-5xl md:text-8xl font-serif font-black text-heritage-dark tracking-tighter leading-[0.9] mb-8">
                            LOCATION & <br />
                            <span className="text-heritage-gold italic">Tradition.</span>
                        </h2>

                        <p className="text-xl md:text-2xl text-heritage-dark/70 font-light italic leading-relaxed mb-10 max-w-xl">
                            "Guiwa accessoires vous propose la location de vêtements traditionnels djerbiens pour vos événements. Robes de mariage, abeya et bijoux authentiques pour sublimer vos moments précieux."
                        </p>

                        <p className="text-[11px] text-heritage-dark/40 uppercase tracking-[0.4em] font-black">
                            — Maître Artisan Guiwa accessoires
                        </p>
                    </motion.div>

                    {/* Stats / Details Row */}
                    <div className="grid grid-cols-2 gap-12 pt-12 border-t border-heritage-gold/20">
                        <div className="space-y-3">
                            <span className="text-3xl font-serif font-black text-heritage-dark">Djerba</span>
                            <p className="text-[10px] text-heritage-dark/40 uppercase tracking-[0.2em] font-bold">Tradition Authentique</p>
                        </div>
                        <div className="space-y-3">
                            <span className="text-3xl font-serif font-black text-heritage-dark">Location</span>
                            <p className="text-[10px] text-heritage-dark/40 uppercase tracking-[0.2em] font-bold">Pour Tous Vos Événements</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-heritage-cream/20 -z-10" />
        </section>
    );
};

export default Philosophy;
