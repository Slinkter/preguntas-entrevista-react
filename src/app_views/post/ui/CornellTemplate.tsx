'use client'

import { motion } from 'framer-motion'
import { PostData } from '@/entities/post/model/types'
import { Quiz } from '@/features/quiz/ui/Quiz'
import { DiagramViewer } from '@/widgets/diagram-viewer/ui/DiagramViewer'

interface CornellTemplateProps {
  post: PostData;
}

export const CornellTemplate = ({ post }: CornellTemplateProps) => {
  const { title, content, keyConcepts, summary, quiz } = post

  return (
    <div className='max-w-6xl mx-auto px-4 py-8'>
      {/* Cornell Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className='mb-12 border-b-4 border-blue-600 pb-4'
      >
        <h1 className='text-4xl md:text-5xl font-black text-blue-900 dark:text-blue-100 tracking-tight'>
          {title}
        </h1>
      </motion.header>

      <div className='grid grid-cols-1 md:grid-cols-4 gap-0 border-4 border-slate-900 dark:border-slate-700 rounded-3xl overflow-hidden bg-white dark:bg-slate-900 shadow-[12px_12px_0px_0px_rgba(30,58,138,1)]'>

        {/* Cue Column (Key Concepts) */}
        <aside className='md:col-span-1 border-b-4 md:border-b-0 md:border-r-4 border-slate-900 dark:border-slate-700 p-6 bg-yellow-50 dark:bg-slate-800/50'>
          <h2 className='text-xs uppercase font-black tracking-widest text-slate-500 dark:text-slate-400 mb-4'>Indicios / Conceptos</h2>
          <div className='flex flex-wrap md:flex-col gap-3'>
            {keyConcepts?.map((concept, index) => (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                key={index}
                className='text-lg font-bold text-blue-800 dark:text-blue-300 bg-blue-100 dark:bg-blue-900/30 px-3 py-1 rounded-lg border-2 border-blue-200 dark:border-blue-800'
              >
                {concept}
              </motion.span>
            ))}
          </div>
        </aside>

        {/* Notes Column (Main Content) */}
        <main className='md:col-span-3 p-8 md:p-12 min-h-[400px]'>
          <h2 className='text-xs uppercase font-black tracking-widest text-slate-500 dark:text-slate-400 mb-6'>Notas de Clase</h2>
          <article
            className='prose prose-blue dark:prose-invert max-w-none
              prose-headings:font-black prose-headings:text-blue-900 dark:prose-headings:text-blue-100
              prose-p:text-lg prose-p:leading-relaxed
              prose-strong:text-blue-700 dark:prose-strong:text-blue-400 prose-strong:bg-yellow-100 dark:prose-strong:bg-yellow-900/30 prose-strong:px-1
              prose-pre:rounded-2xl prose-pre:border-2 prose-pre:border-slate-800'
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </main>

        {/* Summary Row */}
        {summary && (
          <footer className='md:col-span-4 border-t-4 border-slate-900 dark:border-slate-700 p-8 bg-blue-600 text-white'>
            <h2 className='text-xs uppercase font-black tracking-widest text-blue-200 mb-4'>Resumen Final</h2>
            <p className='text-xl md:text-2xl font-medium italic'>
              "{summary}"
            </p>
          </footer>
        )}
      </div>

      {/* Interactive Features */}
      <section className='mt-16 space-y-12'>
        {keyConcepts && keyConcepts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <DiagramViewer concepts={keyConcepts} />
          </motion.div>
        )}

        {quiz && quiz.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className='text-3xl font-black text-slate-900 dark:text-white mb-8 flex items-center gap-3'>
              <span className='bg-green-500 text-white p-2 rounded-xl'>🧠</span>
              Pon a prueba tu conocimiento
            </h2>
            <Quiz questions={quiz} />
          </motion.div>
        )}
      </section>
    </div>
  )
}
