/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'heritage-gold': '#C5A059',       // Elegant luxury gold
                'heritage-gold-light': '#E1C688', // Light gold
                'heritage-emerald': '#1A362D',    // Deep traditional green
                'heritage-cream': '#FAF6F0',      // Subtle warm cream for luxury feel
                'heritage-dark': '#1A1814',       // Deep warm charcoal
                'heritage-slate': '#2A2825',      // Warm dark gray
            },
            fontFamily: {
                serif: ['Playfair Display', 'serif'],
                sans: ['Outfit', 'sans-serif'],
                script: ['Cinzel', 'serif'],
            }
        },
    },
    plugins: [],
}
