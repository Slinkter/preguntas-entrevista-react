'use client'

import React, { useEffect, useState, useCallback, useRef } from 'react'
import Link from 'next/link'
import { m, LazyMotion, domAnimation } from 'framer-motion'
import { PostData } from '@/entities/post/model/types'
import { Quiz } from '@/features/quiz/ui/Quiz'
import { ChevronLeft, ChevronRight, Hash, Bookmark, Zap } from 'lucide-react'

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
      wrapper.className = 'code-section-wrapper my-12 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden bg-white dark:bg-zinc-950 shadow-md transition-shadow hover:shadow-lg'

      const header = document.createElement('div')
      header.className = 'flex items-center justify-between px-6 py-3.5 bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800'

      const headerTitle = document.createElement('div')
      headerTitle.className = 'flex items-center gap-3'
      headerTitle.innerHTML = `
        <div class="flex gap-2">
          <div class="size-3 rounded-full bg-rose-400/80"></div>
          <div class="size-3 rounded-full bg-amber-400/80"></div>
          <div class="size-3 rounded-full bg-emerald-400/80"></div>
        </div>
        <span class="text-[11px] font-black uppercase tracking-widest text-zinc-400 dark:text-zinc-500 ml-2">JavaScript</span>
      `

      const copyButton = document.createElement('button')
      copyButton.className = 'flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all shadow-sm active:scale-95'
      copyButton.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
        <span class="text-[11px] font-bold uppercase tracking-wide">Copiar</span>
      `

      header.appendChild(headerTitle)
      header.appendChild(copyButton)

      block.parentNode?.insertBefore(wrapper, block)
      wrapper.appendChild(header)
      wrapper.appendChild(block)

      block.style.cssText = 'margin: 0; border: none; border-radius: 0; box-shadow: none; position: relative; background: transparent;'

      const handleCopy = () => {
        const code = block.querySelector('code')?.innerText || ''
        navigator.clipboard.writeText(code).then(() => {
          const originalHTML = copyButton.innerHTML
          copyButton.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-emerald-500"><polyline points="20 6 9 17 4 12"></polyline></svg>
            <span class="text-[11px] font-bold uppercase tracking-wide text-emerald-500">Copiado</span>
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
      <div className='max-w-4xl mx-auto px-4 py-12 md:py-24' ref={containerRef}>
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
          className='flex flex-wrap items-center gap-6 mb-12'
        >
          <Link href='/' className='text-sm font-bold text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors flex items-center gap-2'>
            <ChevronLeft size={18} />
            Volver al inicio
          </Link>
          <div className='h-4 w-px bg-zinc-200 dark:bg-zinc-800' />
          <span className={`px-3 py-1 rounded-full text-[11px] font-bold border uppercase tracking-wider ${levelClass}`}>
            {levelLabel}
          </span>
        </m.div>

        {/* Main Content Area */}
        <article className='space-y-16 md:space-y-20'>
          <header className='space-y-6'>
            <div className='flex items-center gap-3 text-indigo-600 dark:text-indigo-400'>
              <div className='size-10 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center border border-indigo-100 dark:border-indigo-800/50'>
                <Hash size={20} strokeWidth={3} />
              </div>
              <span className='text-xs font-black uppercase tracking-[0.2em]'>Pregunta</span>
            </div>
            <h1 className='text-3xl md:text-6xl font-bold text-zinc-900 dark:text-white leading-[1.15] tracking-tight'>
              {title}
            </h1>
          </header>

          {/* Answer Section */}
          <section className='pt-12 border-t border-zinc-200 dark:border-zinc-800'>
            <div className='flex items-center gap-3 text-emerald-600 dark:text-emerald-400 mb-10'>
              <div className='size-10 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center border border-emerald-100 dark:border-emerald-800/50'>
                <Bookmark size={20} strokeWidth={3} />
              </div>
              <span className='text-xs font-black uppercase tracking-[0.2em]'>Respuesta</span>
            </div>

            <div
              className='prose prose-lg prose-zinc dark:prose-invert max-w-none
                prose-headings:font-bold prose-headings:text-zinc-900 dark:prose-headings:text-zinc-100
                prose-p:text-zinc-700 dark:prose-p:text-zinc-300 prose-p:leading-relaxed prose-p:mb-6
                prose-strong:text-zinc-900 dark:prose-strong:text-zinc-100
                prose-code:text-indigo-600 dark:prose-code:text-indigo-400 prose-code:bg-indigo-50 dark:prose-code:bg-indigo-950/30 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:before:content-none prose-code:after:content-none
                prose-pre:bg-zinc-900 dark:prose-pre:bg-zinc-950 prose-pre:border prose-pre:border-zinc-800
                prose-a:text-indigo-600 dark:prose-a:text-indigo-400 prose-a:no-underline hover:prose-a:underline
                prose-blockquote:border-l-4 prose-blockquote:border-indigo-500 prose-blockquote:bg-zinc-50 dark:prose-blockquote:bg-zinc-900/50 prose-blockquote:py-2 prose-blockquote:px-8 prose-blockquote:rounded-r-2xl prose-blockquote:italic'
              dangerouslySetInnerHTML={{ __html: content }}
            />
          </section>

          {/* Key Concepts */}
          {keyConcepts && keyConcepts.length > 0 && (
            <section className='bg-zinc-50 dark:bg-zinc-900/30 rounded-3xl p-8 md:p-10 border border-zinc-200 dark:border-zinc-800'>
              <h3 className='text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 mb-8'>Conceptos Clave</h3>
              <div className='flex flex-wrap gap-3'>
                {keyConcepts.map((concept) => (
                  <span key={concept} className='px-4 py-2 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm font-semibold text-zinc-700 dark:text-zinc-300 shadow-sm'>
                    {concept}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Summary */}
          {summary && (
            <section className='bg-indigo-600 rounded-[2rem] p-10 md:p-14 text-white shadow-2xl shadow-indigo-500/20 relative overflow-hidden'>
              <div className='absolute top-0 right-0 p-8 opacity-10 pointer-events-none'>
                <Zap size={120} />
              </div>
              <h3 className='text-[10px] font-black uppercase tracking-[0.2em] text-indigo-200 mb-6'>Resumen Rápido</h3>
              <p className='text-xl md:text-3xl font-bold leading-tight text-white relative z-10'>
                {summary}
              </p>
            </section>
          )}

          {/* Quiz Section */}
          {quiz && quiz.length > 0 && (
            <section className='pt-12 border-t border-zinc-200 dark:border-zinc-800'>
              <div className='flex items-center justify-between mb-10'>
                <div className='flex items-center gap-4'>
                  <h2 className='text-3xl font-bold text-zinc-900 dark:text-white'>Autoevaluación</h2>
                  <span className='px-2.5 py-1 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 text-[10px] font-black rounded-lg border border-indigo-100 dark:border-indigo-800/50 uppercase tracking-wider'>
                    {quiz.length} Preguntas
                  </span>
                </div>
              </div>
              <Quiz questions={quiz} />
            </section>
          )}
        </article>

        {/* Navigation */}
        {(prev || next) && (
          <nav className='mt-32 pt-16 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-1 md:grid-cols-2 gap-8'>
            {prevLink}

            {next && (
              <Link href={`/${next.id}#content`} className='group p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 hover:border-indigo-500 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-all text-right shadow-sm hover:shadow-md'>
                <span className='text-[10px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.2em] block mb-3'>Siguiente</span>
                <span className='text-xl font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 flex items-center gap-3 justify-end leading-tight'>
                  {next.text}
                  <ChevronRight size={24} />
                </span>
              </Link>
            )}
          </nav>
        )}
      </div>
    </LazyMotion>
  )
}
