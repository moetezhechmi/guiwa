
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, DollarSign, ClipboardCheck } from 'lucide-react';

const SellDevice = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        type: '',
        condition: '',
        model: ''
    });

    const handleNextStep = (e) => {
        e.preventDefault();
        setStep(step + 1);
    };

    return (
        <div className="pt-40 min-h-screen bg-heritage-cream px-6 pb-20 text-heritage-dark">
            {/* Background Texture Overlay */}
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none"
                style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/az-subtle.png')` }} />

            {/* Header */}
            <div className="max-w-4xl mx-auto text-center mb-16 relative z-10">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl md:text-6xl font-serif font-black mb-6 uppercase tracking-tighter"
                >
                    ESTIMATION <span className="text-heritage-gold">PRÉCIEUSE</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-heritage-dark/60 text-lg max-w-2xl mx-auto font-light italic"
                >
                    Offrez une seconde vie à vos pièces d'exception. La Maison Guiwa accessoires rachète vos articles de patrimoine authentiques après expertise.
                </motion.p>
            </div>

            {/* Workflow Steps */}
            <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 mb-20 relative z-10">
                {/* Connector Line (Desktop) */}
                <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-heritage-gold/20 -z-10" />

                {[
                    { icon: ClipboardCheck, title: "Description", desc: "Détaillez la pièce (Type, Matière, État)." },
                    { icon: DollarSign, title: "Expertise", desc: "Nos maîtres artisans estiment la valeur de l'article." },
                    { icon: CheckCircle2, title: "Rachat Heritage", desc: "Recevez une offre de rachat immédiate ou un avoir." },
                ].map((s, i) => (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        viewport={{ once: true }}
                        key={i}
                        className="bg-white p-8 rounded-3xl border border-heritage-gold/10 text-center shadow-sm hover:shadow-xl transition-all"
                    >
                        <div className="w-12 h-12 mx-auto mb-6 rounded-xl bg-heritage-gold flex items-center justify-center text-white shadow-lg">
                            <s.icon className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-serif font-bold text-heritage-dark mb-2 uppercase tracking-widest">{s.title}</h3>
                        <p className="text-heritage-dark/40 text-sm leading-relaxed">{s.desc}</p>
                    </motion.div>
                ))}
            </div>

            {/* Form Section */}
            <div className="max-w-3xl mx-auto bg-white rounded-[40px] overflow-hidden border border-heritage-gold/10 shadow-2xl p-8 md:p-14 relative min-h-[400px] z-10">
                <AnimatePresence mode="wait">
                    {step === 1 ? (
                        <motion.form
                            key="step1"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="space-y-10"
                            onSubmit={handleNextStep}
                        >
                            <div className="grid md:grid-cols-2 gap-10">
                                {/* Type de Pièce */}
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-heritage-dark/40 uppercase tracking-widest ml-1">Type de Pièce</label>
                                    <select
                                        className="w-full bg-heritage-cream/30 border border-heritage-gold/10 text-heritage-dark rounded-2xl px-5 py-4 focus:outline-none focus:border-heritage-gold transition-all"
                                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                        required
                                    >
                                        <option value="">A sélectionner...</option>
                                        <option value="jebba">Jebba</option>
                                        <option value="kaftan">Kaftan / Takchita</option>
                                        <option value="barnous">Barnous</option>
                                        <option value="accessoire">Accessoire Traditionnel</option>
                                    </select>
                                </div>

                                {/* État de l'article */}
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-heritage-dark/40 uppercase tracking-widest ml-1">État de conservation</label>
                                    <select
                                        className="w-full bg-heritage-cream/30 border border-heritage-gold/10 text-heritage-dark rounded-2xl px-5 py-4 focus:outline-none focus:border-heritage-gold transition-all"
                                        onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                                        required
                                    >
                                        <option value="">A sélectionner...</option>
                                        <option value="neuf">Comme neuf (porté 1-2 fois)</option>
                                        <option value="tres_bon">Très bon état</option>
                                        <option value="bon">Bon état (petites retouches à prévoir)</option>
                                        <option value="collection">Ancien / Vintage (Pièce de collection)</option>
                                    </select>
                                </div>
                            </div>

                            {/* Description libre */}
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-heritage-dark/40 uppercase tracking-widest ml-1">Description & Histoire de la pièce</label>
                                <textarea
                                    placeholder="Détaillez la matière, le type de broderie, l'époque..."
                                    className="w-full bg-heritage-cream/30 border border-heritage-gold/10 text-heritage-dark rounded-2xl px-5 py-4 focus:outline-none focus:border-heritage-gold transition-all min-h-[120px]"
                                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                                    required
                                />
                            </div>

                            {/* Photo Upload Area */}
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-heritage-dark/40 uppercase tracking-widest ml-1">Photographies de l'article</label>
                                <div className="relative border-2 border-dashed border-heritage-gold/10 hover:border-heritage-gold rounded-3xl p-10 transition-all text-center cursor-pointer bg-heritage-cream/10">
                                    <input
                                        type="file"
                                        multiple
                                        accept="image/*"
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    />
                                    <div className="flex flex-col items-center justify-center gap-4">
                                        <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-sm border border-heritage-gold/10">
                                            <svg className="w-7 h-7 text-heritage-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        </div>
                                        <p className="text-heritage-dark/40 text-sm font-light italic">
                                            Glissez vos photos ici ou <span className="text-heritage-gold font-bold not-italic hover:underline">explorez vos fichiers</span>
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full py-6 bg-heritage-dark text-white font-black rounded-full hover:bg-heritage-gold transition-all shadow-xl flex items-center justify-center gap-4 uppercase tracking-[0.2em] text-xs group"
                            >
                                Envoyer pour Expertise
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </motion.form>
                    ) : (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center py-12"
                        >
                            <div className="w-24 h-24 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8 border border-emerald-100 shadow-sm">
                                <CheckCircle2 className="w-10 h-10" />
                            </div>
                            <h2 className="text-4xl font-serif font-black text-heritage-dark mb-4 uppercase tracking-tighter">Dossier Transmis</h2>
                            <p className="text-heritage-dark/60 mb-12 max-w-sm mx-auto font-light italic leading-relaxed">
                                Nos experts analysent vos informations. Vous recevrez une première estimation de la Maison Guiwa accessoires sous 24 à 48 heures.
                            </p>
                            <a
                                href={`https://wa.me/21629278290?text=Bonjour Maison Guiwa accessoires, je souhaite faire expertiser une pièce de type ${formData.type} (${formData.condition}).`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-4 bg-[#25D366] hover:bg-[#128C7E] text-white px-12 py-5 rounded-full font-black transition-all shadow-2xl uppercase tracking-widest text-xs"
                            >
                                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                </svg>
                                Expertiser via WhatsApp
                            </a>
                            <button
                                onClick={() => setStep(1)}
                                className="block mx-auto mt-8 text-[10px] font-black text-heritage-dark/30 uppercase tracking-[0.3em] hover:text-heritage-gold transition-colors"
                            >
                                Commencer une nouvelle expertise
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default SellDevice;
