/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                midnight: "#0b1220",
                "midnight-900": "#060912",
                "midnight-800": "#0f172a",
                "midnight-700": "#162038",
                "neon-pink": "#ff5cd6",
                "neon-blue": "#5bc9f6",
                "neon-purple": "#8f5aff",
                sakura: "#ff91a6",
            },
            fontFamily: {
                display: ["Poppins", "sans-serif"],
            },
            backgroundImage: {
                "anime-grid":
                    "radial-gradient(circle at 20% 20%, rgba(139, 92, 246, 0.18) 0, rgba(15, 23, 42, 0) 55%), radial-gradient(circle at 80% 0%, rgba(14, 165, 233, 0.15) 0, rgba(15, 23, 42, 0) 45%), radial-gradient(circle at 50% 80%, rgba(244, 114, 182, 0.18) 0, rgba(15, 23, 42, 0) 50%)",
                "anime-stripes":
                    "linear-gradient(135deg, rgba(139, 92, 246, 0.12) 0%, rgba(59, 130, 246, 0.05) 40%, rgba(244, 114, 182, 0.08) 70%, rgba(56, 189, 248, 0.05) 100%)",
            },
            boxShadow: {
                "glow-sm":
                    "0 0 0 1px rgba(139, 92, 246, 0.45), 0 12px 30px -12px rgba(56, 189, 248, 0.45)",
                "glow-md":
                    "0 0 0 1px rgba(139, 92, 246, 0.35), 0 20px 45px -18px rgba(14, 165, 233, 0.65)",
                "glow-lg":
                    "0 0 0 2px rgba(139, 92, 246, 0.25), 0 30px 60px -18px rgba(244, 114, 182, 0.5)",
            },
            animation: {
                float: "float 8s ease-in-out infinite",
                "pulse-soft": "pulseSoft 3s ease-in-out infinite",
                shimmer: "shimmer 1.5s linear infinite",
            },
            keyframes: {
                float: {
                    "0%, 100%": { transform: "translateY(0px)" },
                    "50%": { transform: "translateY(-8px)" },
                },
                pulseSoft: {
                    "0%, 100%": { opacity: 0.6 },
                    "50%": { opacity: 1 },
                },
                shimmer: {
                    "0%": { backgroundPosition: "-100% 0" },
                    "100%": { backgroundPosition: "200% 0" },
                },
            },
        },
    },
    plugins: [
        function ({ addUtilities }) {
            addUtilities({
                ".glow-border": {
                    boxShadow:
                        "0 0 0 1px rgba(139, 92, 246, 0.25), 0 0 30px rgba(76, 29, 149, 0.45)",
                },
                ".glass-panel": {
                    backgroundColor: "rgba(15, 23, 42, 0.65)",
                    backdropFilter: "blur(16px)",
                    border: "1px solid rgba(148, 163, 184, 0.15)",
                },
                ".anime-divider": {
                    backgroundImage:
                        "linear-gradient(90deg, rgba(91, 201, 246, 0), rgba(91, 201, 246, 0.75), rgba(143, 90, 255, 0))",
                },
            });
        },
    ],
};