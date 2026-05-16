/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './app/*.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#000000',
        secondry: '#121212',
        dark: {
          bg: '#0a0a0f',
          card: '#12121a',
          border: '#1e1e2e'
        },
        light: {
          bg: '#fafafa',
          card: '#ffffff',
          border: '#e5e7eb'
        },
        neon: {
          green: '#00ff9d',
          pink: '#ff00ff',
          blue: '#00d4ff',
          yellow: '#fbff00',
          purple: '#a855f7'
        },
        accent: {
          primary: '#6366f1',
          secondary: '#8b5cf6'
        },
        // Kids colorful palette - bright and playful
        kids: {
          coral: '#FF6B6B',
          sunshine: '#FFE66D',
          mint: '#4ECDC4',
          sky: '#45B7D1',
          lavender: '#A29BFE',
          peach: '#FFEAA7',
          grape: '#DDA0DD',
          ocean: '#74B9FF',
          rocket: '#FD79A8',
          star: '#FDCB6E',
          planet: '#00CEC9',
          alien: '#55EFC4'
        }
      },
      backgroundImage: {
        'blue-gradient-radial': 'radial-gradient(circle,#0141ff 0,rgba(161,252,70,0) 71%)',
        'neon-gradient': 'linear-gradient(to right, #00ff9d, #00d4ff, #ff00ff)',
        'subtle-gradient': 'linear-gradient(135deg, rgba(99,102,241,0.05) 0%, rgba(139,92,246,0.05) 100%)',
        'card-shine': 'linear-gradient(135deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)',
        // Fun patterns for kids
        'dots-pattern': 'radial-gradient(circle, rgba(99,102,241,0.15) 2px, transparent 2px)',
        'zigzag-pattern': 'linear-gradient(135deg, #FF6B6B 25%, transparent 25%) -20px 0, linear-gradient(225deg, #FF6B6B 25%, transparent 25%) -20px 0, linear-gradient(315deg, #FF6B6B 25%, transparent 25%), linear-gradient(45deg, #FF6B6B 25%, transparent 25%)',
        'space-pattern': 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
        'gradient-kids': 'linear-gradient(135deg, #FF6B6B 0%, #FFE66D 25%, #4ECDC4 50%, #45B7D1 75%, #A29BFE 100%)'
      },
      fontFamily: {
        grotesk: ['var(--font-space-grotesk)', 'Space Grotesk', 'sans-serif']
      },
      boxShadow: {
        box: '0 0 0 1px rgb(0 0 0 / 7%), 0 2px 4px rgb(0 0 0 / 5%), 0 12px 24px rgb(0 0 0 / 5%)',
        darkbox: '0 0 0 1px rgb(255 255 255 / 7%), 0 2px 4px rgb(255 255 255 / 5%), 0 12px 24px rgb(255 255 255 / 5%)',
        neon: '0 0 10px rgba(0, 255, 157, 0.5), 0 0 20px rgba(0, 255, 157, 0.3)',
        'neon-pink': '0 0 10px rgba(255, 0, 255, 0.5), 0 0 20px rgba(255, 0, 255, 0.3)',
        'soft-lg': '0 10px 40px -10px rgba(0,0,0,0.08)',
        'glow': '0 0 40px -10px rgba(99,102,241,0.3)',
        // Kids fun shadows
        'bounce': '0 10px 0 rgba(0,0,0,0.1), 0 20px 20px rgba(0,0,0,0.1)',
        'float': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        'pop': '0 4px 0 rgba(0,0,0,0.1), 0 8px 8px rgba(0,0,0,0.1)',
        'glow-coral': '0 0 30px rgba(255, 107, 107, 0.4)',
        'glow-sunshine': '0 0 30px rgba(255, 230, 109, 0.4)',
        'glow-mint': '0 0 30px rgba(78, 205, 196, 0.4)',
        'glow-sky': '0 0 30px rgba(69, 183, 209, 0.4)'
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'pulse-subtle': 'pulseSubtle 2s infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'bounce-slow': 'bounceSlow 3s infinite',
        'float': 'float 6s ease-in-out infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
        'pulse-grow': 'pulseGrow 2s ease-in-out infinite',
        'pop': 'pop 0.3s ease-out',
        'float-up': 'floatUp 2s ease-in-out infinite',
        'wave': 'wave 1.5s ease-in-out infinite'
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
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        },
        bounceSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-15px) rotate(5deg)' }
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' }
        },
        pulseGrow: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' }
        },
        pop: {
          '0%': { transform: 'scale(0.8)' },
          '50%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)' }
        },
        floatUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateY(-20px)', opacity: '0' }
        },
        wave: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(10deg)' },
          '75%': { transform: 'rotate(-10deg)' }
        }
      }
    }
  },
  plugins: []
}
