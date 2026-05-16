'use client'

import { useCallback, useState, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import debounce from 'just-debounce-it'
import Link from 'next/link'
import { Combobox } from '@headlessui/react'

import { ReactLogo } from '@/shared/ui/ReactLogo/ReactLogo'
import { SearchIcon } from '@/shared/ui/SearchIcon/SearchIcon'
import { Title } from '@/shared/ui/Title/Title'
import { Stars } from '@/shared/ui/Stars/Stars'
import { ThemeToggle } from '@/features/theme/ui/ThemeToggle/ThemeToggle'

import { useEventListener } from '@/shared/lib/useEventListener'
import counter from '@/../public/content/counter.json'

export function Header ({ stars }) {
  const pathname = usePathname()
  const [read, setRead] = useState(0)
  const [results, setResults] = useState([])
  const router = useRouter()

  const isHome = pathname === '/'

  const debouncedHandleChange = useCallback(
    debounce((event) => {
      fetch(`/api/search?q=${event.target.value}`)
        .then(res => res.json())
        .then(resultsFromApi => {
          setResults(resultsFromApi)
        })
    }, 200),
    []
  )

  const handlerStorageListener = useCallback((event) => {
    if (event.key === 'read') {
      setRead(JSON.parse(event.newValue).length)
    }
  }, [])

  useEventListener({
    eventName: 'storage',
    handler: handlerStorageListener
  })

  useEffect(() => {
    setResults([])
  }, [pathname])

  useEffect(() => {
    const readStorage = JSON.parse(localStorage.getItem('read')) || []
    setRead(readStorage.length)
  }, [])

  const handleSelect = (result) => {
    if (result) router.push(`/${result.id}/#content`)
  }

  return (
    <header className='pt-16 pb-8'>

      {/* Top bar - solo en home */}
      {isHome && (
        <div className='flex items-center justify-between mb-8'>
          <div className='flex items-center gap-3'>
            <ThemeToggle />
            <Stars stars={stars} />
          </div>
          <button className='flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-dark-card text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors'>
            <svg className='w-4 h-4' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z' />
            </svg>
            <span>{read}/{counter.total} leídas</span>
          </button>
        </div>
      )}

      {/* Title section */}
      <div className={`mb-8 ${isHome ? 'flex items-center justify-between' : 'flex flex-col md:flex-row md:items-center md:justify-between gap-4'}`}>

        {!isHome && (
          <Link 
            href='/' 
            className='inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-accent-primary transition-colors'
          >
            <svg className='w-4 h-4' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M10 19l-7-7m0 0l7-7m-7 7h18' />
            </svg>
            Volver al inicio
          </Link>
        )}

        <div className='flex items-center gap-4'>
          <Title isHome={isHome} />
          {!isHome && <ReactLogo animated={false} size='small' />}
        </div>

        {isHome && (
          <div className='hidden lg:block'>
            <ReactLogo />
          </div>
        )}
      </div>

      {/* Search */}
      <Combobox as='form' className='relative' onChange={handleSelect} onSubmit={e => e.preventDefault()} nullable>
        <label className='relative w-full'>
          <div className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500'>
            <SearchIcon className='w-5 h-5' />
          </div>
          <Combobox.Input
            autoFocus={isHome}
            className={`w-full py-4 pl-12 pr-4 text-lg bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl outline-none transition-all duration-200 placeholder:text-slate-400 dark:placeholder:text-slate-500
              hover:border-slate-300 dark:hover:border-slate-600
              focus:border-accent-primary dark:focus:border-accent-primary
              focus:shadow-glow ${results.length > 0 ? 'rounded-b-none border-b-0' : ''}`}
            onChange={debouncedHandleChange}
            placeholder='Busca tu pregunta sobre React...'
            type='search'
            displayValue={(element) => element?.text}
          />
        </label>

        {results.length > 0 && (
          <Combobox.Options className='absolute z-20 w-full bg-white dark:bg-dark-card border border-t-0 border-slate-200 dark:border-dark-border rounded-b-2xl shadow-lg overflow-hidden'>
            {results.map(result => {
              const { item, matches } = result
              const { id, text } = item
              const [{ indices }] = matches

              const [bestMatch] = indices.sort((a, b) => (b[1] - b[0]) - (a[1] - a[0]))
              const html = text.slice(0, bestMatch[0]) + 
                '<span class="bg-yellow-200 dark:bg-yellow-500/30 text-yellow-900 dark:text-yellow-200">' + 
                text.slice(bestMatch[0], bestMatch[1] + 1) + '</span>' + 
                text.slice(bestMatch[1] + 1)

              return (
                <Combobox.Option 
                  key={id} 
                  value={{ id, text }}
                  className={({ active }) => `block p-4 cursor-pointer transition-colors ${active ? 'bg-slate-50 dark:bg-slate-800/50' : ''}`}
                >
                  <span dangerouslySetInnerHTML={{ __html: html }} />
                </Combobox.Option>
              )
            })}
          </Combobox.Options>
        )}
      </Combobox>
    </header>
  )
}
