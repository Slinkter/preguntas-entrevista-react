'use client'

import React, { useEffect, useState, useCallback } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { PostData } from '@/entities/post/model/types'
import { Quiz } from '@/features/quiz/ui/Quiz'
import { DiagramViewer } from '@/widgets/diagram-viewer/ui/DiagramViewer'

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
  0: 'level-principiante',
  1: 'level-intermedio',
  2: 'level-experto',
  [-1]: 'level-errores'
}

const LEVEL_ACCENT: Record<number, string> = {
  0: 'from-emerald-500 to-teal-500',
  1: 'from-blue-500 to-indigo-500',
  2: 'from-purple-500 to-violet-500',
  [-1]: 'from-amber-500 to-orange-500'
}

const LEVEL_EMOJIS: Record<number, string> = {
  0: '🌱',
  1: '🔥',
  2: '🏆',
  [-1]: '⚠️'
}

// ─── Reading Progress Hook ────────────────────────────────────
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
  const levelClass = LEVEL_CLASSES[level] ?? 'level-principiante'
  const accentGradient = LEVEL_ACCENT[level] ?? LEVEL_ACCENT[0]
  const levelEmoji = LEVEL_EMOJIS[level] ?? '🌱'

  const markAsRead = useCallback(() => {
    if (typeof window === 'undefined' || !post.id) return
    try {
      const stored = localStorage.getItem('read')
      const list: string[] = stored ? JSON.parse(stored) : []
      if (!list.includes(post.id)) {
        localStorage.setItem('read', JSON.stringify([...list, post.id]))
      }
    } catch {}
  }, [post.id])

  // Mark as read when user reaches 80% scroll
  useEffect(() => {
    if (progress >= 80) markAsRead()
  }, [progress, markAsRead])

  return (
    <div className='max-w-5xl mx-auto px-3 sm:px-4 py-6 sm:py-8 font-inter'>

      {/* ── Reading Progress Bar ───────────────────────────── */}
      <div
        className='reading-progress'
        style={{ width: `${progress}%` }}
        role='progressbar'
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
      />

      {/* ── Breadcrumb ─────────────────────────────────────── */}
      <motion.nav
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className='flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-4 sm:mb-6 flex-wrap'
        aria-label='Breadcrumb'
      >
        <Link href='/' className='hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium'>
          Inicio
        </Link>
        <span className="text-slate-400">›</span>
        <span className={`level-badge ${levelClass}`}>
          {levelEmoji} {levelLabel}
        </span>
        <span className="text-slate-400">›</span>
        <span className='text-slate-700 dark:text-slate-300 font-medium truncate max-w-[180px] sm:max-w-[280px]'>{title}</span>
      </motion.nav>

      {/* ── Cornell Header ──────────────────────────────────── */}
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className='mb-6 sm:mb-8'
      >
        {/* Level strip */}
        <div className={`h-1 sm:h-1.5 w-full rounded-full bg-gradient-to-r ${accentGradient} mb-4 sm:mb-6 opacity-80`} />

        <div className='flex items-start justify-between gap-3 sm:gap-4 flex-wrap'>
          <h1 className='text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 dark:text-slate-50 leading-tight max-w-3xl'>
            {title}
          </h1>
          <span className={`level-badge ${levelClass} shrink-0 text-xs sm:text-sm`}>
            {levelEmoji} {levelLabel}
          </span>
        </div>
      </motion.header>

      {/* ── Cornell Grid ────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className='rounded-2xl overflow-hidden border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg mb-8 sm:mb-10'
      >
        <div className='cornell-grid'>

          {/* Cue Column — Key Concepts */}
          <aside className='border-r-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4 sm:p-5'>
            <h2 className='text-[10px] uppercase font-black tracking-widest text-slate-400 dark:text-slate-500 mb-3 sm:mb-4'>
              📌 Conceptos Clave
            </h2>
            <div className='flex flex-col gap-2'>
              {keyConcepts && keyConcepts.length > 0
                ? keyConcepts.map((concept, index) => (
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.07 }}
                    key={index}
                    className='text-xs sm:text-sm font-semibold text-blue-800 dark:text-blue-300 bg-blue-50 dark:bg-blue-900/20 px-2 sm:px-2.5 py-1.5 rounded-lg border border-blue-100 dark:border-blue-800/40 leading-snug'
                  >
                    {concept}
                  </motion.span>
                ))
                : (
                  <p className='text-xs text-slate-400 dark:text-slate-600 italic'>
                    Los conceptos clave aparecen aquí
                  </p>
                  )}
            </div>
          </aside>

          {/* Notes Column — Main Content */}
          <main id='content' className='p-5 sm:p-7 md:p-10 min-h-[400px] scroll-mt-20 sm:scroll-mt-24'>
            <h2 className='text-[10px] uppercase font-black tracking-widest text-slate-400 dark:text-slate-500 mb-4 sm:mb-6'>
              📝 Notas
            </h2>
            <article
              className='prose prose-slate dark:prose-invert max-w-none
                prose-headings:font-black prose-headings:text-slate-900 dark:prose-headings:text-slate-100
                prose-h2:text-xl prose-h3:text-lg
                prose-p:text-base prose-p:leading-relaxed prose-p:text-slate-700 dark:prose-p:text-slate-300
                prose-strong:text-blue-700 dark:prose-strong:text-blue-300
                prose-code:text-pink-600 dark:prose-code:text-pink-400 prose-code:font-mono prose-code:text-sm
                prose-pre:rounded-xl prose-pre:border prose-pre:border-slate-700
                prose-a:text-blue-600 dark:prose-a:text-blue-400 prose-a:no-underline hover:prose-a:underline
                prose-li:text-slate-700 dark:prose-li:text-slate-300'
              dangerouslySetInnerHTML={{ __html: content }}
            />
          </main>

        </div>

        {/* Summary Footer */}
        {summary && (
          <footer className={`border-t-2 border-slate-200 dark:border-slate-700 p-4 sm:p-6 bg-gradient-to-r ${accentGradient} text-white`}>
            <h2 className='text-[10px] uppercase font-black tracking-widest text-white/70 mb-1.5 sm:mb-2'>
              💡 Resumen
            </h2>
            <p className='text-base sm:text-lg font-semibold leading-relaxed'>
              {summary}
            </p>
          </footer>
        )}
      </motion.div>

      {/* ── Interactive Features ─────────────────────────────── */}
      <section className='space-y-8 sm:space-y-10'>

        {/* Concept Map */}
        {keyConcepts && keyConcepts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
          >
            <DiagramViewer concepts={keyConcepts} title={title} />
          </motion.div>
        )}

        {/* Quiz */}
        {quiz && quiz.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
          >
            <div className='flex items-center gap-3 mb-5'>
              <span className='text-2xl'>🧠</span>
              <h2 className='text-2xl font-black text-slate-900 dark:text-white'>
                Autoevaluación
              </h2>
              <span className='ml-auto level-badge level-intermedio'>
                {quiz.length} preguntas
              </span>
            </div>
            <Quiz questions={quiz} />
          </motion.div>
        )}
      </section>

      {/* ── Prev / Next Navigation ────────────────────────────── */}
      {(prev || next) && (
        <motion.nav
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className='mt-10 sm:mt-14 pt-6 sm:pt-8 border-t-2 border-slate-200 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4'
          aria-label='Navegación de preguntas'
        >
          {prev
            ? (
              <Link
                href={`/${prev.id}#content`}
                className='group flex flex-col gap-1 p-3 sm:p-4 rounded-xl border-2 border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-600 bg-white dark:bg-slate-900 transition-all hover:shadow-md'
              >
                <span className='text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1'>
                  ← Anterior
                </span>
                <span className='text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2'>
                  {prev.text}
                </span>
              </Link>
              )
            : <div />}

          {next && (
            <Link
              href={`/${next.id}#content`}
              className='group flex flex-col gap-1 p-3 sm:p-4 rounded-xl border-2 border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-600 bg-white dark:bg-slate-900 transition-all hover:shadow-md sm:items-end text-left sm:text-right'
            >
              <span className='text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1 sm:justify-end'>
                Siguiente →
              </span>
              <span className='text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2'>
                {next.text}
              </span>
            </Link>
          )}
        </motion.nav>
      )}

    </div>
  )
}
