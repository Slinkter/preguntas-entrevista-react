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
    easy: 'bg-gradient-to-br from-emerald-500 to-teal-600 border-emerald-400/30 text-white hover:scale-102 hover:shadow-xl hover:shadow-emerald-500/10 dark:from-emerald-600 dark:to-teal-700',
    medium: 'bg-gradient-to-br from-blue-500 to-indigo-600 border-blue-400/30 text-white hover:scale-102 hover:shadow-xl hover:shadow-indigo-500/10 dark:from-blue-600 dark:to-indigo-700',
    hard: 'bg-gradient-to-br from-purple-500 via-fuchsia-500 to-pink-600 border-purple-400/30 text-white hover:scale-102 hover:shadow-xl hover:shadow-fuchsia-500/10 dark:from-purple-650 dark:via-fuchsia-600 dark:to-pink-700'
  }

  const iconBg = {
    easy: 'bg-white/20 text-white',
    medium: 'bg-white/20 text-white',
    hard: 'bg-white/20 text-white'
  }

  const isEmpty = count === 0

  return (
    <Link
      href={isEmpty ? '#' : `/${firstSlug}/#content`}
      className={`group block p-8 rounded-3xl border border-transparent shadow-sm transition-all duration-300 ${
        isEmpty ? 'opacity-50 cursor-not-allowed border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/50' : colorClasses[level]
      }`}
    >
      <div className={`mb-6 size-12 rounded-2xl flex items-center justify-center ${isEmpty ? 'text-zinc-400 bg-zinc-100' : iconBg[level]}`}>
        <Icon size={24} strokeWidth={2.5} />
      </div>
      <h3 className='text-2xl font-black mb-3 tracking-tight'>{title}</h3>
      <p className={`mb-6 text-sm font-medium leading-relaxed ${isEmpty ? 'text-zinc-500' : 'text-white/85'}`}>
        {description}
      </p>
      <div className='flex items-center justify-between border-t border-white/20 pt-4 mt-auto'>
        <span className={`text-[10px] font-black uppercase tracking-wider ${isEmpty ? 'text-zinc-400' : 'text-white bg-white/10 px-2.5 py-1 rounded-xl border border-white/10'}`}>
          {count} Preguntas
        </span>
        {!isEmpty && (
          <ArrowRight size={20} className='text-white group-hover:translate-x-1.5 transition-transform duration-200' />
        )}
      </div>
    </Link>
  )
}

