'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { m, LazyMotion, domAnimation } from 'framer-motion'
import {
  Star,
  Flame,
  Trophy,
  ArrowRight,
  Layout,
  Code2,
  Zap
} from 'lucide-react'
import { LEVELS } from '@/shared/config/constants.js'
import indexData from '@/../public/content/index.json'

function LevelCard ({ level, title, description, icon: Icon, count, firstSlug }) {
  const colorClasses = {
    easy: 'border-emerald-200 bg-emerald-50/30 hover:border-emerald-400 dark:border-emerald-900/30 dark:bg-emerald-900/10 dark:hover:border-emerald-500',
    medium: 'border-blue-200 bg-blue-50/30 hover:border-blue-400 dark:border-blue-900/30 dark:bg-blue-900/10 dark:hover:border-blue-500',
    hard: 'border-purple-200 bg-purple-50/30 hover:border-purple-400 dark:border-purple-900/30 dark:bg-purple-900/10 dark:hover:border-purple-500'
  }

  const iconColors = {
    easy: 'text-emerald-600 dark:text-emerald-400',
    medium: 'text-blue-600 dark:text-blue-400',
    hard: 'text-purple-600 dark:text-purple-400'
  }

  const isEmpty = count === 0

  return (
    <Link
      href={isEmpty ? '#' : `/${firstSlug}/#content`}
      className={`group block p-8 rounded-2xl border-2 transition-all duration-300 ${
        isEmpty ? 'opacity-50 cursor-not-allowed border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/50' : colorClasses[level]
      }`}
    >
      <div className={`mb-6 ${isEmpty ? 'text-zinc-400' : iconColors[level]}`}>
        <Icon size={40} strokeWidth={2} />
      </div>
      <h3 className='text-2xl font-bold mb-3 text-zinc-900 dark:text-zinc-100'>{title}</h3>
      <p className='text-zinc-600 dark:text-zinc-400 mb-6 leading-relaxed'>
        {description}
      </p>
      <div className='flex items-center justify-between'>
        <span className='text-sm font-semibold text-zinc-500 uppercase tracking-wider'>
          {count} Preguntas
        </span>
        {!isEmpty && (
          <ArrowRight size={20} className='text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-all transform group-hover:translate-x-1' />
        )}
      </div>
    </Link>
  )
}

function FeaturedQuestion ({ title, excerpt, slug, level }) {
  const LevelIcon = level === LEVELS.EASY ? Star : level === LEVELS.MEDIUM ? Flame : Trophy
  const levelColor = level === LEVELS.EASY ? 'text-emerald-500' : level === LEVELS.MEDIUM ? 'text-blue-500' : 'text-purple-500'

  return (
    <Link href={slug} className='group'>
      <div className='p-6 bg-white dark:bg-zinc-900/50 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 transition-all'>
        <div className='flex items-center gap-3 mb-4'>
          <LevelIcon size={16} className={levelColor} />
          <span className={`text-xs font-bold uppercase tracking-widest ${levelColor}`}>
            {level === LEVELS.EASY ? 'Principiante' : level === LEVELS.MEDIUM ? 'Intermedio' : 'Experto'}
          </span>
        </div>
        <h4 className='text-lg font-bold mb-2 text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors'>
          {title}
        </h4>
        <p className='text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2'>
          {excerpt}
        </p>
      </div>
    </Link>
  )
}

const easyQuestions = indexData.filter(q => q.level === 0)
const mediumQuestions = indexData.filter(q => q.level === 1)
const hardQuestions = indexData.filter(q => q.level === 2)

