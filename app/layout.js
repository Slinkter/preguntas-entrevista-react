import './globals.css'
import { Space_Grotesk as SpaceGrotesk } from 'next/font/google'
import { ThemeContextProvider } from '@/shared/model/ThemeContext'
import { ThemeProvider } from '@/shared/ui/ThemeProvider'
import { ThemeToggle } from '@/features/theme/ui/ThemeToggle/ThemeToggle'

const spaceGrotesk = SpaceGrotesk({ weight: ['400', '700'], subsets: ['latin'] })

const fetchGitHubStars = () => {
  return fetch('https://api.github.com/repos/midudev/preguntas-entrevista-react')
    .then(res => res.json())
    .then(response => response.stargazers_count)
}

export default async function RootLayout ({ children }) {
  const stars = await fetchGitHubStars()

  return (
    <html suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>

      <body className={`${spaceGrotesk.className} overscroll-none min-h-screen transition-colors duration-300`}>
        <ThemeContextProvider>
          <ThemeProvider>
            {/* Theme Toggle - Fixed position */}
            <div className='fixed top-4 right-4 z-50'>
              <ThemeToggle />
            </div>
            <main className='min-h-screen'>
              {children}
            </main>
          </ThemeProvider>
        </ThemeContextProvider>
      </body>

    </html>
  )
}
