
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Package, LogOut, Settings, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('orders');

    const handleLogout = () => {
        navigate('/login');
    };

    const orders = [
        { id: '#H-7829', date: '22 Jan 2026', status: 'shipping', total: '1,590 DT', items: 'Jebba Royale en Soie Fine' },
        { id: '#H-5521', date: '10 Jan 2026', status: 'delivered', total: '450 DT', items: 'Kaftan Brodé Main' },
        { id: '#H-1102', date: '15 Dec 2025', status: 'delivered', total: '120 DT', items: 'Ceinture Artisanale en Or' },
    ];

    return (
        <div className="min-h-screen pt-40 pb-20 bg-heritage-cream text-heritage-dark px-6">
            {/* Background Texture Overlay */}
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none"
                style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/az-subtle.png')` }} />

            <div className="container mx-auto max-w-5xl relative z-10">
                <div className="flex flex-col md:flex-row gap-12">
                    {/* Sidebar / User Info */}
                    <div className="w-full md:w-1/3">
                        <div className="bg-white rounded-3xl p-8 border border-heritage-gold/10 shadow-2xl sticky top-40">
                            <div className="flex flex-col items-center text-center mb-10">
                                <div className="w-24 h-24 bg-heritage-cream rounded-full flex items-center justify-center mb-4 border-2 border-heritage-gold shadow-xl">
                                    <User className="w-10 h-10 text-heritage-dark" />
                                </div>
                                <h3 className="text-2xl font-serif font-black text-heritage-dark">Moez Ben Salem</h3>
                                <p className="text-[10px] font-black text-heritage-gold uppercase tracking-[0.3em] mt-2 px-4 py-1 bg-heritage-gold/5 rounded-full inline-block border border-heritage-gold/20">Client Privilégié Heritage</p>
                            </div>

                            <nav className="space-y-3">
                                <button
                                    onClick={() => setActiveTab('orders')}
                                    className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 text-[10px] font-black uppercase tracking-widest ${activeTab === 'orders' ? 'bg-heritage-dark text-white shadow-xl' : 'text-heritage-dark/40 hover:text-heritage-dark hover:bg-heritage-cream'}`}
                                >
                                    <Package className="w-4 h-4" />
                                    Mes Commandes
                                </button>
                                <button
                                    onClick={() => setActiveTab('info')}
                                    className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 text-[10px] font-black uppercase tracking-widest ${activeTab === 'info' ? 'bg-heritage-dark text-white shadow-xl' : 'text-heritage-dark/40 hover:text-heritage-dark hover:bg-heritage-cream'}`}
                                >
                                    <User className="w-4 h-4" />
                                    Informations Personnelles
                                </button>
                                <button
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest text-heritage-dark/30 hover:text-red-500 hover:bg-red-50 transition-all duration-300 mt-6"
                                >
                                    <LogOut className="w-4 h-4" />
                                    Se Déconnecter
                                </button>
                            </nav>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            {activeTab === 'orders' && (
                                <div className="space-y-8">
                                    <h2 className="text-3xl font-serif font-black text-heritage-dark mb-10 tracking-tighter uppercase">Historique des Commandes</h2>
                                    <div className="space-y-4">
                                        {orders.map((order) => (
                                            <div key={order.id} className="bg-white rounded-2xl p-8 border border-heritage-gold/10 hover:border-heritage-gold/30 transition-all shadow-sm hover:shadow-xl group">
                                                <div className="flex flex-wrap justify-between items-start gap-6 mb-6">
                                                    <div>
                                                        <div className="flex items-center gap-4 mb-2">
                                                            <span className="font-serif font-black text-heritage-dark text-xl">{order.id}</span>
                                                            <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${order.status === 'delivered' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-heritage-gold/10 text-heritage-gold border border-heritage-gold/20'}`}>
                                                                {order.status === 'delivered' ? 'Livré avec succès' : 'En cours d\'acheminement'}
                                                            </span>
                                                        </div>
                                                        <p className="text-[10px] text-heritage-dark/30 font-black uppercase tracking-widest leading-relaxed">Commande passée le <br /><span className="text-heritage-dark/60">{order.date}</span></p>
                                                    </div>
                                                    <span className="text-2xl font-mono font-bold text-heritage-gold">{order.total}</span>
                                                </div>
                                                <div className="pt-6 border-t border-heritage-gold/5 flex justify-between items-center">
                                                    <span className="text-heritage-dark/60 font-light italic text-sm">{order.items}</span>
                                                    <button className="text-[10px] font-black text-heritage-dark uppercase tracking-widest hover:text-heritage-gold transition-colors border-b border-heritage-dark/10 pb-0.5">Détails de la pièce</button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'info' && (
                                <div className="bg-white rounded-3xl p-10 border border-heritage-gold/10 shadow-2xl">
                                    <h2 className="text-3xl font-serif font-black text-heritage-dark mb-10 tracking-tighter uppercase">Profil Membre Privilège</h2>
                                    <form className="space-y-8">
                                        <div className="grid md:grid-cols-2 gap-8">
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-heritage-dark/40 uppercase tracking-widest ml-1">Prénom</label>
                                                <div className="flex items-center gap-4 bg-heritage-cream/30 rounded-xl px-5 py-4 border border-heritage-gold/10">
                                                    <User className="w-4 h-4 text-heritage-gold/40" />
                                                    <input type="text" defaultValue="Moez" className="bg-transparent text-heritage-dark w-full focus:outline-none font-bold" />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-heritage-dark/40 uppercase tracking-widest ml-1">Nom</label>
                                                <div className="flex items-center gap-4 bg-heritage-cream/30 rounded-xl px-5 py-4 border border-heritage-gold/10">
                                                    <User className="w-4 h-4 text-heritage-gold/40" />
                                                    <input type="text" defaultValue="Ben Salem" className="bg-transparent text-heritage-dark w-full focus:outline-none font-bold" />
                                                </div>
                                            </div>
                                            <div className="md:col-span-2 space-y-2">
                                                <label className="text-[10px] font-black text-heritage-dark/40 uppercase tracking-widest ml-1">Adresse E-mail</label>
                                                <div className="flex items-center gap-4 bg-heritage-cream/30 rounded-xl px-5 py-4 border border-heritage-gold/10">
                                                    <Settings className="w-4 h-4 text-heritage-gold/40" />
                                                    <input type="email" defaultValue="moez.bensalem@heritage.tn" className="bg-transparent text-heritage-dark w-full focus:outline-none font-bold" />
                                                </div>
                                            </div>
                                            <div className="md:col-span-2 space-y-2">
                                                <label className="text-[10px] font-black text-heritage-dark/40 uppercase tracking-widest ml-1">Adresse de livraison par défaut</label>
                                                <div className="flex items-center gap-4 bg-heritage-cream/30 rounded-xl px-5 py-4 border border-heritage-gold/10">
                                                    <MapPin className="w-4 h-4 text-heritage-gold/40" />
                                                    <input type="text" defaultValue="15 Rue de Carthage, Les Berges du Lac 2, Tunis" className="bg-transparent text-heritage-dark w-full focus:outline-none font-bold" />
                                                </div>
                                            </div>
                                        </div>
                                        <button className="bg-heritage-dark hover:bg-heritage-gold text-white font-black py-4 px-10 rounded-full transition-all shadow-xl uppercase tracking-widest text-xs mt-4">
                                            Mettre à jour mes Informations
                                        </button>
                                    </form>
                                </div>
                            )}
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
