tailwind.config = {
    theme: {
        extend: {
            colors: {
                brand: {
                    lightBg: '#E8EFEA',   // Soft greenish-white aesthetic background (Hero/Patient)
                    darkBg: '#08110B',    // Deep dark theme background for Ecosystem
                    surface: '#FDFBF7',   // Premium soft cream for light cards
                    darkSurface: '#121A15', // Premium dark surface for dark theme
                    darkText: '#1A2F24',  // Deep forest green for text on light bg
                    primary: '#2C5545',   // Elegant sage/teal
                    accent: '#C5A880',    // Soft gold for highlights
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                serif: ['Playfair Display', 'serif'],
                cursive: ['Great Vibes', 'cursive'],
                outfit: ['Outfit', 'sans-serif'],
            }
        }
    }
}
