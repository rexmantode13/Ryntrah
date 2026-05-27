/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          black: "#0a0a0a",
          dark: "#141414",
          graphite: "#1c1c1c",
          gray: "#2d2d2d",
          lightGray: "#707070",
          warmGray: "#a3a3a3",
          cream: "#f5f5f7",
          offwhite: "#fafafa"
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "Helvetica Neue", "sans-serif"],
        editorial: ["var(--font-editorial)", "Outfit", "sans-serif"]
      },
      letterSpacing: {
        editorial: "0.15em",
        extreme: "0.25em"
      },
      animation: {
        'fade-in': 'fadeIn 1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-up': 'slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'marquee': 'marquee 25s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' }
        }
      }
    },
  },
  plugins: [],
}
