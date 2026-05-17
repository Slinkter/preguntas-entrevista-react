'use client'

import React, { useEffect, useState, useCallback, useRef } from 'react'
import Link from 'next/link'
import { m, LazyMotion, domAnimation } from 'framer-motion'
import { PostData } from '@/entities/post/model/types'
import { Quiz } from '@/features/quiz/ui/Quiz'
import { ChevronLeft, ChevronRight, Hash, Bookmark } from 'lucide-react'

interface CornellTemplateProps {
  post: PostData;
}

const LEVEL_LABELS: Record<number, string> = {
  0: 'Principiante',
  1: 'Intermedio',
  2: 'Experto',
  [-1]: 'Errores Típicos'
}

const LEVEL_CLASSES: Record<number, string> = {
  0: 'text-emerald-600 bg-emerald-50 border-emerald-100 dark:text-emerald-400 dark:bg-emerald-950/20 dark:border-emerald-900/30',
  1: 'text-blue-600 bg-blue-50 border-blue-100 dark:text-blue-400 dark:bg-blue-950/20 dark:border-blue-900/30',
  2: 'text-purple-600 bg-purple-50 border-purple-100 dark:text-purple-400 dark:bg-purple-950/20 dark:border-purple-900/30',
  [-1]: 'text-amber-600 bg-amber-50 border-amber-100 dark:text-amber-400 dark:bg-amber-950/20 dark:border-amber-900/30'
}

function useReadingProgress () {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0)
    }
    window.addEventListener('scroll', updateProgress, { passive: true })
    return () => window.removeEventListener('scroll', updateProgress)
  }, [])

  return progress
}