function FeaturedQuestion ({ title, excerpt, slug, level }) {
  const LevelIcon = level === LEVELS.EASY ? Star : level === LEVELS.MEDIUM ? Flame : Trophy
  const levelColors = {
    [LEVELS.EASY]: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-900/30',
    [LEVELS.MEDIUM]: 'text-blue-500 bg-blue-50 dark:bg-blue-950/20 border-blue-100 dark:border-blue-900/30',
    [LEVELS.HARD]: 'text-purple-500 bg-purple-50 dark:bg-purple-950/20 border-purple-100 dark:border-purple-900/30'
  }
  const colorClass = levelColors[level] || levelColors[LEVELS.EASY]

  return (
    <Link href={slug} className='group'>
      <div className='p-6 bg-white dark:bg-[#070a13] rounded-3xl border border-zinc-200 dark:border-zinc-800/80 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 shadow-sm hover:shadow-md transition-all h-full flex flex-col justify-between'>
        <div className='space-y-4'>
          <div className='flex items-center gap-2'>
            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-wider border ${colorClass}`}>
              <LevelIcon size={10} strokeWidth={2.5} />
              {level === LEVELS.EASY ? 'Principiante' : level === LEVELS.MEDIUM ? 'Intermedio' : 'Experto'}
            </span>
          </div>
          <h4 className='text-lg font-black mb-2 text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug'>
            {title}
          </h4>
          <p className='text-xs font-medium text-zinc-650 dark:text-zinc-400 line-clamp-2 leading-relaxed'>
            {excerpt}
          </p>
        </div>
        <div className='flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 pt-6 mt-auto opacity-0 group-hover:opacity-100 transition-opacity duration-200'>
          Aprender ahora
          <ArrowRight size={14} />
        </div>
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
      <div className='py-8 md:py-16 space-y-24 md:space-y-36 max-w-5xl mx-auto px-4'>
        {/* Hero Section */}
        <section className='text-center md:text-left pt-6 max-w-4xl'>
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className='space-y-6 md:space-y-8'
          >
            <h1 className='text-4xl md:text-6xl lg:text-7xl font-black tracking-tight text-zinc-900 dark:text-white leading-[1.1]'>
              ¡Aprende <span className='bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent'>React</span> jugando y gana tu entrevista!
            </h1>
            <p className='text-lg md:text-xl text-zinc-650 dark:text-zinc-400 leading-relaxed max-w-2xl font-medium'>
              Una experiencia educativa de alto impacto, colorida y de fácil lectura para dominar el ecosistema moderno de React.
            </p>

            <div className='flex flex-wrap gap-4 items-center justify-center md:justify-start pt-4'>
              <Link href='#niveles'>
                <button className='px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl hover:scale-105 transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/10 active:scale-95'>
                  Comenzar Desafío
                  <ArrowRight size={20} />
                </button>
              </Link>
              <div className='flex items-center gap-3 px-5 py-3.5 bg-white dark:bg-[#070a13] rounded-2xl border border-zinc-200 dark:border-zinc-800/80 shadow-sm'>
                <div className='flex gap-1 shrink-0'>
                  <div className='size-7 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-sm'><Zap size={12} strokeWidth={2.5} /></div>
                  <div className='size-7 rounded-xl bg-blue-500 flex items-center justify-center text-white shadow-sm'><Code2 size={12} strokeWidth={2.5} /></div>
                  <div className='size-7 rounded-xl bg-indigo-500 flex items-center justify-center text-white shadow-sm'><Layout size={12} strokeWidth={2.5} /></div>
                </div>
                <span className='text-xs font-black text-zinc-700 dark:text-zinc-300 uppercase tracking-wider'>
                  {readCount} / {totalQuestions} Completado
                </span>
              </div>
            </div>
          </m.div>
        </section>

        {/* Level Selection */}
        <section id='niveles' className='scroll-mt-24 space-y-10'>
          <div className='flex items-center gap-6'>
            <h2 className='text-2xl md:text-3xl font-black text-zinc-900 dark:text-white tracking-tight'>Elige tu Nivel</h2>
            <div className='h-px w-full bg-zinc-200 dark:bg-zinc-850/80 hidden md:block' />
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10'>
            <LevelCard
              level='easy'
              title='Principiante'
              description='JSX, props, hooks iniciales y fundamentos básicos para construir tus primeras interfaces interactivas.'
              icon={Star}
              count={easyQuestions.length}
              firstSlug={easyQuestions[0]?.id || 'que-es-react'}
            />
            <LevelCard
              level='medium'
              title='Intermedio'
              description='Optimización, Custom Hooks, y patrones avanzados para estructurar aplicaciones escalables y eficientes.'
              icon={Flame}
              count={mediumQuestions.length}
              firstSlug={mediumQuestions[0]?.id || 'como-crear-un-hook-personalizado-custom-hook'}
            />
            <LevelCard
              level='hard'
              title='Experto'
              description='SSR, Hydration, concurrencia de React 18+ y las optimizaciones de bajo nivel para perfiles Senior.'
              icon={Trophy}
              count={hardQuestions.length}
              firstSlug={hardQuestions[0]?.id || 'es-react-una-biblioteca-o-un-framework-por-que'}
            />
          </div>
        </section>

        {/* Featured Content */}
        <section className='space-y-10'>
          <div className='flex items-center gap-6'>
            <h2 className='text-2xl md:text-3xl font-black text-zinc-900 dark:text-white tracking-tight'>Preguntas Destacadas</h2>
            <div className='h-px w-full bg-zinc-200 dark:bg-zinc-850/80 hidden md:block' />
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            {featured.map((q) => (
              <FeaturedQuestion key={q.slug} {...q} />
            ))}
          </div>
        </section>

        {/* Footer Card */}
        <section className='pt-6 pb-12'>
          <div className='bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 rounded-[2rem] p-10 md:p-16 text-center text-white shadow-xl shadow-indigo-500/10 relative overflow-hidden'>
            <div className='absolute top-0 right-0 p-8 opacity-10 pointer-events-none'>
              <Trophy size={200} />
            </div>
            <h3 className='text-3xl md:text-5xl font-black mb-6 tracking-tight leading-tight relative z-10'>¿Listo para el desafío?</h3>
            <p className='text-base md:text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed font-medium relative z-10'>
              Nuestra guía se actualiza semanalmente con los últimos problemas técnicos del sector tecnológico.
            </p>
            <div className='flex justify-center relative z-10'>
              <Link href='/que-es-react/#content'>
                <button className='px-10 py-4.5 bg-white text-indigo-600 font-bold rounded-2xl hover:scale-105 transition-all text-base shadow-xl active:scale-95'>
                  ¡Comenzar ahora mismo!
                </button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </LazyMotion>
  )
}
