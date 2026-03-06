import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider = ({ children }) => {
    // Force French
    const [language] = useState('fr');

    useEffect(() => {
        localStorage.setItem('language', 'fr');
        document.dir = 'ltr';
        document.documentElement.style.fontFamily = "'Outfit', sans-serif";
    }, []);

    const translations = {
        fr: {
            nav: {
                home: 'Accueil',
                phones: 'Robes de Mariage',
                tablets: 'Abeya',
                consoles: 'Bijoux & Accessoires',
                sound: 'Vêtements Traditionnels',
                accessories: 'Accessoires',
                repair: 'Location',
                cart: 'Mon Panier',
                slogan: 'Location & Vente Djerbienne'
            },
            hero: {
                subtitle: 'Location & Vente — Djerbienne',
                mainTitle: "GUIWA ACCESSOIRES",
                mainTitleSub: "Tradition Authentique.",
                desc: "Location de robes de mariage, abeya et bijoux traditionnels. Pour vos événements les plus précieux.",
                cta_shop: 'Découvrir nos Locations',
                cta_repair: 'Location',
                expertise: 'Location Disponible',
                clients: 'Clients Satisfaits',
                avg_repair: 'Location',
                promo_product: 'Robe de Mariage',
                promo_desc: 'Location de robes traditionnelles djerbiennes pour votre jour de mariage.'
            },
            shop: {
                title: 'Catalogue Heritage',
                filters: 'Affiner',
                search_placeholder: 'Rechercher une pièce...',
                price_range: 'Prix',
                brands: 'Ateliers',
                no_products: 'Aucune pièce ne correspond à vos critères.',
                view_all: 'Voir tout le catalogue',
                previous: 'Précédent',
                next: 'Suivant',
                add_to_cart: 'Ajouter au Panier',
                all: 'Tout'
            },
            product: {
                not_found: 'Pièce Introuvable',
                back_catalog: 'Retour au catalogue',
                back: 'Retour',
                rating: 'Note',
                color: 'Coloris',
                storage: 'Taille',
                guarantee: 'Certificat d\'Authenticité',
                delivery: 'Livraison Sécurisée',
                refund: 'Retours Acceptés',
                add_to_cart: 'Ajouter au Panier'
            },
            cart: {
                title: 'Votre Sélection',
                empty_title: 'Votre Panier est vide',
                empty_desc: "L'élégance commence par un premier choix. Découvrez nos pièces d'exception.",
                view_catalog: 'Voir le Catalogue',
                items_count: 'pièces',
                unit_price: 'unité',
                summary: 'Résumé de la sélection',
                subtotal: 'Sous-total',
                shipping: 'Frais de port',
                free: 'Offerts',
                tax: 'Taxes incluses',
                total: 'Total',
                checkout: 'Passer à la réservation',
                secure: 'Paiement de Prestige Sécurisé'
            },
            footer: {
                desc: "Location et vente de vêtements traditionnels djerbiens. Robes de mariage, abeya, bijoux et accessoires pour vos plus beaux événements.",
                nav: 'Navigation',
                contact: 'Contact',
                rights: 'Tous droits réservés.',
                sell: 'Location'
            },
            about: {
                title: 'Notre Service',
                subtitle: 'Location & Vente Djerbienne',
                desc: 'Spécialisée dans la location de vêtements traditionnels djerbiens, Guiwa accessoires met à votre disposition une collection authentique de robes de mariage, abeya et bijoux.',
                address_title: 'Contactez-nous',
                address_val: 'Djerba, Tunisie',
                services: {
                    phone: { title: 'Robes de Mariage', desc: 'Location de robes traditionnelles pour votre jour de mariage' },
                    it: { title: 'Abeya', desc: 'Tenues traditionnelles djerbiennes authentiques' },
                    repair: { title: 'Bijoux', desc: 'Location de bijoux traditionnels pour compléter votre tenue' },
                    sound: { title: 'Vêtements Traditionnels', desc: 'Location et vente de vêtements djerbiens' }
                }
            }
        }
    };

    const t = (key) => {
        const keys = key.split('.');
        let value = translations['fr'];
        for (let k of keys) {
            value = value?.[k];
        }
        return value || key;
    };

    return (
        <LanguageContext.Provider value={{ language, t }}>
            {children}
        </LanguageContext.Provider>
    );
};
