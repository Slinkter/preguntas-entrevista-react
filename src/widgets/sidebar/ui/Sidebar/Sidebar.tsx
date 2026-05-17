'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ThemeToggle } from '@/features/theme/ui/ThemeToggle/ThemeToggle'

const CATEGORIES = [
  {
    name: 'Principiante',
    level: 0,
    color: 'text-emerald-500',
    bg: 'hover:bg-emerald-50 dark:hover:bg-emerald-900/20',
    dot: 'bg-emerald-500',
    badge: 'level-badge level-principiante',
    emoji: '🌱'
  },
  {
    name: 'Intermedio',
    level: 1,
    color: 'text-blue-500',
    bg: 'hover:bg-blue-50 dark:hover:bg-blue-900/20',
    dot: 'bg-blue-500',
    badge: 'level-badge level-intermedio',
    emoji: '🔥'
  },
  {
    name: 'Experto',
    level: 2,
    color: 'text-purple-500',
    bg: 'hover:bg-purple-50 dark:hover:bg-purple-900/20',
    dot: 'bg-purple-500',
    badge: 'level-badge level-experto',
    emoji: '🏆'
  },
  {
    name: 'Errores Típicos',
    level: -1,
    color: 'text-amber-500',
    bg: 'hover:bg-amber-50 dark:hover:bg-amber-900/20',
    dot: 'bg-amber-500',
    badge: 'level-badge level-errores',
    emoji: '⚠️'
  }
]

export const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const toggleSidebar = () => setIsOpen(!isOpen)

  const sidebarVariants = {
    open: { x: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } },
    closed: { x: '-100%', transition: { type: 'spring', stiffness: 300, damping: 30 } }
  }

  const SidebarContent = () => (
    <div className='flex flex-col h-full'>
      {/* Brand */}
      <div className='mb-8 flex items-center justify-between'>
        <Link
          href='/'
          className='text-xl font-black text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors'
          onClick={() => setIsOpen(false)}
        >
          ⚛️ React Wiki
        </Link>
        <ThemeToggle />
      </div>

      {/* Navigation */}
      <nav className='flex-1 space-y-1' role='navigation' aria-label='Niveles de dificultad'>
        <div className='text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3 px-3'>
          Niveles
        </div>
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.name}
            href={`/#${cat.name.toLowerCase().replace(' ', '-')}`}
            onClick={() => setIsOpen(false)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${cat.bg} group ${
              pathname === '/' ? 'opacity-100' : 'opacity-75 hover:opacity-100'
            }`}
          >
            <span className='text-lg'>{cat.emoji}</span>
            <span className={`font-semibold text-sm text-slate-700 dark:text-slate-300 group-hover:${cat.color} transition-colors`}>
              {cat.name}
            </span>
            <div className={`w-1.5 h-1.5 rounded-full ${cat.dot} ml-auto opacity-0 group-hover:opacity-100 transition-opacity`} />
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className='mt-auto pt-6 border-t border-slate-200 dark:border-slate-700'>
        <div className='text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider'>
          Método Cornell • Autoevaluación
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile Hamburger */}
      <div className='lg:hidden fixed top-4 left-4 z-50'>
        <button
          onClick={toggleSidebar}
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          className='p-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 shadow-sm hover:shadow-md transition-all'
        >
          {isOpen
            ? (
              <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
              </svg>
              )
            : (
              <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16m-7 6h7' />
              </svg>
              )}
        </button>
      </div>

      {/* Overlay for Mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleSidebar}
            className='fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden'
          />
        )}
      </AnimatePresence>

      {/* Sidebar — Mobile (animated) */}
      <motion.aside
        variants={sidebarVariants}
        initial='closed'
        animate={isOpen ? 'open' : 'closed'}
        className='fixed top-0 left-0 h-full w-72 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 z-50 p-6 lg:hidden shadow-2xl'
      >
        <SidebarContent />
      </motion.aside>

      {/* Sidebar — Desktop (static) */}
      <aside className='hidden lg:flex lg:flex-col w-64 shrink-0 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 p-6 h-screen sticky top-0 overflow-y-auto'>
        <SidebarContent />
      </aside>
    </>
  )
}
