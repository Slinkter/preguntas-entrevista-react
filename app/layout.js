import './globals.css'
import { Space_Grotesk as SpaceGrotesk } from 'next/font/google'
import { ThemeContextProvider } from '@/shared/model/ThemeContext'
import { ThemeProvider } from '@/shared/ui/ThemeProvider'
import { Header } from '@/widgets/header/ui/Header/Header'

const spaceGrotesk = SpaceGrotesk({ weight: ['400', '700'], subsets: ['latin'] })

export const metadata = {
  title: 'React.wiki - Guía de Entrevistas de React',
  description: 'Domina React desde los fundamentos hasta el nivel experto con nuestra guía técnica exhaustiva para entrevistas.',
  openGraph: {
    title: 'React.wiki - Guía de Entrevistas de React',
    description: 'Domina React desde los fundamentos hasta el nivel experto.',
    images: ['https://reactjs.wiki/og.png']
  }
}

export default async function RootLayout ({ children }) {
  return (
    <html suppressHydrationWarning lang='es'>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  var isDark = theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches);
                  document.documentElement.classList.toggle('dark', isDark);
                } catch (e) {}
              })();
            `
          }}
        />
      </head>

      <body className={`${spaceGrotesk.className} antialiased min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300`}>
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