export const CornellTemplate = ({ post }: CornellTemplateProps) => {
  const { title, content, level, keyConcepts, summary, quiz, prev, next } = post
  const progress = useReadingProgress()
  const levelLabel = LEVEL_LABELS[level] ?? 'Principiante'
  const levelClass = LEVEL_CLASSES[level] ?? LEVEL_CLASSES[0]
  const containerRef = useRef<HTMLDivElement>(null)

  const markAsRead = useCallback(() => {
    if (typeof window === 'undefined' || !post.id) return
    try {
      const stored = localStorage.getItem('read:v1')
      const list: string[] = stored ? JSON.parse(stored) : []
      if (!list.includes(post.id)) {
        localStorage.setItem('read:v1', JSON.stringify([...list, post.id]))
      }
    } catch {}
  }, [post.id])

  useEffect(() => {
    if (progress >= 90) markAsRead()
  }, [progress, markAsRead])

  // Copy code functionality and wrap in section
  useEffect(() => {
    if (!containerRef.current) return
    const codeBlocks = containerRef.current.querySelectorAll('pre')

    codeBlocks.forEach((block) => {
      if (block.parentElement?.classList.contains('code-section-wrapper')) return

      const wrapper = document.createElement('section')
      wrapper.className = 'code-section-wrapper my-8 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden bg-zinc-50 dark:bg-zinc-900/50 shadow-sm'

      const header = document.createElement('div')
      header.className = 'flex items-center justify-between px-4 py-2 bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800'

      const headerTitle = document.createElement('div')
      headerTitle.className = 'flex items-center gap-2'
      headerTitle.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="text-indigo-500"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
        <span class="text-[10px] font-black uppercase tracking-widest text-zinc-500 dark:text-zinc-400">Fragmento de Código</span>
      `

      const copyButton = document.createElement('button')
      copyButton.className = 'flex items-center gap-1.5 px-2 py-1 rounded-md hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-500 dark:text-zinc-400 transition-colors'
      copyButton.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
        <span class="text-[10px] font-bold uppercase tracking-wider">Copiar</span>
      `

      header.appendChild(headerTitle)
      header.appendChild(copyButton)

      block.parentNode?.insertBefore(wrapper, block)
      wrapper.appendChild(header)
      wrapper.appendChild(block)

      // Batch style updates via cssText to reduce reflows
      block.style.cssText = 'margin: 0; border: none; border-radius: 0; box-shadow: none; position: relative;'

      const handleCopy = () => {
        const code = block.querySelector('code')?.innerText || ''
        navigator.clipboard.writeText(code).then(() => {
          const originalHTML = copyButton.innerHTML
          copyButton.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-emerald-500"><polyline points="20 6 9 17 4 12"></polyline></svg>
            <span class="text-[10px] font-bold uppercase tracking-wider text-emerald-500">Copiado</span>
          `
          const timeout = setTimeout(() => {
            copyButton.innerHTML = originalHTML
          }, 2000)
          return () => clearTimeout(timeout)
        })
      }

      copyButton.addEventListener('click', handleCopy)
    })
  }, [content])

  const prevLink = prev
    ? (
      <Link href={`/${prev.id}#content`} className='group p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:border-indigo-500 transition-all'>
        <span className='text-xs font-bold text-zinc-400 uppercase tracking-widest block mb-2'>Anterior</span>
        <span className='text-lg font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 flex items-center gap-2'>
          <ChevronLeft size={20} />
          {prev.text}
        </span>
      </Link>
      )
    : <div />

  return (
    <LazyMotion features={domAnimation}>
      <div className='max-w-4xl mx-auto px-4 py-12 md:py-20' ref={containerRef}>
        {/* Progress Bar */}
        <div className='fixed top-0 left-0 w-full h-1 z-50 bg-zinc-100 dark:bg-zinc-800'>
          <m.div
            className='h-full bg-indigo-600'
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>

        {/* Header Info */}
        <m.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className='flex flex-wrap items-center gap-4 mb-8'
        >
          <Link href='/' className='text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors'>
            <ChevronLeft size={20} className='inline mr-1' />
            Volver al inicio
          </Link>
          <span className={`px-3 py-1 rounded-full text-xs font-bold border ${levelClass}`}>
            {levelLabel}
          </span>
        </m.div>

        {/* Main Content Area */}
        <article className='space-y-12'>
          <header>
            <div className='flex items-center gap-2 text-indigo-600 dark:text-indigo-400 mb-4'>
              <Hash size={24} strokeWidth={3} />
              <span className='text-sm font-black uppercase tracking-widest'>Pregunta</span>
            </div>
            <h1 className='text-3xl md:text-5xl font-black text-zinc-900 dark:text-white leading-tight'>
              {title}
            </h1>
          </header>

          {/* Answer Section */}
          <section className='pt-8 border-t border-zinc-200 dark:border-zinc-800'>
            <div className='flex items-center gap-2 text-emerald-600 dark:text-emerald-400 mb-8'>
              <Bookmark size={24} strokeWidth={3} />
              <span className='text-sm font-black uppercase tracking-widest'>Respuesta</span>
            </div>

            <div
              className='prose prose-lg prose-zinc dark:prose-invert max-w-none
                prose-headings:font-bold prose-headings:text-zinc-900 dark:prose-headings:text-zinc-100
                prose-p:text-zinc-700 dark:prose-p:text-zinc-300 prose-p:leading-relaxed
                prose-strong:text-zinc-900 dark:prose-strong:text-zinc-100
                prose-code:text-indigo-600 dark:prose-code:text-indigo-400 prose-code:bg-indigo-50 dark:prose-code:bg-indigo-950/30 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:before:content-none prose-code:after:content-none
                prose-pre:bg-zinc-900 dark:prose-pre:bg-zinc-950 prose-pre:border prose-pre:border-zinc-800
                prose-a:text-indigo-600 dark:prose-a:text-indigo-400 prose-a:no-underline hover:prose-a:underline
                prose-blockquote:border-l-4 prose-blockquote:border-indigo-500 prose-blockquote:bg-indigo-50 dark:prose-blockquote:bg-indigo-950/10 prose-blockquote:py-1 prose-blockquote:px-6 prose-blockquote:rounded-r-xl'
              dangerouslySetInnerHTML={{ __html: content }}
            />
          </section>

          {/* Key Concepts - integrated more cleanly */}
          {keyConcepts && keyConcepts.length > 0 && (
            <section className='bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl p-8 border border-zinc-200 dark:border-zinc-800'>
              <h3 className='text-sm font-black uppercase tracking-widest text-zinc-500 mb-6'>Conceptos Clave</h3>
              <div className='flex flex-wrap gap-2'>
                {keyConcepts.map((concept) => (
                  <span key={concept} className='px-3 py-1.5 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-300'>
                    {concept}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Summary */}
          {summary && (
            <section className='bg-indigo-600 rounded-2xl p-8 text-white shadow-lg'>
              <h3 className='text-xs font-black uppercase tracking-widest text-white/70 mb-4'>Resumen Rápido</h3>
              <p className='text-xl font-bold leading-relaxed text-white'>
                {summary}
              </p>
            </section>
          )}

          {/* Quiz Section */}
          {quiz && quiz.length > 0 && (
            <section className='pt-12 border-t border-zinc-200 dark:border-zinc-800'>
              <div className='flex items-center gap-3 mb-8'>
                <h2 className='text-3xl font-black text-zinc-900 dark:text-white'>Autoevaluación</h2>
                <span className='px-2 py-0.5 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold rounded uppercase'>
                  {quiz.length} Preguntas
                </span>
              </div>
              <Quiz questions={quiz} />
            </section>
          )}
        </article>

        {/* Navigation */}
        {(prev || next) && (
          <nav className='mt-24 pt-12 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-1 md:grid-cols-2 gap-6'>
            {prevLink}

            {next && (
              <Link href={`/${next.id}#content`} className='group p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:border-indigo-500 transition-all text-right'>
                <span className='text-xs font-bold text-zinc-400 uppercase tracking-widest block mb-2'>Siguiente</span>
                <span className='text-lg font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 flex items-center gap-2 justify-end'>
                  {next.text}
                  <ChevronRight size={20} />
                </span>
              </Link>
            )}
          </nav>
        )}
      </div>
    </LazyMotion>
  )
}
