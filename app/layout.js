import './globals.css'
import { Space_Grotesk as SpaceGrotesk } from 'next/font/google'
import { ThemeContextProvider } from '@/shared/model/ThemeContext'
import { ThemeProvider } from '@/shared/ui/ThemeProvider'
import { Header } from '@/widgets/header/ui/Header/Header'

const spaceGrotesk = SpaceGrotesk({ weight: ['400', '700'], subsets: ['latin'] })

export default async function RootLayout ({ children }) {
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
            `
          }}
        />
      </head>

      <body className={`${spaceGrotesk.className} overscroll-none min-h-screen bg-light-bg dark:bg-dark-bg text-zinc-900 dark:text-zinc-100 transition-colors duration-300`}>
        <ThemeContextProvider>
          <ThemeProvider>
            <main className='min-h-screen max-w-6xl mx-auto px-6'>
              <Header />
              {children}
            </main>
          </ThemeProvider>
        </ThemeContextProvider>
      </body>

    </html>
  )
}
