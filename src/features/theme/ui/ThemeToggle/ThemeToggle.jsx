'use client'

import { useContext } from 'react'
import { ThemeContext } from '@/shared/model/ThemeContext'
import { Sun, Moon } from 'lucide-react'

export const ThemeToggle = () => {
  const { toggle, theme } = useContext(ThemeContext)
  const isDark = theme === 'dark'

  return (
    <button
      aria-label={`Cambiar a modo ${isDark ? 'claro' : 'oscuro'}`}
      className='group relative inline-flex size-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-500 transition-all hover:bg-zinc-50 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-indigo-400'
      onClick={toggle}
      type='button'
    >
      <div className='relative size-5'>
        <Sun className='absolute inset-0 size-5 rotate-0 scale-100 transition-transform duration-500 dark:-rotate-90 dark:scale-0' />
        <Moon className='absolute inset-0 size-5 rotate-90 scale-0 transition-transform duration-500 dark:rotate-0 dark:scale-100' />
      </div>
    </button>
  )
}

export default ThemeToggle
