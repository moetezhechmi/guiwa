
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogIn, Mail, Lock, ArrowRight } from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Login with:', formData);
        navigate('/profile');
    };

    return (
        <div className="min-h-screen pt-40 pb-12 flex items-center justify-center px-6 bg-heritage-cream">
            {/* Background Texture Overlay */}
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none"
                style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/az-subtle.png')` }} />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md bg-white rounded-3xl p-10 border border-heritage-gold/10 shadow-2xl relative z-10"
            >
                <div className="text-center mb-10">
                    <div className="w-20 h-20 bg-heritage-gold/5 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-heritage-gold/10">
                        <LogIn className="w-10 h-10 text-heritage-gold" />
                    </div>
                    <h2 className="text-3xl font-serif font-black text-heritage-dark mb-3 uppercase tracking-tighter">Bienvenue</h2>
                    <p className="text-heritage-dark/40 font-light italic text-sm px-4 leading-relaxed">Accédez à votre espace privilégié Maison Guiwa accessoires.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-heritage-dark/40 uppercase tracking-widest ml-1">Adresse E-mail</label>
                        <div className="relative">
                            <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-heritage-gold/40" />
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="votre@prestige.com"
                                className="w-full bg-heritage-cream/30 border border-heritage-gold/10 rounded-xl py-4 pl-14 pr-4 text-heritage-dark placeholder-heritage-dark/20 focus:outline-none focus:border-heritage-gold transition-all"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-heritage-dark/40 uppercase tracking-widest ml-1">Mot de Passe</label>
                        <div className="relative">
                            <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-heritage-gold/40" />
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="••••••••"
                                className="w-full bg-heritage-cream/30 border border-heritage-gold/10 rounded-xl py-4 pl-14 pr-4 text-heritage-dark placeholder-heritage-dark/20 focus:outline-none focus:border-heritage-gold transition-all"
                                required
                            />
                        </div>
                        <div className="flex justify-end mt-2">
                            <Link to="#" className="text-xs font-black text-heritage-gold/60 hover:text-heritage-gold uppercase tracking-widest">Oublié ?</Link>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-heritage-dark text-white font-black py-5 rounded-full transition-all shadow-xl hover:bg-heritage-gold flex items-center justify-center gap-3 uppercase tracking-widest text-xs group"
                    >
                        Se Connecter
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>

                <div className="mt-10 text-center">
                    <p className="text-heritage-dark/40 text-[10px] font-black uppercase tracking-widest mb-2">Pas encore de compte ?</p>
                    <Link to="/register" className="text-heritage-gold font-black hover:text-heritage-dark transition-colors uppercase tracking-[0.2em] text-xs border-b border-heritage-gold/20 pb-0.5">
                        Devenir Membre Heritage
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
