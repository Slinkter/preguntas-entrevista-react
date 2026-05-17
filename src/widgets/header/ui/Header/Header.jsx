'use client'

import { useMemo, useState, useEffect, useCallback } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import debounce from 'just-debounce-it'
import Link from 'next/link'
import { Combobox } from '@headlessui/react'

import { SearchIcon } from '@/shared/ui/SearchIcon/SearchIcon'
import { ThemeToggle } from '@/features/theme/ui/ThemeToggle/ThemeToggle'

import { useEventListener } from '@/shared/lib/useEventListener'
import counter from '@/../public/content/counter.json'

export function Header () {
  const pathname = usePathname()
  const [read, setRead] = useState(0)
  const [results, setResults] = useState([])
  const { push } = useRouter()

  const debouncedHandleChange = useMemo(
    () => debounce((event) => {
      fetch(`/api/search?q=${event.target.value}`)
        .then(res => res.json())
        .then(resultsFromApi => {
          setResults(resultsFromApi)
        })
    }, 200),
    []
  )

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
    setResults([])
  }, [pathname])

  useEffect(() => {
    const stored = localStorage.getItem('read:v1')
    if (stored) {
      try {
        setRead(JSON.parse(stored).length)
      } catch (e) {}
    }
  }, [])

  const handleSelect = (result) => {
    if (result) push(`/${result.id}/#content`)
  }

  return (
    <header className='py-8 md:py-12'>
      <div className='flex items-center justify-between mb-8'>
        <div className='flex items-center gap-6'>
          <Link href='/' className='text-xl font-bold tracking-tighter text-zinc-900 dark:text-white'>
            REACT.WIKI
          </Link>
          <div className='h-4 w-px bg-zinc-200 dark:bg-zinc-800' />
          <ThemeToggle />
        </div>

        <div className='hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-bold text-zinc-500'>
          <span className='text-indigo-600 dark:text-indigo-400'>{read}</span>
          <span className='opacity-50'>/</span>
          <span>{counter.total} PROGRESADO</span>
        </div>
      </div>

      <Combobox as='form' className='relative' onChange={handleSelect} onSubmit={e => e.preventDefault()} nullable>
        <div className='relative group'>
          <div className='absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-indigo-500 transition-colors'>
            <SearchIcon size={20} />
          </div>
          <Combobox.Input
            className={`w-full py-4 pl-12 pr-4 text-base bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl outline-none transition-all duration-200 placeholder:text-zinc-500
              focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500
              ${results.length > 0 ? 'rounded-b-none' : ''}`}
            onChange={debouncedHandleChange}
            placeholder='Buscar temas, conceptos o preguntas...'
            type='search'
            displayValue={(element) => element?.text}
          />
        </div>

        {results.length > 0 && (
          <Combobox.Options className='absolute z-50 w-full mt-0 bg-white dark:bg-zinc-900 border border-t-0 border-zinc-200 dark:border-zinc-800 rounded-b-xl shadow-2xl overflow-hidden max-h-96 overflow-y-auto'>
            {results.map(result => {
              const { item, matches } = result
              const { id, text } = item

              // More efficient best match calculation O(n)
              let bestIndices = null
              if (matches?.[0]?.indices) {
                let maxLen = -1
                for (const [start, end] of matches[0].indices) {
                  const len = end - start
                  if (len > maxLen) {
                    maxLen = len
                    bestIndices = [start, end]
                  }
                }
              }

              let html = text
              if (bestIndices) {
                html = text.slice(0, bestIndices[0]) +
                  '<span class="bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-bold">' +
                  text.slice(bestIndices[0], bestIndices[1] + 1) + '</span>' +
                  text.slice(bestIndices[1] + 1)
              }

              return (
                <Combobox.Option
                  key={id}
                  value={{ id, text }}
                  className={({ active }) => `block p-4 cursor-pointer transition-colors border-b border-zinc-50 dark:border-zinc-800/50 last:border-0 ${active ? 'bg-zinc-50 dark:bg-zinc-800' : ''}`}
                >
                  <div className='flex items-center gap-3'>
                    <div className='size-1.5 rounded-full bg-indigo-500 shrink-0' />
                    <span className='text-sm font-medium text-zinc-700 dark:text-zinc-300' dangerouslySetInnerHTML={{ __html: html }} />
                  </div>
                </Combobox.Option>
              )
            })}
          </Combobox.Options>
        )}
      </Combobox>
    </header>
  )
}
