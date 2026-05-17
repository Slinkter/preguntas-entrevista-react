'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface DiagramViewerProps {
  concepts: string[];
  title: string;
}

export const DiagramViewer = ({ concepts, title }: DiagramViewerProps) => {
  if (!concepts || concepts.length === 0) return null

  // Limit display to 6 concepts for optimal circular spacing
  const maxConcepts = concepts.slice(0, 6)
  const extraCount = concepts.length - maxConcepts.length

  const handleConceptClick = (e: React.MouseEvent<HTMLButtonElement>, concept: string) => {
    e.preventDefault()
    const contentEl = document.getElementById('content')
    if (!contentEl) return

    // Use TreeWalker to find actual TextNodes containing the concept phrase
    const walker = document.createTreeWalker(
      contentEl,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: (node) => {
          const text = node.textContent?.toLowerCase() ?? ''
          return text.includes(concept.toLowerCase())
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_SKIP
        }
      }
    )

    const matchNode = walker.nextNode()
    const targetEl = matchNode?.parentElement ?? contentEl

    targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' })

    // Add a premium highlight blink effect
    const cls = ['ring-4', 'ring-blue-400', 'rounded-lg', 'bg-blue-50', 'dark:bg-blue-900/30', 'transition-all', 'duration-300']
    targetEl.classList.add(...cls)
    setTimeout(() => {
      targetEl.classList.remove('ring-4', 'ring-blue-400', 'bg-blue-50', 'dark:bg-blue-900/30')
    }, 2000)
  }

  // Responsive radius: smaller on mobile, larger on desktop
  const radius = 130

  return (
    <div className='p-8 bg-slate-50 dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 shadow-inner'>
      <h3 className='text-2xl font-black text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-2'>
        <span className='text-3xl'>🗺️</span> Mapa de Conceptos
      </h3>
      {extraCount > 0 && (
        <p className='text-sm text-slate-500 dark:text-slate-400 mb-6'>
          Mostrando 6 de {concepts.length} conceptos
        </p>
      )}

      {/* Fixed-size container so nodes can be positioned absolutely */}
      <div className='relative mx-auto' style={{ width: 360, height: 360 }}>
        {/* SVG connection lines */}
        <svg
          className='absolute inset-0 w-full h-full pointer-events-none'
          viewBox='0 0 360 360'
          xmlns='http://www.w3.org/2000/svg'
        >
          {maxConcepts.map((_, index) => {
            const angle = (index * 360) / maxConcepts.length - 90 // start top
            const rad = (angle * Math.PI) / 180
            const x2 = 180 + Math.cos(rad) * radius
            const y2 = 180 + Math.sin(rad) * radius

            return (
              <g key={index}>
                <line
                  x1={180}
                  y1={180}
                  x2={x2}
                  y2={y2}
                  stroke='currentColor'
                  strokeWidth='2'
                  className='text-blue-200 dark:text-slate-700'
                />
                <line
                  x1={180}
                  y1={180}
                  x2={x2}
                  y2={y2}
                  stroke='currentColor'
                  strokeWidth='1'
                  strokeDasharray='4 4'
                  className='text-blue-400 dark:text-blue-800'
                />
                {/* Animated energy particle */}
                <motion.circle
                  r={4}
                  className='fill-blue-500 dark:fill-blue-400'
                  style={{ filter: 'drop-shadow(0 0 6px rgba(59,130,246,0.8))' }}
                  animate={{
                    cx: [180, x2],
                    cy: [180, y2],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: index * 0.35
                  }}
                />
              </g>
            )
          })}
        </svg>

        {/* Center Node */}
        <motion.div
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className='absolute z-10 bg-gradient-to-br from-blue-600 to-indigo-700 text-white font-extrabold rounded-2xl shadow-[0_0_20px_rgba(59,130,246,0.4)] border-2 border-blue-400 text-xs text-center leading-tight tracking-tight uppercase flex items-center justify-center'
          style={{
            width: 112,
            height: 64,
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)'
          }}
        >
          <span className='line-clamp-2 px-2'>{title}</span>
        </motion.div>

        {/* Concept Nodes — positioned via CSS, not Framer Motion animate */}
        {maxConcepts.map((concept, index) => {
          const angle = (index * 360) / maxConcepts.length - 90 // start top
          const rad = (angle * Math.PI) / 180
          const x = 180 + Math.cos(rad) * radius
          const y = 180 + Math.sin(rad) * radius

          return (
            <motion.button
              key={index}
              onClick={(e) => handleConceptClick(e, concept)}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.12, zIndex: 20 }}
              whileTap={{ scale: 0.95 }}
              transition={{ delay: 0.2 + index * 0.08, type: 'spring', stiffness: 120 }}
              className='absolute bg-white dark:bg-slate-800 px-2 py-1.5 rounded-xl border-2 border-slate-200 dark:border-slate-700 text-xs font-black shadow-md cursor-pointer hover:border-blue-500 dark:hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-300 hover:shadow-lg transition-colors max-w-[100px] text-center leading-snug z-10'
              style={{
                left: x,
                top: y,
                transform: 'translate(-50%, -50%)'
              }}
            >
              {concept}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
