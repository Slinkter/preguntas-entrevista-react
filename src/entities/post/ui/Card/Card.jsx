'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Pill } from '@/shared/ui/Pill/Pill'

export function Card ({ title, excerpt, slug, level }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className='h-full'
    >
      <Link
        className='relative block h-full p-6 rounded-2xl card-interactive glass'
        href={slug}
      >
        <article className='flex flex-col h-full justify-between gap-y-4 relative z-10'>
          <div className='space-y-4'>
            <Pill level={level} />
            <h2 className='text-xl font-bold md:text-2xl text-slate-800 dark:text-white line-clamp-2'>
              {title}
            </h2>
            <p className='text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed'>
              {excerpt}
            </p>
          </div>
          <div className='flex items-center justify-between mt-4 pt-4 border-t border-slate-200/50 dark:border-slate-700/50'>
            <span className='text-sm font-semibold text-accent-primary'>
              Leer más
            </span>
            <svg
              className='w-5 h-5 text-accent-primary transition-transform duration-200 group-hover:translate-x-1'
              fill='none' viewBox='0 0 24 24' stroke='currentColor'
            >
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 5l7 7-7 7' />
            </svg>
          </div>
        </article>
      </Link>
    </motion.div>
  )
}
