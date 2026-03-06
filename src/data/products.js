
export const products = [
    // --- JEBBAS (Men's Collection) ---
    {
        id: 101,
        name: "Jebba Royale Guiwa accessoires",
        price: 850.00,
        category: "Jebbas",
        subCategory: "Soie Pure",
        subSubCategory: "Broderie Or",
        brand: "Heritage",
        image: "https://www.elissar.tn/wp-content/uploads/2023/02/Site-8-1.jpg",
        description: "Une pièce d'exception façonnée dans la pure soie de Lyon, brodée à la main avec du fil d'or pur. Le symbole ultime de l'élégance masculine tunisienne.",
        specs: [{ label: "Matière", value: "Soie Naturelle" }, { label: "Artisanat", value: "Brodé Main" }, { label: "Style", value: "Cérémonie" }],
        rating: 5.0,
        colors: [
            { name: "Émeraude Royal", hex: "#064E3B" },
            { name: "Bleu Impérial", hex: "#002366" },
            { name: "Noir Onyx", hex: "#000000" }
        ],
        storageOptions: ["S", "M", "L", "XL", "Sur-Mesure"]
    },
    {
        id: 102,
        name: "Barnous Signature Blanc",
        price: 1200.00,
        category: "Jebbas",
        subCategory: "Laine d'Exception",
        subSubCategory: "Traditionnel",
        brand: "Heritage",
        image: "https://www.elissar.tn/wp-content/uploads/2023/02/jebba.jpg",
        description: "Le Barnous classique en laine fine, symbole de protection et de dignité. Finitions en soie blanche pour une allure majestueuse.",
        specs: [{ label: "Poids", value: "Léger / Hiver" }, { label: "Tissage", value: "Manuel" }, { label: "Origine", value: "Tunis" }],
        rating: 4.9,
        colors: [{ name: "Blanc Pur", hex: "#FFFFFF" }],
        storageOptions: ["Taille Unique"]
    },

    // --- KAFTANS (Women's Collection) ---
    {
        id: 201,
        name: "Kaftan Carthage Silk",
        price: 1450.00,
        category: "Kaftans",
        subCategory: "Haute Couture",
        subSubCategory: "Broderie Fil d'Argent",
        brand: "Heritage",
        image: "https://www.elissar.tn/wp-content/uploads/2023/02/caftan-17.jpg",
        description: "Inspiré des parures de la noblesse carthaginoise, ce Kaftan en soie ivoire est une ode à la féminité éternelle. Broderies en relief réalisées par nos maîtres artisans.",
        specs: [{ label: "Tissu", value: "Soie Italienne" }, { label: "Détails", value: "Perles de Verre" }, { label: "Coupe", value: "Ajustée" }],
        rating: 4.9,
        colors: [
            { name: "Ivoire", hex: "#FDF5E6" },
            { name: "Rose Poudré", hex: "#FFD1DC" },
            { name: "Bleu Méditerranée", hex: "#0077BE" }
        ],
        storageOptions: ["S", "M", "L", "Sur-Mesure"]
    },

    // --- ORNEMENTS (Jewelry & Accessories) ---
    {
        id: 301,
        name: "Fibule Argent Patrimoine",
        price: 320.00,
        category: "Bijoux",
        subCategory: "Argent 925",
        subSubCategory: "Sidi Bou Said",
        brand: "Heritage",
        image: "https://www.elissar.tn/wp-content/uploads/2023/02/Site-9.jpg",
        description: "Une fibule traditionnelle en argent massif, finement ciselée. Un accessoire indispensable pour sublimer votre tenue heritage. Pièce certifiée par la Maison Guiwa accessoires.",
        specs: [{ label: "Métal", value: "Argent Pur" }, { label: "Poids", value: "120g" }, { label: "Époque", value: "Inspiration XIXe" }],
        rating: 5.0,
        colors: [{ name: "Argent", hex: "#C0C0C0" }],
        storageOptions: []
    },
    {
        id: 401,
        name: "Chechia Royale Laine",
        price: 85.00,
        category: "Bijoux",
        subCategory: "Laine Foulée",
        subSubCategory: "Tradition",
        brand: "Heritage",
        image: "https://www.elissar.tn/wp-content/uploads/2023/02/jebba-1.jpg",
        description: "La véritable Chechia tunisienne, teinte naturellement et foulée à la main. Le couvre-chef emblématique du raffinement de Tunis depuis des générations.",
        specs: [{ label: "Couleur", value: "Rouge Vermillon" }, { label: "Finition", value: "Velours" }, { label: "Qualité", value: "Premium" }],
        rating: 4.8,
        colors: [
            { name: "Rouge", hex: "#BE0032" },
            { name: "Bordeaux", hex: "#800000" }
        ],
        storageOptions: ["Standard"]
    },

    // --- ROBES DE MARIAGE (Wedding Dresses - Location) ---
    {
        id: 501,
        name: "Robe de Mariage Djerbienne Traditionnelle",
        price: 350.00,
        category: "Robes",
        subCategory: "Location",
        subSubCategory: "Traditionnel",
        brand: "Guiwa accessoires",
        image: "https://www.elissar.tn/wp-content/uploads/2023/02/caftan-17.jpg",
        description: "Robe de mariage traditionnelle djerbienne en soie, brodée à la main avec des motifs authentiques. Parfaite pour votre jour de mariage, cette pièce unique célèbre le patrimoine tunisien.",
        specs: [{ label: "Matière", value: "Soie Pure" }, { label: "Broderie", value: "Main" }, { label: "Style", value: "Djerbien" }],
        rating: 5.0,
        colors: [
            { name: "Blanc Ivoire", hex: "#FFFEF0" },
            { name: "Crème", hex: "#FFFDD0" },
            { name: "Beige", hex: "#F5F5DC" }
        ],
        storageOptions: ["S", "M", "L", "XL", "Sur-Mesure"],
        availability: "disponible",
        isRental: true
    },
    {
        id: 502,
        name: "Robe de Mariage Jelwa Brodée Or",
        price: 450.00,
        category: "Robes",
        subCategory: "Location",
        subSubCategory: "Jelwa",
        brand: "Guiwa accessoires",
        image: "https://www.elissar.tn/wp-content/uploads/2023/02/Site-8-1.jpg",
        description: "Magnifique jelwa de mariage avec broderies en fil d'or. Cette tenue traditionnelle djerbienne est un chef-d'œuvre d'artisanat, idéale pour votre cérémonie de mariage.",
        specs: [{ label: "Type", value: "Jelwa" }, { label: "Broderie", value: "Fil d'Or" }, { label: "Origine", value: "Djerba" }],
        rating: 5.0,
        colors: [
            { name: "Blanc Perle", hex: "#F8F6F0" },
            { name: "Ivoire", hex: "#FDF5E6" }
        ],
        storageOptions: ["M", "L", "XL", "Sur-Mesure"],
        availability: "disponible",
        isRental: true
    },
    {
        id: 503,
        name: "Robe de Mariage Abeya Premium",
        price: 400.00,
        category: "Robes",
        subCategory: "Location",
        subSubCategory: "Abeya",
        brand: "Guiwa accessoires",
        image: "https://www.elissar.tn/wp-content/uploads/2023/02/Site-9.jpg",
        description: "Robe abeya de luxe pour votre mariage. Tissu de qualité supérieure avec finitions soignées et broderies traditionnelles. Une pièce exceptionnelle pour votre grand jour.",
        specs: [{ label: "Type", value: "Abeya" }, { label: "Qualité", value: "Premium" }, { label: "Finition", value: "Luxe" }],
        rating: 4.9,
        colors: [
            { name: "Blanc", hex: "#FFFFFF" },
            { name: "Blanc Cassé", hex: "#FFFEF0" }
        ],
        storageOptions: ["S", "M", "L", "XL"],
        availability: "en_location",
        isRental: true
    },
    {
        id: 504,
        name: "Robe de Mariage Soie Brodée Perles",
        price: 500.00,
        category: "Robes",
        subCategory: "Location",
        subSubCategory: "Luxe",
        brand: "Guiwa accessoires",
        image: "https://www.elissar.tn/wp-content/uploads/2023/02/caftan-17.jpg",
        description: "Robe de mariage en soie naturelle avec broderies de perles et motifs traditionnels. Cette création unique allie élégance et tradition pour un mariage inoubliable.",
        specs: [{ label: "Matière", value: "Soie Naturelle" }, { label: "Détails", value: "Perles" }, { label: "Style", value: "Moderne-Traditionnel" }],
        rating: 5.0,
        colors: [
            { name: "Blanc", hex: "#FFFFFF" },
            { name: "Ivoire", hex: "#FDF5E6" },
            { name: "Crème", hex: "#FFFDD0" }
        ],
        storageOptions: ["S", "M", "L", "XL", "Sur-Mesure"],
        availability: "disponible",
        isRental: true
    },
    {
        id: 505,
        name: "Robe de Mariage Traditionnelle Djerba",
        price: 380.00,
        category: "Robes",
        subCategory: "Location",
        subSubCategory: "Traditionnel",
        brand: "Guiwa accessoires",
        image: "https://www.elissar.tn/wp-content/uploads/2023/02/jebba.jpg",
        description: "Robe de mariage authentique djerbienne, fidèle aux traditions. Broderies manuelles et tissu de qualité pour un mariage dans la pure tradition tunisienne.",
        specs: [{ label: "Style", value: "Traditionnel" }, { label: "Origine", value: "Djerba" }, { label: "Artisanat", value: "Brodé Main" }],
        rating: 4.8,
        colors: [
            { name: "Blanc", hex: "#FFFFFF" },
            { name: "Ivoire", hex: "#FDF5E6" }
        ],
        storageOptions: ["M", "L", "XL"],
        availability: "reserve",
        isRental: true
    },
    {
        id: 506,
        name: "Robe de Mariage Kaftan Brodé",
        price: 420.00,
        category: "Robes",
        subCategory: "Location",
        subSubCategory: "Kaftan",
        brand: "Guiwa accessoires",
        image: "https://www.elissar.tn/wp-content/uploads/2023/02/caftan-17.jpg",
        description: "Superbe kaftan de mariage avec broderies élaborées. Cette robe allie le raffinement du kaftan traditionnel aux exigences d'un mariage moderne.",
        specs: [{ label: "Type", value: "Kaftan" }, { label: "Broderie", value: "Fil d'Argent" }, { label: "Coupe", value: "Ajustée" }],
        rating: 4.9,
        colors: [
            { name: "Blanc", hex: "#FFFFFF" },
            { name: "Ivoire", hex: "#FDF5E6" },
            { name: "Rose Poudré", hex: "#FFD1DC" }
        ],
        storageOptions: ["S", "M", "L", "XL", "Sur-Mesure"],
        availability: "disponible",
        isRental: true
    }
];
