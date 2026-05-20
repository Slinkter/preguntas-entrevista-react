'use client'

import { useState, useEffect, useCallback } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

import { ThemeToggle } from '@/features/theme/ui/ThemeToggle'
import { useEventListener } from '@/shared/lib/useEventListener'
import { counter } from '@/entities/post/model/stats'

export function Header () {
  const pathname = usePathname()
  const [read, setRead] = useState(0)

  const handlerStorageListener = useCallback((event) => {
    if (event.key === 'read:v1') {
      try {
        setRead(JSON.parse(event.newValue).length)
      } catch (e) {}
    }
  }, [])

  useEventListener({
    eventName: 'storage',
    handler: handlerStorageListener
  })

  useEffect(() => {
    const stored = localStorage.getItem('read:v1')
    if (stored) {
      try {
        setRead(JSON.parse(stored).length)
      } catch (e) {}
    }
  }, [pathname])

  return (
    <header className='py-6 md:py-8 border-b border-zinc-200/50 dark:border-zinc-800/40 mb-8 md:mb-12'>
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-6'>
          <Link href='/' className='text-2xl font-black tracking-tighter bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent hover:scale-105 transition-transform duration-200 active:scale-95 inline-block'>
            REACT.WIKI
          </Link>
          <div className='h-4 w-px bg-zinc-200 dark:bg-zinc-800' />
          <ThemeToggle />
        </div>

        <div className='flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-50/80 to-purple-50/80 dark:from-indigo-950/20 dark:to-purple-950/20 border border-indigo-100/50 dark:border-indigo-900/30 text-xs font-black text-indigo-600 dark:text-indigo-400 shadow-sm'>
          <span className='relative flex h-2 w-2 mr-0.5'>
            <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75'></span>
            <span className='relative inline-flex rounded-full h-2 w-2 bg-indigo-500'></span>
          </span>
          <span>{read}</span>
          <span className='opacity-50'>/</span>
          <span>{counter.total} COMPLETADO</span>
        </div>
      </div>
    </header>
  )
}
