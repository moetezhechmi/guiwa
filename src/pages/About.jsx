
import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MapPin, History, Sparkles, Sprout, Star, ArrowRight, Quote, Calendar } from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';

const About = () => {
    const { scrollYProgress } = useScroll();
    const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
    const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);

    const values = [
        {
            icon: History,
            title: "Héritage",
            desc: "Deux siècles de secrets de couture transmis comme un trésor familial.",
            color: "text-heritage-gold"
        },
        {
            icon: Sparkles,
            title: "Excellence",
            desc: "Une quête obsessionnelle de la perfection dans chaque point de broderie.",
            color: "text-heritage-gold"
        },
        {
            icon: Sprout,
            title: "Artisanat",
            desc: "Des pièces uniques façonnées à la main, loin des cadences industrielles.",
            color: "text-heritage-gold"
        },
        {
            icon: Star,
            title: "Prestige",
            desc: "L'habit de cérémonie qui définit l'élégance souveraine tunisienne.",
            color: "text-heritage-gold"
        }
    ];

    const stats = [
        { label: "Année de Fondation", value: "2020" },
        { label: "Heures par Pièce", value: "450+" },
        { label: "Maitres Artisans", value: "12" },
        { label: "Points de Broderie", value: "Infini" }
    ];

    return (
        <div className="min-h-screen bg-heritage-cream text-heritage-dark selection:bg-heritage-gold selection:text-white overflow-hidden">

            {/* HERO SECTION - MODERN & EDITORIAL */}
            <section className="relative h-[90vh] flex items-center justify-center overflow-hidden pt-20">
                <motion.div
                    style={{ y: y1 }}
                    className="absolute inset-0 z-0"
                >
                    <div className="absolute inset-0 bg-heritage-dark/40 z-10" />
                    <img
                        src="https://www.elissar.tn/wp-content/uploads/2023/02/Site-8.jpg"
                        alt="Heritage"
                        className="w-full h-full object-cover"
                    />
                </motion.div>

                <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="text-[10px] font-black text-heritage-gold uppercase tracking-[0.6em] mb-8 block">Location & Vente Djerbienne</span>
                        <h1 className="text-4xl sm:text-6xl md:text-[100px] lg:text-[120px] font-serif font-black text-white leading-none tracking-tighter uppercase italic">
                            TRADITION <br />
                            <span className="not-italic text-transparent bg-clip-text bg-gradient-to-r from-heritage-gold via-white to-heritage-gold">AUTHENTIQUE.</span>
                        </h1>
                    </motion.div>
                </div>

                <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-heritage-cream to-transparent z-20" />
            </section>

            {/* THE MANIFESTO - ASYMMETRIC LAYOUT */}
            <section className="py-32 px-6">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-24 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="space-y-10"
                    >
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="h-px w-10 bg-heritage-gold" />
                                <span className="text-heritage-gold text-[10px] font-black uppercase tracking-widest">Notre Service</span>
                            </div>
                            <h2 className="text-4xl sm:text-5xl md:text-7xl font-serif font-black leading-[0.9] tracking-tighter">
                                LOCATION <span className="text-heritage-gold italic">BY NESRINE KORMADI.</span>
                            </h2>
                        </div>

                        <div className="relative">
                            <Quote className="absolute -top-10 -left-10 w-20 h-20 text-heritage-gold/10" />
                            <p className="text-xl md:text-2xl text-heritage-dark/80 font-light italic leading-relaxed relative z-10">
                                "Guiwa accessoires vous propose la location et la vente de vêtements traditionnels djerbiens. Robes de mariage, abeya et bijoux pour vos événements les plus précieux."
                            </p>
                        </div>

                        <p className="text-heritage-dark/60 leading-relaxed text-lg font-light">
                            Spécialisée dans la location de vêtements traditionnels djerbiens, Guiwa accessoires met à votre disposition une collection authentique de robes de mariage, abeya et bijoux. Que ce soit pour votre mariage, une cérémonie ou un événement spécial, nous vous accompagnons avec des tenues qui célèbrent la beauté du patrimoine tunisien.
                        </p>

                        <div className="grid grid-cols-2 gap-12 pt-10 border-t border-heritage-gold/20">
                            {stats.map((stat, i) => (
                                <div key={i} className="space-y-1">
                                    <span className="text-4xl font-serif font-black text-heritage-dark block">{stat.value}</span>
                                    <span className="text-[10px] text-heritage-gold font-black uppercase tracking-widest">{stat.label}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2 }}
                        className="relative"
                    >
                        <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl relative z-10">
                            <img
                                src="https://www.elissar.tn/wp-content/uploads/2023/02/jebba.jpg"
                                alt="Atelier"
                                className="w-full h-full object-cover transition-transform duration-[3000ms] hover:scale-110"
                            />
                        </div>
                        {/* Decorative background shape */}
                        <div className="absolute -top-10 -right-10 w-full h-full border border-heritage-gold/20 rounded-[40px] -z-0" />
                    </motion.div>
                </div>
            </section>

            {/* ARTISANSHIP PHILOSOPHY - FULL WIDTH IMAGE BREAK */}
            <section className="relative py-40 overflow-hidden bg-heritage-dark">
                <div className="absolute inset-0 opacity-20 pointer-events-none">
                    <img
                        src="https://www.transparenttextures.com/patterns/az-subtle.png"
                        alt="texture"
                        className="w-full h-full object-repeat"
                    />
                </div>

                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center space-y-20">
                    <div className="max-w-3xl mx-auto space-y-8">
                        <span className="text-[10px] font-black text-heritage-gold uppercase tracking-[0.8em]">La Ghorza Secrète</span>
                        <h2 className="text-4xl md:text-7xl font-serif font-black text-white tracking-tighter uppercase leading-none">
                            L'Atelier des <br />
                            <span className="text-heritage-gold italic">Rêves de Soie.</span>
                        </h2>
                        <div className="w-24 h-1 bg-heritage-gold mx-auto" />
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { img: "https://www.elissar.tn/wp-content/uploads/2023/02/caftan-17.jpg", title: "La Coupe", text: "Un ajustement royal hérité des palais de Carthage." },
                            { img: "https://www.elissar.tn/wp-content/uploads/2023/02/Site-9.jpg", title: "La Broderie", text: "Le fil d'argent et l'or pur sculptés point par point." },
                            { img: "https://www.elissar.tn/wp-content/uploads/2023/02/jebba-1.jpg", title: "La Finition", text: "L'oeil de l'expert pour une perfection invisible." }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                                className="group space-y-6"
                            >
                                <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl relative">
                                    <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-heritage-dark opacity-0 group-hover:opacity-40 transition-opacity" />
                                </div>
                                <h3 className="text-2xl font-serif font-bold text-white uppercase tracking-widest">{item.title}</h3>
                                <p className="text-white/40 text-[11px] font-black uppercase tracking-[0.2em]">{item.text}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CORE VALUES - CLEAN MINIMALIST */}
            <section className="py-32 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-24 space-y-4">
                        <span className="text-heritage-gold font-black tracking-[0.4em] text-[10px] uppercase">Nos Fondements</span>
                        <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-black text-heritage-dark tracking-tighter">LES PILIERS DU <span className="text-heritage-gold italic">Luxe.</span></h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
                        {values.map((v, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="text-center group space-y-6"
                            >
                                <div className="w-20 h-20 mx-auto flex items-center justify-center rounded-2xl border border-heritage-gold/10 group-hover:bg-heritage-gold transition-all duration-500 shadow-sm">
                                    <v.icon className="w-10 h-10 text-heritage-gold group-hover:text-white transition-colors" />
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-xl font-serif font-bold uppercase tracking-widest text-heritage-dark group-hover:text-heritage-gold transition-colors">{v.title}</h3>
                                    <p className="text-sm text-heritage-dark/50 leading-relaxed font-light italic">{v.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* THE HOUSE - FINAL CTA */}
            <section className="py-32 bg-heritage-cream relative overflow-hidden">
                <div className="max-w-5xl mx-auto px-6 text-center space-y-12 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="space-y-12"
                    >
                        <div className="flex justify-center">
                            <div className="w-16 h-16 rounded-full border border-heritage-gold/20 flex items-center justify-center bg-white shadow-xl">
                                <MapPin className="text-heritage-gold w-6 h-6 animate-bounce" />
                            </div>
                        </div>

                        <h2 className="text-4xl md:text-6xl font-serif font-black text-heritage-dark tracking-tighter uppercase mb-6">
                            RENDEZ-NOUS <br />
                            <span className="text-heritage-gold italic">Visite.</span>
                        </h2>

                        <div className="space-y-6 flex flex-col items-center">
                            <div className="space-y-1">
                                <span className="text-[10px] font-black text-heritage-gold uppercase tracking-[0.4em]">Boutique Djerba</span>
                                <p className="text-xl text-heritage-dark/60 font-light italic">En face Club Med, Djerba</p>
                            </div>
                            <div className="w-6 h-px bg-heritage-gold/30" />
                            <div className="space-y-1">
                                <span className="text-[10px] font-black text-heritage-gold uppercase tracking-[0.4em]">Boutique Gabès</span>
                                <p className="text-xl text-heritage-dark/60 font-light italic">Rue Ali Jmel Jara</p>
                                <p className="text-[10px] font-black uppercase tracking-[0.5em] text-heritage-dark/30">Gabés, Tunisia, 4176</p>
                            </div>

                            <p className="text-lg text-heritage-dark/50 font-light pt-4">+216 29 278 290</p>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                            <a
                                href="https://maps.google.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group relative inline-flex items-center gap-6 px-16 py-6 rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95"
                            >
                                <div className="absolute inset-0 bg-heritage-dark transition-colors" />
                                <div className="relative z-10 flex items-center gap-4">
                                    <span className="text-white text-[10px] font-black uppercase tracking-[0.4em]">Tracer l'Itinéraire</span>
                                    <ArrowRight className="w-4 h-4 text-heritage-gold group-hover:translate-x-2 transition-transform" />
                                </div>
                            </a>

                            <button
                                onClick={() => setIsAppointmentOpen(true)}
                                className="group relative inline-flex items-center gap-6 px-16 py-6 rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95"
                            >
                                <div className="absolute inset-0 bg-heritage-gold transition-colors" />
                                <div className="relative z-10 flex items-center gap-4">
                                    <Calendar className="w-4 h-4 text-white" />
                                    <span className="text-white text-[10px] font-black uppercase tracking-[0.4em]">Prendre un Rendez-vous</span>
                                </div>
                            </button>
                        </div>
                    </motion.div>
                </div>

                {/* Visual Accent */}
                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-heritage-gold/5 rounded-full blur-[100px]" />
                <div className="absolute top-1/2 right-0 -translate-y-1/2 w-64 h-64 bg-heritage-gold/5 rounded-full blur-[100px]" />
            </section>

            <AppointmentModal isOpen={isAppointmentOpen} onClose={() => setIsAppointmentOpen(false)} />

        </div>
    );
};

export default About;
