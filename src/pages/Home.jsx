
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import Hero from '../components/Hero';
import FeaturedProducts from '../components/FeaturedProducts';
import Philosophy from '../components/Philosophy';
import CollectionsMosaic from '../components/CollectionsMosaic';
import Newsletter from '../components/Newsletter';
import AppointmentModal from '../components/AppointmentModal';

const Home = () => {
    const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);

    return (
        <main className="bg-heritage-cream">
            <Hero />
            <Philosophy />
            <CollectionsMosaic />
            <FeaturedProducts />
            <Newsletter />
            
            {/* Appointment CTA Section */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div className="flex justify-center mb-6">
                            <div className="w-20 h-[1px] bg-heritage-gold shadow-[0_0_15px_rgba(191,149,63,0.5)]" />
                        </div>

                        <h2 className="text-4xl md:text-6xl font-serif font-black text-heritage-dark tracking-tighter uppercase leading-none">
                            PRENEZ UN <br />
                            <span className="text-heritage-gold italic">Rendez-vous</span>
                        </h2>

                        <p className="text-heritage-dark/60 text-lg md:text-xl font-light italic max-w-2xl mx-auto leading-relaxed">
                            Visitez notre boutique à Djerba pour découvrir notre collection de robes de mariage, abeya et bijoux traditionnels.
                        </p>

                        <button
                            onClick={() => setIsAppointmentOpen(true)}
                            className="group relative inline-flex items-center gap-6 px-16 py-6 rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 mt-8"
                        >
                            <div className="absolute inset-0 bg-heritage-gold transition-colors" />
                            <div className="relative z-10 flex items-center gap-4">
                                <Calendar className="w-5 h-5 text-white" />
                                <span className="text-white text-[10px] font-black uppercase tracking-[0.4em]">Prendre un Rendez-vous</span>
                            </div>
                        </button>
                    </motion.div>
                </div>
            </section>

            <AppointmentModal isOpen={isAppointmentOpen} onClose={() => setIsAppointmentOpen(false)} />
        </main>
    );
};

export default Home;
