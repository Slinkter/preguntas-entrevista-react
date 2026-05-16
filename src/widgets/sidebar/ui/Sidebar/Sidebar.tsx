'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ThemeToggle } from '@/features/theme/ui/ThemeToggle/ThemeToggle'

const CATEGORIES = [
  { name: 'Principiante', level: 0, color: 'text-neon-green' },
  { name: 'Intermedio', level: 1, color: 'text-neon-blue' },
  { name: 'Avanzado', level: 2, color: 'text-neon-pink' },
  { name: 'Errores Típicos', level: -1, color: 'text-neon-yellow' }
]

export const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const toggleSidebar = () => setIsOpen(!isOpen)

  const sidebarVariants = {
    open: { x: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } },
    closed: { x: '-100%', transition: { type: 'spring', stiffness: 300, damping: 30 } }
  }

  return (
    <>
      {/* Mobile Hamburger */}
      <div className='lg:hidden fixed top-4 left-4 z-50'>
        <button
          onClick={toggleSidebar}
          className='p-2 glass rounded-xl border border-white/20 text-white'
        >
          {isOpen
            ? (
              <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
              </svg>
              )
            : (
              <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16m-7 6h7' />
              </svg>
              )}
        </button>
      </div>

      {/* Sidebar Overlay for Mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleSidebar}
            className='fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden'
          />
        )}
      </AnimatePresence>

      {/* Sidebar Content */}
      <motion.aside
        variants={sidebarVariants}
        initial='closed'
        animate={isOpen ? 'open' : 'closed'}
        className={`fixed top-0 left-0 h-full w-72 glass-dark z-50 p-6 lg:translate-x-0 lg:static lg:block ${
          isOpen ? 'block' : 'hidden lg:block'
        }`}
      >
        <div className='flex flex-col h-full'>
          <div className='mb-10 flex items-center justify-between'>
            <Link href='/' className='text-2xl font-bold neon-text'>
              React Wiki
            </Link>
            <ThemeToggle />
          </div>

          <nav className='flex-1 space-y-4'>
            <div className='text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4'>
              Niveles
            </div>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.name}
                href={`/#${cat.name.toLowerCase().replace(' ', '-')}`}
                className={`flex items-center space-x-3 p-3 rounded-xl transition-all hover:glass group ${
                  pathname === '/' ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                }`}
              >
                <div className={`w-2 h-2 rounded-full bg-current ${cat.color} group-hover:shadow-[0_0_10px_currentColor]`} />
                <span className='font-medium'>{cat.name}</span>
              </Link>
            ))}
          </nav>

          <div className='mt-auto pt-6 border-t border-white/10'>
            {/* Additional info or links can go here */}
            <div className='text-[10px] text-gray-500 uppercase font-bold'>
              Basado en el Método Cornell
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  )
}
