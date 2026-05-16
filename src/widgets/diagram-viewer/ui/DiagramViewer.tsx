'use client'

import { motion } from 'framer-motion'

interface DiagramViewerProps {
  concepts: string[];
}

export const DiagramViewer = ({ concepts }: DiagramViewerProps) => {
  if (!concepts || concepts.length === 0) return null

  return (
    <div className='p-8 bg-slate-50 dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800'>
      <h3 className='text-xl font-bold text-slate-900 dark:text-slate-100 mb-8 flex items-center gap-2'>
        <span className='text-2xl'>🗺️</span> Mapa de Conceptos
      </h3>

      <div className='relative h-[300px] flex items-center justify-center'>
        {/* Center Node */}
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
          className='z-10 bg-blue-600 text-white font-black p-6 rounded-2xl shadow-lg border-4 border-blue-400'
        >
          TEMA CENTRAL
        </motion.div>

        {/* Concept Nodes */}
        {concepts.slice(0, 6).map((concept, index) => {
          const angle = (index * 360) / Math.min(concepts.length, 6)
          const radius = 120
          const x = Math.cos((angle * Math.PI) / 180) * radius
          const y = Math.sin((angle * Math.PI) / 180) * radius

          return (
            <div key={index}>
              {/* Connecting Line */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: radius,
                  height: '2px',
                  backgroundColor: '#cbd5e1',
                  transformOrigin: 'left',
                  transform: `rotate(${angle}deg)`
                }}
                className='dark:bg-slate-700'
              />

              {/* Concept Node */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1, x, y }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className='absolute top-[40%] left-[40%] bg-white dark:bg-slate-800 p-3 rounded-xl border-2 border-slate-900 dark:border-slate-600 text-sm font-bold shadow-md whitespace-nowrap'
              >
                {concept}
              </motion.div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