export default function Page () {
  const [readCount, setReadCount] = useState(0)

  useEffect(() => {
    const stored = localStorage.getItem('read:v1')
    if (stored) {
      try {
        setReadCount(JSON.parse(stored).length)
      } catch (e) {}
    }
  }, [])

  const totalQuestions = indexData.length

  const featured = [
    { title: '¿Para qué sirve useEffect?', excerpt: 'El hook useEffect se usa para ejecutar código cuando se renderiza el componente…', slug: '/que-hace-el-hook-use-effect/#content', level: LEVELS.EASY },
    { title: 'Cómo cancelar una petición fetch', excerpt: 'Podemos cancelarla para evitar que se ejecute cuando el componente se desmonte…', slug: '/como-puedes-cancelar-una-peticion-a-una-api-en-use-effect-correctamente/#content', level: LEVELS.MEDIUM },
    { title: '¿Qué es la hidratación?', excerpt: 'Convierte el HTML estático que devuelve el servidor en HTML interactivo…', slug: '/que-es-la-hidratacion-hydration-en-react/#content', level: LEVELS.MEDIUM }
  ]

  return (
    <LazyMotion features={domAnimation}>
      <div className='py-12 md:py-24 space-y-32'>
        {/* Hero Section */}
        <section className='max-w-4xl mx-auto text-center md:text-left'>
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className='text-5xl md:text-7xl font-bold tracking-tight text-zinc-900 dark:text-white mb-8 leading-[1.1]'>
              Domina <span className='text-indigo-600 dark:text-indigo-400'>React</span> desde los fundamentos.
            </h1>
            <p className='text-xl md:text-2xl text-zinc-600 dark:text-zinc-400 leading-relaxed mb-12 max-w-2xl mx-auto md:mx-0'>
              Una guía técnica exhaustiva para preparar tus entrevistas técnicas y profundizar en el ecosistema de React.
            </p>

            <div className='flex flex-wrap gap-6 items-center justify-center md:justify-start'>
              <Link href='#niveles'>
                <button className='px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-full transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/20'>
                  Explorar Contenido
                  <ArrowRight size={20} />
                </button>
              </Link>
              <div className='flex items-center gap-4 px-6 py-4 bg-zinc-50 dark:bg-zinc-900 rounded-full border border-zinc-200 dark:border-zinc-800'>
                <div className='flex gap-1.5'>
                  <div className='size-8 rounded-full bg-emerald-500 flex items-center justify-center text-white shadow-sm'><Zap size={14} /></div>
                  <div className='size-8 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-sm'><Code2 size={14} /></div>
                  <div className='size-8 rounded-full bg-indigo-500 flex items-center justify-center text-white shadow-sm'><Layout size={14} /></div>
                </div>
                <span className='text-sm font-bold text-zinc-700 dark:text-zinc-300'>
                  {readCount} / {totalQuestions} Completadas
                </span>
              </div>
            </div>
          </m.div>
        </section>

        {/* Level Selection */}
        <section id='niveles' className='scroll-mt-32'>
          <div className='flex items-center gap-8 mb-16'>
            <h2 className='text-3xl font-bold text-zinc-900 dark:text-white whitespace-nowrap'>Niveles de Dificultad</h2>
            <div className='h-px w-full bg-zinc-200 dark:bg-zinc-800 hidden md:block' />
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10'>
            <LevelCard
              level='easy'
              title='Principiante'
              description='Fundamentos básicos, JSX, props, estado inicial y hooks esenciales como useState y useEffect.'
              icon={Star}
              count={easyQuestions.length}
              firstSlug={easyQuestions[0]?.id || 'que-es-react'}
            />
            <LevelCard
              level='medium'
              title='Intermedio'
              description='Patrones avanzados, optimización con useMemo/useCallback, custom hooks y gestión de efectos complejos.'
              icon={Flame}
              count={mediumQuestions.length}
              firstSlug={mediumQuestions[0]?.id || 'como-crear-un-hook-personalizado-custom-hook'}
            />
            <LevelCard
              level='hard'
              title='Experto'
              description='Arquitectura, Server Side Rendering, concurrencia, internals de React y optimizaciones de bajo nivel.'
              icon={Trophy}
              count={hardQuestions.length}
              firstSlug={hardQuestions[0]?.id || 'es-react-una-biblioteca-o-un-framework-por-que'}
            />
          </div>
        </section>

        {/* Featured Content */}
        <section>
          <div className='flex items-center gap-8 mb-16'>
            <h2 className='text-3xl font-bold text-zinc-900 dark:text-white whitespace-nowrap'>Preguntas Destacadas</h2>
            <div className='h-px w-full bg-zinc-200 dark:bg-zinc-800 hidden md:block' />
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            {featured.map((q) => (
              <FeaturedQuestion key={q.slug} {...q} />
            ))}
          </div>
        </section>

        {/* Footer Info */}
        <section className='pt-12'>
          <div className='bg-indigo-600 rounded-[2.5rem] p-12 md:p-20 text-center text-white shadow-2xl shadow-indigo-500/20'>
            <h3 className='text-3xl md:text-5xl font-bold mb-8 leading-tight'>¿Listo para profundizar?</h3>
            <p className='text-lg md:text-2xl text-indigo-100 mb-12 max-w-2xl mx-auto leading-relaxed'>
              Esta guía se actualiza constantemente con los últimos patrones de React y mejores prácticas de la industria.
            </p>
            <div className='flex justify-center'>
              <Link href='/que-es-react/#content'>
                <button className='px-10 py-5 bg-white text-indigo-600 font-bold rounded-full hover:bg-indigo-50 transition-all text-lg shadow-xl'>
                  Comenzar Lectura
                </button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </LazyMotion>
  )
}
