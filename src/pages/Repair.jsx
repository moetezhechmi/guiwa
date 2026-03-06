
import React from 'react';
import { Scissors, CheckCircle, Clock, Heart, Award, Sparkles } from 'lucide-react';

const Repair = () => {
    return (
        <div className="pt-40 min-h-screen bg-heritage-cream px-6 pb-20 text-heritage-dark">
            {/* Background Texture Overlay */}
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none"
                style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/az-subtle.png')` }} />

            <div className="max-w-4xl mx-auto text-center mb-16 relative z-10">
                <h1 className="text-5xl md:text-6xl font-serif font-black mb-6">L’ATELIER <span className="text-heritage-gold">SUR-MESURE</span></h1>
                <p className="text-heritage-dark/60 text-lg font-light italic">
                    Confiez vos rêves à nos maîtres artisans. De la prise de mesure à la broderie finale, nous créons des pièces uniques qui épousent votre silhouette et votre histoire.
                </p>
            </div>

            <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 mb-20 relative z-10">
                {[
                    { icon: Clock, title: "Délai de Confection", desc: "Entre 3 et 6 semaines selon la complexité des broderies demandées." },
                    { icon: CheckCircle, title: "Qualité Impériale", desc: "Utilisation exclusive de fils d'or, de soie pure et de velours haut de gamme." },
                    { icon: Award, title: "Maîtres Artisans", desc: "Vos pièces sont confectionnées par des artisans ayant plus de 20 ans d'expérience." },
                ].map((feature, i) => (
                    <div key={i} className="bg-white p-8 rounded-2xl border border-heritage-gold/10 text-center hover:border-heritage-gold/30 transition-all shadow-sm hover:shadow-xl">
                        <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-heritage-gold/5 flex items-center justify-center text-heritage-gold">
                            <feature.icon className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-serif font-bold text-heritage-dark mb-3 uppercase tracking-widest">{feature.title}</h3>
                        <p className="text-heritage-dark/60 text-sm">{feature.desc}</p>
                    </div>
                ))}
            </div>

            <div className="max-w-5xl mx-auto bg-white rounded-3xl overflow-hidden border border-heritage-gold/10 shadow-2xl relative z-10">
                <div className="grid md:grid-cols-2">
                    <div className="p-10 space-y-8">
                        <h2 className="text-3xl font-serif font-black text-heritage-dark">Tarifs de l'Atelier</h2>

                        <div className="space-y-4">
                            {[
                                { service: "Ajustement de Jebba", type: "Retouche fine", price: "45 DT" },
                                { service: "Broderie Personnalisée", type: "Fil d'argent", price: "à partir de 120 DT" },
                                { service: "Confection Complète", type: "Sur-mesure", price: "selon devis" },
                                { service: "Restauration Ancienne", type: "Pièces d'époque", price: "sur expertise" },
                                { service: "Nettoyage Artisanal", type: "Soin délicat", price: "35 DT" },
                            ].map((item, i) => (
                                <div key={i} className="flex justify-between items-center p-4 bg-heritage-cream/30 rounded-xl border border-heritage-gold/5 hover:border-heritage-gold/20 transition-all">
                                    <div>
                                        <h4 className="text-heritage-dark font-serif font-bold">{item.service}</h4>
                                        <p className="text-[10px] text-heritage-dark/40 uppercase font-black tracking-widest">{item.type}</p>
                                    </div>
                                    <span className="text-heritage-gold font-mono font-bold text-lg">{item.price}</span>
                                </div>
                            ))}
                        </div>

                        <button className="w-full py-5 bg-heritage-dark text-white font-black uppercase tracking-[0.2em] text-xs rounded-xl hover:bg-heritage-gold transition-all mt-4 shadow-xl">
                            Prendre Rendez-vous à l'Atelier
                        </button>
                    </div>

                    <div className="relative h-full min-h-[400px]">
                        <div className="absolute inset-0 bg-heritage-gold/10 z-10 mix-blend-multiply"></div>
                        <img
                            src="https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&q=80&w=800"
                            className="absolute inset-0 w-full h-full object-cover"
                            alt="Maitre Artisane Guiwa accessoires"
                        />
                        <div className="absolute bottom-0 left-0 right-0 p-8 z-20 bg-gradient-to-t from-white to-transparent">
                            <p className="text-heritage-dark text-lg font-serif italic">"Chaque point de broderie est une promesse d'éternité pour notre patrimoine."</p>
                            <p className="text-heritage-gold text-xs font-black uppercase tracking-widest mt-2">- Maîtresse Brodeuse Nejiba</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Repair;
