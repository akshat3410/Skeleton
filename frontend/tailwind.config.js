/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                coffee: {
                    50: '#FFF7ED',   // Lightest peach
                    100: '#FFEDD5',  // Light peach
                    200: '#FED7AA',  // Peach
                    300: '#FDBA74',  // Light orange
                    400: '#FB923C',  // Medium orange
                    500: '#F97316',  // Orange - Primary
                    600: '#EA580C',  // Vibrant orange
                    700: '#C2410C',  // Burnt orange
                    800: '#9A3412',  // Deep orange
                    900: '#7C2D12',  // Darkest orange
                    950: '#431407',  // Almost black brown
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                serif: ['Playfair Display', 'serif'],
            },
            borderRadius: {
                '4xl': '2rem',
            }
        },
    },
    plugins: [],
}
