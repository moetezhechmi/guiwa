
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const CollectionsMosaic = () => {
    const collections = [
        {
            title: "ROBES DE MARIAGE",
            subtitle: "Location pour votre jour de mariage",
            image: "https://www.elissar.tn/wp-content/uploads/2023/02/caftan-17.jpg",
            grid: "md:col-span-2 md:row-span-2",
            link: "/shop?cat=Robes"
        },
        {
            title: "ABEYA",
            subtitle: "Tenues traditionnelles djerbiennes",
            image: "https://www.elissar.tn/wp-content/uploads/2023/02/Site-8-1.jpg",
            grid: "md:col-span-1 md:row-span-1",
            link: "/shop?cat=Jebbas"
        },
        {
            title: "BIJOUX",
            subtitle: "Location de bijoux traditionnels",
            image: "https://www.elissar.tn/wp-content/uploads/2023/02/Site-9.jpg",
            grid: "md:col-span-1 md:row-span-1",
            link: "/shop?cat=Bijoux"
        },
        {
            title: "VÊTEMENTS TRADITIONNELS",
            subtitle: "Location et vente de tenues djerbiennes",
            image: "https://www.elissar.tn/wp-content/uploads/2023/02/jebba-1.jpg",
            grid: "md:col-span-2 md:row-span-1",
            link: "/shop?cat=Kaftans"
        }
    ];

    return (
        <section className="py-20 bg-heritage-cream overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-[10px] font-black text-heritage-gold uppercase tracking-[0.5em] mb-4 block">Location & Vente</span>
                    <h2 className="text-5xl md:text-7xl font-serif font-black text-heritage-dark tracking-tighter uppercase">Nos Collections</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-auto md:grid-rows-3 gap-8 h-auto md:h-[1000px]">
                    {collections.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: i * 0.1 }}
                            className={`${item.grid} relative group overflow-hidden rounded-[30px] shadow-2xl`}
                        >
                            <Link to={item.link}>
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-heritage-dark/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                                <div className="absolute inset-x-10 bottom-10 space-y-2">
                                    <h3 className="text-3xl font-serif font-black text-white tracking-widest">{item.title}</h3>
                                    <div className="flex items-center gap-4">
                                        <div className="h-px w-12 bg-heritage-gold" />
                                        <p className="text-[10px] text-white/70 font-black uppercase tracking-[0.2em]">{item.subtitle}</p>
                                    </div>

                                    <div className="pt-6 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                        <span className="text-[10px] font-black text-heritage-gold uppercase tracking-[0.5em] flex items-center gap-2">
                                            Découvrir la Galerie <span>→</span>
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CollectionsMosaic;
