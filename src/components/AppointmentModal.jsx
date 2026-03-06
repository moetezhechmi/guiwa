import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, X, Mail, Phone, User } from 'lucide-react';

const AppointmentModal = ({ isOpen, onClose, product = null }) => {
    const [appointmentData, setAppointmentData] = useState({
        name: '',
        phone: '',
        email: '',
        date: '',
        time: '',
        message: ''
    });

    const handleChange = (e) => {
        setAppointmentData({ ...appointmentData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Créer un lien WhatsApp avec les informations
        const message = `Bonjour, je souhaite prendre un rendez-vous.\n\nNom: ${appointmentData.name}\nTéléphone: ${appointmentData.phone}\nEmail: ${appointmentData.email}\nDate souhaitée: ${appointmentData.date}\nHeure souhaitée: ${appointmentData.time}\nMessage: ${appointmentData.message || 'Aucun message'}`;
        const whatsappUrl = `https://wa.me/21629278290?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
        onClose();
        setAppointmentData({ name: '', phone: '', email: '', date: '', time: '', message: '' });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/50 backdrop-blur-sm" onClick={onClose}>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-3xl p-8 md:p-12 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl"
            >
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 w-10 h-10 rounded-full border border-heritage-gold/20 flex items-center justify-center hover:bg-heritage-gold hover:text-white transition-all"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-heritage-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Calendar className="w-8 h-8 text-heritage-gold" />
                    </div>
                    <h3 className="text-3xl font-serif font-black text-heritage-dark mb-2 uppercase tracking-tighter">Prendre un Rendez-vous</h3>
                    <p className="text-heritage-dark/60 text-sm">Remplissez le formulaire et nous vous contacterons</p>
                    {product && (
                        <div className="mt-4 p-4 bg-heritage-cream/50 rounded-xl border border-heritage-gold/20">
                            <p className="text-sm font-bold text-heritage-dark mb-1">{product.name}</p>
                            <p className="text-xs text-heritage-gold font-black uppercase tracking-wider">{product.price} DT / Location</p>
                        </div>
                    )}
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-heritage-dark/40 uppercase tracking-widest ml-1 flex items-center gap-2">
                                <User className="w-3 h-3" />
                                Nom complet
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={appointmentData.name}
                                onChange={handleChange}
                                placeholder="Votre nom"
                                className="w-full bg-heritage-cream/30 border border-heritage-gold/10 rounded-xl py-4 px-4 text-heritage-dark placeholder:text-heritage-dark/20 focus:outline-none focus:border-heritage-gold transition-all"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-heritage-dark/40 uppercase tracking-widest ml-1 flex items-center gap-2">
                                <Phone className="w-3 h-3" />
                                Téléphone
                            </label>
                            <input
                                type="tel"
                                name="phone"
                                value={appointmentData.phone}
                                onChange={handleChange}
                                placeholder="+216 XX XXX XXX"
                                className="w-full bg-heritage-cream/30 border border-heritage-gold/10 rounded-xl py-4 px-4 text-heritage-dark placeholder:text-heritage-dark/20 focus:outline-none focus:border-heritage-gold transition-all"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-heritage-dark/40 uppercase tracking-widest ml-1 flex items-center gap-2">
                            <Mail className="w-3 h-3" />
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={appointmentData.email}
                            onChange={handleChange}
                            placeholder="votre@email.com"
                            className="w-full bg-heritage-cream/30 border border-heritage-gold/10 rounded-xl py-4 px-4 text-heritage-dark placeholder:text-heritage-dark/20 focus:outline-none focus:border-heritage-gold transition-all"
                            required
                        />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-heritage-dark/40 uppercase tracking-widest ml-1">Date souhaitée</label>
                            <input
                                type="date"
                                name="date"
                                value={appointmentData.date}
                                onChange={handleChange}
                                min={new Date().toISOString().split('T')[0]}
                                className="w-full bg-heritage-cream/30 border border-heritage-gold/10 rounded-xl py-4 px-4 text-heritage-dark focus:outline-none focus:border-heritage-gold transition-all"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-heritage-dark/40 uppercase tracking-widest ml-1">Heure souhaitée</label>
                            <input
                                type="time"
                                name="time"
                                value={appointmentData.time}
                                onChange={handleChange}
                                className="w-full bg-heritage-cream/30 border border-heritage-gold/10 rounded-xl py-4 px-4 text-heritage-dark focus:outline-none focus:border-heritage-gold transition-all"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-heritage-dark/40 uppercase tracking-widest ml-1">Message (optionnel)</label>
                        <textarea
                            name="message"
                            value={appointmentData.message}
                            onChange={handleChange}
                            placeholder="Décrivez votre besoin..."
                            rows="4"
                            className="w-full bg-heritage-cream/30 border border-heritage-gold/10 rounded-xl py-4 px-4 text-heritage-dark placeholder:text-heritage-dark/20 focus:outline-none focus:border-heritage-gold transition-all resize-none"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-heritage-gold hover:bg-[#D4AF37] text-white py-5 rounded-full font-black text-[10px] uppercase tracking-[0.3em] transition-all shadow-xl flex items-center justify-center gap-3"
                    >
                        <Calendar className="w-4 h-4" />
                        Confirmer le Rendez-vous
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

export default AppointmentModal;
