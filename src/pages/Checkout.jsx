
import React, { useState } from 'react';
import { CreditCard, Truck, Check, Lock, ShoppingCart, Banknote, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Checkout = () => {
    const [step, setStep] = useState(1);
    const [paymentMethod, setPaymentMethod] = useState('card');
    const navigate = useNavigate();
    const { cart, getCartTotal } = useCart();

    const subtotal = getCartTotal();
    const total = subtotal;

    if (cart.length === 0) {
        return (
            <div className="pt-32 pb-20 bg-heritage-cream min-h-screen flex flex-col items-center justify-center text-center px-6">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 shadow-xl">
                    <ShoppingCart className="w-10 h-10 text-heritage-gold/20" />
                </div>
                <h1 className="text-3xl font-serif font-black text-heritage-dark mb-4">Votre Panier est Vide</h1>
                <Link to="/shop" className="bg-heritage-dark hover:bg-heritage-gold text-white font-black py-4 px-10 rounded-full transition-all uppercase tracking-widest text-xs">
                    Retour au Catalogue
                </Link>
            </div>
        );
    }

    return (
        <div className="pt-40 pb-20 bg-heritage-cream min-h-screen text-heritage-dark">
            <div className="max-w-5xl mx-auto px-6">
                <h1 className="text-4xl font-serif font-black mb-12 tracking-tighter uppercase">Finaliser la Commande</h1>

                {/* Steps Indicator */}
                <div className="flex items-center justify-between mb-16 relative">
                    <div className="absolute left-0 top-5 w-full h-px bg-heritage-gold/20 -z-0"></div>
                    {[
                        { num: 1, label: "Livraison" },
                        { num: 2, label: "Paiement" },
                        { num: 3, label: "Confirmation" }
                    ].map((s) => (
                        <div key={s.num} className="relative z-10 flex flex-col items-center gap-3 bg-heritage-cream px-6">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold font-serif transition-colors ${step >= s.num ? 'bg-heritage-dark text-white' : 'bg-white text-heritage-dark/30 border border-heritage-gold/10 shadow-sm'}`}>
                                {step > s.num ? <Check className="w-5 h-5" /> : s.num}
                            </div>
                            <span className={`text-[10px] font-black uppercase tracking-widest ${step >= s.num ? 'text-heritage-dark' : 'text-heritage-dark/30'}`}>{s.label}</span>
                        </div>
                    ))}
                </div>

                <div className="grid lg:grid-cols-3 gap-12 items-start">
                    {/* Main Form Area */}
                    <div className="lg:col-span-2 space-y-8">
                        {step === 1 && (
                            <div className="bg-white p-10 rounded-3xl border border-heritage-gold/10 shadow-xl">
                                <h2 className="text-2xl font-serif font-black mb-8 flex items-center gap-4 text-heritage-dark uppercase tracking-tight">
                                    <Truck className="w-6 h-6 text-heritage-gold" /> Détails de Livraison
                                </h2>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-heritage-dark/40 uppercase tracking-widest ml-1">Prénom</label>
                                        <input type="text" placeholder="Entrez votre prénom" className="w-full bg-heritage-cream/30 border border-heritage-gold/10 rounded-xl p-4 text-heritage-dark focus:border-heritage-gold outline-none transition-all placeholder:text-heritage-dark/20" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-heritage-dark/40 uppercase tracking-widest ml-1">Nom</label>
                                        <input type="text" placeholder="Entrez votre nom" className="w-full bg-heritage-cream/30 border border-heritage-gold/10 rounded-xl p-4 text-heritage-dark focus:border-heritage-gold outline-none transition-all placeholder:text-heritage-dark/20" />
                                    </div>
                                    <div className="col-span-2 space-y-2">
                                        <label className="text-[10px] font-black text-heritage-dark/40 uppercase tracking-widest ml-1">Adresse de résidence</label>
                                        <input type="text" placeholder="Numéro, nom de rue..." className="w-full bg-heritage-cream/30 border border-heritage-gold/10 rounded-xl p-4 text-heritage-dark focus:border-heritage-gold outline-none transition-all placeholder:text-heritage-dark/20" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-heritage-dark/40 uppercase tracking-widest ml-1">Ville</label>
                                        <input type="text" placeholder="Tunis, Sousse..." className="w-full bg-heritage-cream/30 border border-heritage-gold/10 rounded-xl p-4 text-heritage-dark focus:border-heritage-gold outline-none transition-all placeholder:text-heritage-dark/20" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-heritage-dark/40 uppercase tracking-widest ml-1">Code Postal</label>
                                        <input type="text" placeholder="1001..." className="w-full bg-heritage-cream/30 border border-heritage-gold/10 rounded-xl p-4 text-heritage-dark focus:border-heritage-gold outline-none transition-all placeholder:text-heritage-dark/20" />
                                    </div>
                                    <div className="col-span-2 space-y-2">
                                        <label className="text-[10px] font-black text-heritage-dark/40 uppercase tracking-widest ml-1">Téléphone de contact</label>
                                        <input type="tel" placeholder="+216 ..." className="w-full bg-heritage-cream/30 border border-heritage-gold/10 rounded-xl p-4 text-heritage-dark focus:border-heritage-gold outline-none transition-all placeholder:text-heritage-dark/20" />
                                    </div>
                                </div>
                                <button onClick={() => setStep(2)} className="w-full mt-10 bg-heritage-dark text-white font-black py-5 rounded-full hover:bg-heritage-gold transition-all shadow-xl uppercase tracking-[0.2em] text-xs">
                                    Continuer vers le Paiement
                                </button>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="bg-white p-10 rounded-3xl border border-heritage-gold/10 shadow-xl">
                                <h2 className="text-2xl font-serif font-black mb-8 flex items-center gap-4 text-heritage-dark uppercase tracking-tight">
                                    <CreditCard className="w-6 h-6 text-heritage-gold" /> Mode de Règlement
                                </h2>
                                <div className="space-y-8">
                                    {/* Payment Method Selection */}
                                    <div className="grid grid-cols-2 gap-6">
                                        <div
                                            onClick={() => setPaymentMethod('card')}
                                            className={`p-6 border rounded-2xl flex flex-col items-center justify-center gap-3 cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-heritage-gold bg-heritage-gold/5 shadow-inner' : 'border-heritage-gold/10 bg-heritage-cream/20 hover:bg-heritage-cream/50'}`}
                                        >
                                            <CreditCard className={`w-8 h-8 ${paymentMethod === 'card' ? 'text-heritage-gold' : 'text-heritage-dark/20'}`} />
                                            <span className={`text-[10px] font-black uppercase tracking-widest ${paymentMethod === 'card' ? 'text-heritage-dark' : 'text-heritage-dark/40'}`}>Carte Bancaire</span>
                                        </div>
                                        <div
                                            onClick={() => setPaymentMethod('cash')}
                                            className={`p-6 border rounded-2xl flex flex-col items-center justify-center gap-3 cursor-pointer transition-all ${paymentMethod === 'cash' ? 'border-heritage-gold bg-heritage-gold/5 shadow-inner' : 'border-heritage-gold/10 bg-heritage-cream/20 hover:bg-heritage-cream/50'}`}
                                        >
                                            <Banknote className={`w-8 h-8 ${paymentMethod === 'cash' ? 'text-heritage-gold' : 'text-heritage-dark/20'}`} />
                                            <span className={`text-[10px] font-black uppercase tracking-widest ${paymentMethod === 'cash' ? 'text-heritage-dark' : 'text-heritage-dark/40'}`}>Espèces à la Livraison</span>
                                        </div>
                                    </div>

                                    {/* Card Form */}
                                    {paymentMethod === 'card' && (
                                        <div className="space-y-4 p-6 bg-heritage-cream/20 rounded-2xl border border-heritage-gold/10 mt-6">
                                            <div className="flex justify-between items-center mb-4">
                                                <span className="text-[10px] font-black text-heritage-dark/30 uppercase tracking-widest">Cartes acceptées</span>
                                                <div className="flex gap-2">
                                                    <div className="w-8 h-5 bg-white border border-heritage-gold/10 rounded shadow-sm flex items-center justify-center text-[6px] font-black">VISA</div>
                                                    <div className="w-8 h-5 bg-white border border-heritage-gold/10 rounded shadow-sm flex items-center justify-center text-[6px] font-black">MC</div>
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-heritage-dark/40 uppercase tracking-widest ml-1">Numéro de Carte</label>
                                                <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-white border border-heritage-gold/10 rounded-xl py-4 px-5 text-heritage-dark outline-none focus:border-heritage-gold transition-all" />
                                            </div>
                                            <div className="grid grid-cols-2 gap-6">
                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-black text-heritage-dark/40 uppercase tracking-widest ml-1">Expiration</label>
                                                    <input type="text" placeholder="MM / YY" className="w-full bg-white border border-heritage-gold/10 rounded-xl py-4 px-5 text-heritage-dark outline-none focus:border-heritage-gold transition-all" />
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-black text-heritage-dark/40 uppercase tracking-widest ml-1">CVC / CVV</label>
                                                    <input type="text" placeholder="123" className="w-full bg-white border border-heritage-gold/10 rounded-xl py-4 px-5 text-heritage-dark outline-none focus:border-heritage-gold transition-all" />
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2 text-[10px] font-black text-emerald-600 mt-4 uppercase tracking-widest">
                                                <Lock className="w-3 h-3" />
                                                Cryptage SSL 256 bits Hautement Sécurisé
                                            </div>
                                        </div>
                                    )}

                                    {/* Cash Info */}
                                    {paymentMethod === 'cash' && (
                                        <div className="p-10 bg-heritage-cream/20 rounded-2xl border border-heritage-gold/10 mt-6 text-center space-y-4">
                                            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm border border-heritage-gold/10">
                                                <Banknote className="w-8 h-8 text-heritage-gold" />
                                            </div>
                                            <p className="text-heritage-dark font-serif font-black text-xl">L'Héritage à votre Porte</p>
                                            <p className="text-sm text-heritage-dark/60 font-light italic">Nos coursiers de confiance collecteront la somme de <span className="text-heritage-gold font-black font-mono not-italic">{total.toLocaleString()} DT</span> lors de la remise de votre précieux colis.</p>
                                        </div>
                                    )}
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4 mt-12">
                                    <button onClick={() => setStep(1)} className="flex-1 border border-heritage-gold/20 text-heritage-dark/60 font-black py-5 rounded-full hover:bg-heritage-cream transition-all uppercase tracking-widest text-xs">
                                        Back to Shipping
                                    </button>
                                    <button onClick={() => navigate('/order-success')} className="flex-[2] bg-heritage-dark text-white font-black py-5 rounded-full hover:bg-heritage-gold transition-all shadow-xl uppercase tracking-widest text-xs flex items-center justify-center gap-3">
                                        {paymentMethod === 'card' ? `Payer ${total.toLocaleString()} DT` : 'Confirmer la Commande'}
                                        <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Order Summary */}
                    <div className="h-fit bg-white p-8 rounded-3xl border border-heritage-gold/10 sticky top-40 shadow-xl space-y-8">
                        <h3 className="text-xl font-serif font-black text-heritage-dark uppercase tracking-tight border-b border-heritage-gold/10 pb-4">Résumé Heritage</h3>

                        <div className="space-y-6">
                            {cart.map(item => (
                                <div key={item.uniqueId} className="flex gap-4 group">
                                    <div className="w-20 h-24 bg-heritage-cream rounded-xl overflow-hidden shrink-0 border border-heritage-gold/5">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                    </div>
                                    <div className="flex-1 flex flex-col justify-between py-1">
                                        <div>
                                            <p className="text-heritage-dark font-serif font-bold text-sm leading-tight">{item.name}</p>
                                            <p className="text-heritage-dark/30 text-[10px] font-black uppercase tracking-widest mt-1">Qté: {item.quantity}</p>
                                        </div>
                                        <p className="text-heritage-gold font-mono font-bold text-sm">{(item.price * item.quantity).toLocaleString()} DT</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-heritage-gold/10 pt-8 space-y-4">
                            <div className="flex justify-between text-heritage-dark/40 font-black uppercase tracking-widest text-[10px]">
                                <span>Sous-total</span>
                                <span className="text-heritage-dark">{subtotal.toLocaleString()} DT</span>
                            </div>
                            <div className="flex justify-between text-heritage-dark/40 font-black uppercase tracking-widest text-[10px]">
                                <span>Livraison Prestige</span>
                                <span className="text-emerald-600">OFFERTE</span>
                            </div>
                            <div className="pt-4 flex justify-between text-heritage-dark font-black text-2xl tracking-tighter border-t border-heritage-gold/5">
                                <span>TOTAL</span>
                                <span className="text-heritage-gold font-mono">{total.toLocaleString()} DT</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
