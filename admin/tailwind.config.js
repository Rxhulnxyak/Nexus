/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#1A7A4A',
                    light: '#2ECC71',
                    pale: '#D4F0E3',
                },
                secondary: {
                    DEFAULT: '#0D5C87',
                    light: '#2196C9',
                    pale: '#D0E8F5',
                },
                accent: {
                    DEFAULT: '#FF6B35',
                    pale: '#FFE8DC',
                },
                bg: {
                    DEFAULT: '#F0F7F4',
                    dark: '#E6F2ED',
                },
                text: {
                    main: '#0F2E1E',
                    secondary: '#4A6B5A',
                    muted: '#8FAD9E',
                },
                purple: '#7C3AED',
            },
            fontFamily: {
                bricolage: ['"Bricolage Grotesque"', 'sans-serif'],
                dmsans: ['"DM Sans"', 'sans-serif'],
            },
            borderRadius: {
                'xl': '18px',
                '2xl': '26px',
            }
        },
    },
    plugins: [],
}
