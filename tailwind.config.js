/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'primary-green': '#448c74',
                'dark-bg': '#121519',
                'light-text': '#f8f9fa',
                'card-bg': '#1a1f24',
                'accent-glow': 'rgba(68, 140, 116, 0.3)',
                'success-light': '#56a98c',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            animation: {
                'fadeUp': 'fadeUp 1s ease forwards',
                'float': 'float 6s ease-in-out infinite',
                'pulse-custom': 'pulseCustom 4s infinite',
                'spin': 'spin 1s linear infinite',
                'reactorPulse': 'reactorPulse 3s ease-in-out infinite',
                'energyFlow': 'energyFlow 4s linear infinite',
                'orbFloat': 'orbFloat 6s ease-in-out infinite',
                'particleFloat': 'particleFloat 20s ease-in-out infinite',
                'rotate': 'rotate 20s linear infinite',
            },
            keyframes: {
                fadeUp: {
                    'from': {
                        opacity: '0',
                        transform: 'translateY(30px)',
                    },
                    'to': {
                        opacity: '1',
                        transform: 'translateY(0)',
                    },
                },
                float: {
                    '0%': {
                        transform: 'translateY(0) rotate(0deg)',
                    },
                    '50%': {
                        transform: 'translateY(-20px) rotate(5deg)',
                    },
                    '100%': {
                        transform: 'translateY(0) rotate(0deg)',
                    },
                },
                pulseCustom: {
                    '0%': {
                        transform: 'scale(1)',
                        opacity: '0.7',
                    },
                    '50%': {
                        transform: 'scale(1.05)',
                        opacity: '0.4',
                    },
                    '100%': {
                        transform: 'scale(1)',
                        opacity: '0.7',
                    },
                },
                reactorPulse: {
                    '0%': {
                        boxShadow: '0 0 40px rgba(68, 140, 116, 0.6), inset 0 0 20px rgba(255, 255, 255, 0.2)',
                        transform: 'scale(1)',
                    },
                    '50%': {
                        boxShadow: '0 0 60px rgba(68, 140, 116, 0.8), inset 0 0 30px rgba(255, 255, 255, 0.3)',
                        transform: 'scale(1.05)',
                    },
                    '100%': {
                        boxShadow: '0 0 40px rgba(68, 140, 116, 0.6), inset 0 0 20px rgba(255, 255, 255, 0.2)',
                        transform: 'scale(1)',
                    },
                },
                energyFlow: {
                    '0%': {
                        transform: 'rotate(0deg)',
                        opacity: '0',
                        width: '100%',
                        height: '100%',
                    },
                    '50%': {
                        opacity: '0.7',
                    },
                    '100%': {
                        transform: 'rotate(360deg)',
                        opacity: '0',
                        width: '130%',
                        height: '130%',
                    },
                },
                orbFloat: {
                    '0%': {
                        transform: 'translateY(0) rotate(0deg)',
                    },
                    '33%': {
                        transform: 'translateY(-8px) rotate(2deg)',
                    },
                    '66%': {
                        transform: 'translateY(4px) rotate(-1deg)',
                    },
                    '100%': {
                        transform: 'translateY(0) rotate(0deg)',
                    },
                },
                particleFloat: {
                    '0%': {
                        transform: 'translateY(0) translateX(0)',
                        opacity: '0',
                    },
                    '10%': {
                        opacity: '1',
                    },
                    '90%': {
                        opacity: '1',
                    },
                    '100%': {
                        transform: 'translateY(-100px) translateX(20px)',
                        opacity: '0',
                    },
                },
                rotate: {
                    'from': {
                        transform: 'rotate(0deg)',
                    },
                    'to': {
                        transform: 'rotate(360deg)',
                    },
                },
            },
        },
    },
    plugins: [],
}
