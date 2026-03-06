
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Award, ScrollText } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);
    const scale = useTransform(scrollY, [0, 300], [1, 0.95]);

    const titleVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.5
            }
        }
    };

    const letterVariants = {
        hidden: { opacity: 0, y: 50, rotateX: -90 },
        visible: {
            opacity: 1,
            y: 0,
            rotateX: 0,
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
        }
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-heritage-cream pt-24">
            {/* Background Image / Parallax Area */}
            <motion.div
                style={{ y: y1, opacity, scale }}
                className="absolute inset-0 z-0"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-heritage-cream via-transparent to-heritage-cream z-10" />
                <div
                    className="absolute inset-0 opacity-[0.15] mix-blend-multiply"
                    style={{
                        backgroundImage: `url('https://www.elissar.tn/wp-content/uploads/2023/02/Site-8-1.jpg')`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                />

                {/* Floating Artistic Elements */}
                <motion.div
                    animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/4 left-10 w-32 h-32 border border-heritage-gold/20 rounded-full blur-sm"
                />
                <motion.div
                    animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-1/4 right-10 w-48 h-48 border border-heritage-gold/10 rounded-full blur-md"
                />
            </motion.div>

            <div className="relative z-20 max-w-7xl mx-auto px-6 flex flex-col items-center">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    className="text-center"
                >
                    {/* Pre-title */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex items-center justify-center gap-4 mb-8"
                    >
                        <span className="h-px w-8 bg-heritage-gold/40" />
                        <span className="text-[10px] font-black text-heritage-gold uppercase tracking-[0.5em]">Location & Vente — Djerbienne</span>
                        <span className="h-px w-8 bg-heritage-gold/40" />
                    </motion.div>

                    {/* Main Title with Split Animation */}
                    <motion.div
                        variants={titleVariants}
                        className="mb-10"
                    >
                        <h1 className="text-4xl sm:text-6xl lg:text-[140px] font-serif font-black text-heritage-dark leading-[0.8] tracking-tighter flex flex-col items-center text-center px-4">
                            <motion.span variants={letterVariants} className="block overflow-hidden">
                                GUIWA ACCESSOIRES
                            </motion.span>
                            <motion.span
                                variants={letterVariants}
                                className="block text-transparent bg-clip-text bg-gradient-to-r from-heritage-gold via-[#D4AF37] to-heritage-gold mt-2 italic font-light"
                            >
                                Heritage
                            </motion.span>
                        </h1>
                    </motion.div>

                    {/* Animated Description */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 2 }}
                        className="text-lg md:text-2xl text-heritage-dark/60 mb-16 max-w-2xl mx-auto leading-relaxed font-light italic"
                    >
                        Location de robes de mariage, abeya et bijoux traditionnels. <br />
                        <span className="text-heritage-dark/80 not-italic font-bold text-sm uppercase tracking-widest block mt-4">— Djerba —</span>
                    </motion.p>

                    {/* Modern CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-8"
                    >
                        <Link to="/shop" className="group relative px-12 py-6 overflow-hidden rounded-full transition-all duration-500 hover:scale-105 active:scale-95">
                            <div className="absolute inset-0 bg-heritage-dark" />
                            <div className="absolute inset-0 bg-heritage-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                            <span className="relative z-10 flex items-center gap-3 text-white text-[10px] font-black uppercase tracking-[0.3em]">
                                Découvrir nos Locations
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </Link>

                        <Link to="/about" className="group flex items-center gap-4 text-heritage-dark/60 hover:text-heritage-gold transition-colors">
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] border-b border-heritage-dark/10 group-hover:border-heritage-gold pb-1 transition-all">Notre ADN</span>
                            <div className="w-10 h-10 rounded-full border border-heritage-gold/20 flex items-center justify-center group-hover:bg-heritage-gold group-hover:text-white transition-all">
                                <ScrollText className="w-4 h-4" />
                            </div>
                        </Link>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
            >
                <span className="text-[8px] font-black uppercase tracking-widest text-heritage-dark">Scroll</span>
                <div className="w-px h-12 bg-gradient-to-b from-heritage-dark to-transparent" />
            </motion.div>
        </div>
    );
};

export default Hero;
