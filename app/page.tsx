'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { m, LazyMotion, domAnimation, AnimatePresence } from 'framer-motion'
import {
  Rocket,
  Star,
  Flame,
  Trophy,
  ArrowRight,
  Play,
  CircleHelp,
  Lightbulb,
  Sparkles,
  Gamepad2,
  Palette,
  Puzzle,
  Tent
} from 'lucide-react'
import { LEVELS } from '@/shared/config/constants.js'
import indexData from '@/../public/content/index.json'

// Fun animated components for kids

function RocketShip () {
  return (
    <m.div
      className='text-indigo-600 dark:text-kids-sunshine'
      animate={{
        rotate: [0, -10, 10, 0],
        y: [0, -15, 0, -15, 0]
      }}
      transition={{
        rotate: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
        y: { duration: 3, repeat: Infinity, ease: 'easeInOut' }
      }}
    >
      <Rocket size={80} strokeWidth={2.5} />
    </m.div>
  )
}

interface StarDecor {
  id: string
  left: number
  top: number
  duration: number
  delay: number
  size: number
}

interface CloudDecor {
  id: string
  left: number
  top: number
  width: number
  height: number
  duration: number
}

interface PageState {
  read: number
  showRocket: boolean
  starData: StarDecor[]
  cloudData: CloudDecor[]
}

interface PlanetRandomValues {
  yDuration: number
  rotateDuration: number
  delay: number
}

function Planet ({ icon: Icon, color, delay, left, top }) {
  const [randomValues, setRandomValues] = useState<PlanetRandomValues | null>(null)
  useEffect(() => {
    setRandomValues({
      yDuration: 4 + Math.random() * 2,
      rotateDuration: 20 + Math.random() * 10,
      delay: Math.random() * 2
    })
  }, [])

  if (!randomValues) return null

  return (
    <m.div
      className={`absolute ${color}`}
      style={{ left: `${left}%`, top: `${top}%` }}
      animate={{
        y: [0, -20, 0],
        rotate: [0, 360]
      }}
      transition={{
        y: { duration: randomValues.yDuration, repeat: Infinity, ease: 'easeInOut', delay: randomValues.delay },
        rotate: { duration: randomValues.rotateDuration, repeat: Infinity, ease: 'linear', delay: randomValues.delay }
      }}
      suppressHydrationWarning
    >
      <Icon size={48} strokeWidth={2} />
    </m.div>
  )
}

function FloatingShape ({ icon: Icon, delay, left, top, size }) {
  const [randomDuration, setRandomDuration] = useState<number | null>(null)
  useEffect(() => {
    setRandomDuration(5 + Math.random() * 3)
  }, [])

  if (!randomDuration) return null

  return (
    <m.div
      className='absolute text-indigo-500/30 dark:text-white/20 pointer-events-none'
      style={{ left: `${left}%`, top: `${top}%` }}
      animate={{
        y: [0, -30, 0, 30, 0],
        rotate: [0, 15, 0, -15, 0],
        scale: [1, 1.1, 1, 1.1, 1]
      }}
      transition={{
        duration: randomDuration,
        repeat: Infinity,
        ease: 'easeInOut',
        delay
      }}
      suppressHydrationWarning
    >
      <Icon size={size} />
    </m.div>
  )
}

function ProgressBar ({ progress, color }) {
  return (
    <div className='w-full h-6 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden relative shadow-inner'>
      <m.div
        className={`h-full rounded-full ${color}`}
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      >
        <div className='h-full w-full bg-white/30 animate-pulse' />
      </m.div>
      <span className='absolute inset-0 flex items-center justify-center text-xs font-black text-zinc-900 dark:text-white'>
        {progress}% ¡Completado!
      </span>
    </div>
  )
}

function LevelCard ({ level, title, icon: Icon, color, count, delay, firstSlug }) {
  const colorClasses = {
    easy: 'from-green-400 to-emerald-500 border-green-300 hover:border-green-500 hover:shadow-glow-mint',
    medium: 'from-yellow-400 to-orange-500 border-yellow-300 hover:border-yellow-500 hover:shadow-glow-sunshine',
    hard: 'from-pink-500 to-rose-600 border-pink-300 hover:border-pink-500 hover:shadow-glow-coral'
  }

  const bgClasses = {
    easy: 'bg-gradient-to-br from-green-50 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30',
    medium: 'bg-gradient-to-br from-yellow-50 to-orange-100 dark:from-yellow-900/30 dark:to-orange-900/30',
    hard: 'bg-gradient-to-br from-pink-50 to-rose-100 dark:from-pink-900/30 dark:to-pink-900/30'
  }

  const iconColors = {
    easy: 'text-green-600 dark:text-green-400',
    medium: 'text-orange-600 dark:text-orange-400',
    hard: 'text-rose-600 dark:text-rose-400'
  }

  const isEmpty = count === 0

  const cardContent = (
    <m.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={isEmpty ? {} : { scale: 1.02, y: -5 }}
      whileTap={isEmpty ? {} : { scale: 0.98 }}
      className={`p-5 sm:p-6 md:p-8 rounded-3xl border-4 transition-all duration-300 relative ${
        isEmpty
          ? 'opacity-50 grayscale cursor-not-allowed border-slate-300 bg-slate-100 dark:bg-slate-800 dark:border-slate-700'
          : `cursor-pointer ${colorClasses[level]} ${bgClasses[level]}`
      }`}
    >
      {isEmpty && (
        <div className='absolute -top-3 -right-3 bg-kids-coral text-white text-xs font-black px-3 py-1 rounded-full rotate-12 shadow-lg'>
          Próximamente
        </div>
      )}
      <div className={`flex justify-center mb-4 sm:mb-5 ${isEmpty ? 'text-slate-400' : iconColors[level]}`}>
        <Icon size={48} sm={{ size: 56 }} md={{ size: 64 }} strokeWidth={2.5} className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16" />
      </div>
      <h3 className='text-lg sm:text-xl font-bold text-center mb-2 sm:mb-3 text-zinc-900 dark:text-white'>{title}</h3>
      <p className='text-center text-sm font-semibold opacity-70 mb-4 sm:mb-5 text-zinc-800 dark:text-zinc-200'>
        {count} preguntas
      </p>
      {!isEmpty && (
        <m.div
          className='w-10 h-10 sm:w-12 sm:h-12 mx-auto rounded-full bg-white flex items-center justify-center shadow-lg text-zinc-900'
          whileTap={{ scale: 0.9 }}
        >
          <Play size={18} sm={{ size: 20 }} fill='currentColor' className="ml-0.5 sm:ml-1 w-4 h-4 sm:w-5 sm:h-5" />
        </m.div>
      )}
    </m.div>
  )

  if (isEmpty) {
    return cardContent
  }

  return (
    <Link href={`/${firstSlug}/#content`}>
      {cardContent}
    </Link>
  )
}

function QuestionCard ({ title, excerpt, slug, level, index }) {
  const levelColors = {
    [LEVELS.EASY]: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400',
    [LEVELS.MEDIUM]: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400',
    [LEVELS.HARD]: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400'
  }

  const LevelIcon = level === LEVELS.EASY ? Star : level === LEVELS.MEDIUM ? Flame : Trophy

  return (
    <m.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
    >
      <Link
        href={slug}
        className='block'
      >
        <div className='flex items-center gap-3 sm:gap-4 p-4 sm:p-5 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-indigo-400 dark:hover:border-indigo-500 group cursor-pointer'>
          <div className={`shrink-0 p-2.5 sm:p-3 rounded-full ${levelColors[level]} flex items-center justify-center shadow-sm`}>
            <LevelIcon size={18} sm={{ size: 20 }} strokeWidth={2.5} className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
          </div>
          <div className='flex-1 min-w-0 py-1'>
            <h4 className='font-bold text-base sm:text-lg truncate text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors'>
              {title}
            </h4>
            <p className='text-sm text-zinc-600 dark:text-zinc-400 truncate font-medium mt-0.5'>
              {excerpt}
            </p>
          </div>
          <ArrowRight size={20} sm={{ size: 24 }} className="w-5 h-5 sm:w-6 sm:h-6 text-zinc-400 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 group-hover:translate-x-1 transition-all shrink-0" />
        </div>
      </Link>
    </m.div>
  )
}

function LoadingRocket () {
  return (
    <m.div
      className='fixed bottom-10 right-10 text-indigo-600 dark:text-kids-sunshine'
      animate={{
        y: [0, -100, -200, -300, -400],
        rotate: [0, -15, -30, -45, -60]
      }}
      transition={{
        y: { duration: 3, repeat: 1, ease: 'easeIn' },
        rotate: { duration: 3, repeat: 1, ease: 'easeIn' }
      }}
    >
      <Rocket size={64} strokeWidth={2.5} />
    </m.div>
  )
}

// Pre-filter static questions outside component to prevent linear O(N) scans on every render frame
const easyQuestions = indexData.filter(q => q.level === 0)
const mediumQuestions = indexData.filter(q => q.level === 1)
const hardQuestions = indexData.filter(q => q.level === 2)

export default function Page () {
  const [pageState, setPageState] = useState<PageState>({
    read: 0,
    showRocket: false,
    starData: [],
    cloudData: []
  })

  useEffect(() => {
    const stored = localStorage.getItem('read')
    const readStorage = stored ? JSON.parse(stored) : []

    setPageState({
      read: readStorage.length,
      showRocket: false,
      starData: [...Array(25)].map((_, i) => ({
        id: `star-page-${i}`,
        left: Math.random() * 100,
        top: Math.random() * 100,
        duration: 2 + Math.random() * 2,
        delay: Math.random() * 2,
        size: 16 + Math.random() * 12
      })),
      cloudData: [...Array(8)].map((_, i) => ({
        id: `cloud-decor-${i}`,
        left: 10 + i * 12,
        top: 15 + (i % 3) * 25,
        width: 60 + (i % 3) * 30,
        height: 40 + (i % 2) * 20,
        duration: 4 + i * 0.5
      }))
    })
  }, [])

  const totalQuestions = indexData.length
  const progress = Math.round((pageState.read / totalQuestions) * 100)

  const questions = [
    { title: '¿Para qué sirve useEffect?', excerpt: 'El hook useEffect se usa para ejecutar código cuando se renderiza el componente…', slug: '/que-hace-el-hook-use-effect/#content', level: LEVELS.EASY },
    { title: 'Cómo cancelar una petición fetch', excerpt: 'Podemos cancelarla para evitar que se ejecute cuando el componente se desmonte…', slug: '/como-puedes-cancelar-una-peticion-a-una-api-en-useeffect-correctamente/#content', level: LEVELS.MEDIUM },
    { title: '¿Qué es la hidratación?', excerpt: 'Convierte el HTML estático que devuelve el servidor en HTML interactivo…', slug: '/que-es-la-hidratacion-hydration-en-react/#content', level: LEVELS.MEDIUM },
    { title: '¿Qué hace el hook useId?', excerpt: 'Nos permite crear identificadores únicos, muy útiles para formularios…', slug: '/que-hace-el-hook-use-id/#content', level: LEVELS.EASY },
    { title: 'Es React una biblioteca o framework', excerpt: 'Oficialmente, React se autodenomina como biblioteca…', slug: '/es-react-una-biblioteca-o-un-framework-por-que/#content', level: LEVELS.HARD },
    { title: '¿Qué son las Render Props?', excerpt: 'Un patrón de diseño de React que nos permite inyectar información…', slug: '/que-son-las-render-props/#content', level: LEVELS.HARD }
  ]

  return (
    <LazyMotion features={domAnimation}>
      <div className='min-h-screen relative overflow-hidden font-sans'>
        {/* Light mode background */}
        <div className='fixed inset-0 bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] dark:hidden' />

        {/* Dark mode background */}
        <div className='fixed inset-0 bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#1e293b] hidden dark:block' />

        {/* Light mode decorations */}
        <div className='fixed inset-0 pointer-events-none hidden dark:hidden' suppressHydrationWarning>
          {pageState.cloudData.map((cloud) => (
            <m.div
              key={cloud.id}
              className='absolute bg-white/60 dark:bg-zinc-800/20 rounded-full blur-xl'
              style={{
                left: `${cloud.left}%`,
                top: `${cloud.top}%`,
                width: `${cloud.width}px`,
                height: `${cloud.height}px`
              }}
              animate={{
                y: [0, -20, 0],
                x: [0, 10, 0]
              }}
              transition={{
                duration: cloud.duration,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            />
          ))}
        </div>

        {/* Dark mode decorations - Stars */}
        <div className='fixed inset-0 pointer-events-none hidden dark:block' suppressHydrationWarning>
          {pageState.starData.map((star) => (
            <m.div
              key={star.id}
              className='absolute text-kids-star opacity-30'
              style={{
                left: `${star.left}%`,
                top: `${star.top}%`
              }}
              animate={{
                opacity: [0.1, 0.4, 0.1],
                scale: [0.8, 1.2, 0.8]
              }}
              transition={{
                duration: star.duration,
                repeat: Infinity,
                delay: star.delay
              }}
            >
              <Star size={star.size} fill='currentColor' />
            </m.div>
          ))}
        </div>

        {/* Planets - visible in dark mode */}
        <div className='fixed inset-0 pointer-events-none hidden dark:block opacity-60'>
          <Planet icon={CircleHelp} color='text-kids-sunshine' delay={0} left={5} top={10} />
          <Planet icon={Sparkles} color='text-kids-mint' delay={1} left={85} top={15} />
          <Planet icon={Lightbulb} color='text-kids-peach' delay={2} left={70} top={60} />
          <Planet icon={Star} color='text-kids-star' delay={0.5} left={15} top={70} />
        </div>

        {/* Floating shapes - visible in both modes */}
        <div className='fixed inset-0 pointer-events-none opacity-40'>
          <FloatingShape icon={Gamepad2} delay={0} left={5} top={30} size={32} />
          <FloatingShape icon={Palette} delay={1} left={90} top={25} size={40} />
          <FloatingShape icon={Puzzle} delay={2} left={80} top={75} size={32} />
          <FloatingShape icon={Gamepad2} delay={0.5} left={20} top={85} size={32} />
          <FloatingShape icon={Tent} delay={1.5} left={45} top={90} size={40} />
        </div>

        {/* Main content */}
        <div className='relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-24'>
          {/* Hero Section */}
          <m.div
            className='text-center mb-16 md:mb-24'
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <m.div
              className='inline-block mb-6 cursor-pointer'
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              whileHover={{ scale: 1.1, rotate: 10 }}
            >
              <RocketShip />
            </m.div>

            <m.h1
              className='text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight text-zinc-900 dark:text-white drop-shadow-sm'
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Aprende <span className='text-indigo-600 dark:text-kids-sunshine'>React</span>
            </m.h1>

            <m.p
              className='text-xl md:text-2xl text-zinc-700 dark:text-zinc-200 mb-10 font-semibold max-w-2xl mx-auto'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              🚀 La guía más divertida para convertirte en un experto en programación.
            </m.p>

            {/* Progress indicator */}
            <m.div
              className='max-w-md mx-auto mb-10'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <div className='bg-white/70 dark:bg-white/5 backdrop-blur-md rounded-3xl p-6 border border-white dark:border-white/10 shadow-xl'>
                <p className='text-zinc-900 dark:text-white font-black mb-3 flex items-center justify-center gap-2'>
                  <Trophy size={20} className='text-yellow-500' />
                  Tu Progreso: {pageState.read} de {totalQuestions}
                </p>
                <ProgressBar progress={progress} color='bg-gradient-to-r from-indigo-500 to-purple-500 dark:from-kids-mint dark:to-kids-sky' />
              </div>
            </m.div>

            {/* CTA Button */}
            <m.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              <Link href='#niveles' passHref>
                <m.button
                  whileHover={{ scale: 1.05, boxShadow: '0px 0px 20px rgba(234,179,8,0.4)' }}
                  whileTap={{ scale: 0.95 }}
                  className='inline-flex items-center gap-2 px-8 py-4 bg-kids-sunshine hover:bg-yellow-400 text-slate-900 font-black text-xl rounded-full shadow-lg transition-colors cursor-pointer'
                >
                  <Rocket size={24} />
                  ¡Empezar Prueba!
                </m.button>
              </Link>
            </m.div>
          </m.div>

          {/* Level Selection */}
          <m.div
            id='niveles'
            className='mb-24 scroll-mt-24'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <h2 className='text-2xl sm:text-3xl md:text-4xl font-black text-center mb-8 sm:mb-10 md:mb-12 text-zinc-900 dark:text-white flex items-center justify-center gap-3 sm:gap-4'>
              <Sparkles className='text-yellow-400 w-6 h-6 sm:w-7 sm:h-7' />
              <span className="px-2">Elige tu Nivel</span>
              <Sparkles className='text-yellow-400 w-6 h-6 sm:w-7 sm:h-7' />
            </h2>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8'>
              <LevelCard
                level='easy'
                title='Principiante'
                icon={Star}
                color='from-green-400 to-emerald-500'
                count={easyQuestions.length}
                delay={1.2}
                firstSlug={easyQuestions[0]?.id || 'que-es-react'}
              />
              <LevelCard
                level='medium'
                title='Intermedio'
                icon={Flame}
                color='from-yellow-400 to-orange-500'
                count={mediumQuestions.length}
                delay={1.4}
                firstSlug={mediumQuestions[0]?.id || 'como-crear-un-hook-personalizado-custom-hook'}
              />
              <LevelCard
                level='hard'
                title='Experto'
                icon={Trophy}
                color='from-pink-500 to-rose-600'
                count={hardQuestions.length}
                delay={1.6}
                firstSlug={hardQuestions[0]?.id || 'es-react-una-biblioteca-o-un-framework-por-que'}
              />
            </div>
          </m.div>

          {/* Featured Questions */}
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <h2 className='text-2xl sm:text-3xl md:text-4xl font-black text-center mb-8 sm:mb-10 md:mb-12 text-zinc-900 dark:text-white'>
              Preguntas Populares
            </h2>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mb-12 sm:mb-14 md:mb-16'>
              {questions.slice(0, 6).map((q, i) => (
                <QuestionCard key={`featured-q-${q.slug.split('/')[1]}`} {...q} index={i} />
              ))}
            </div>
          </m.div>

          {/* Fun facts / CTA */}
          <m.div
            className='text-center'
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5 }}
          >
            <div className='inline-block bg-white/70 dark:bg-white/5 backdrop-blur-xl rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-8 md:p-12 lg:p-16 max-w-3xl border border-white dark:border-white/10 shadow-2xl relative overflow-hidden group'>
              <div className='absolute -top-10 -right-10 sm:-top-10 sm:-right-10 text-indigo-500/10 group-hover:rotate-12 transition-transform duration-700 pointer-events-none'>
                <Rocket size={120} sm={{ size: 160 }} md={{ size: 200 }} />
              </div>
              <h3 className='text-2xl sm:text-3xl md:text-4xl font-black text-zinc-900 dark:text-white mb-4 sm:mb-5 md:mb-6 relative z-10'>
                ¿Sabías que...?
              </h3>
              <p className='text-zinc-700 dark:text-zinc-300 text-base sm:text-lg md:text-xl mb-6 sm:mb-8 md:mb-10 leading-relaxed relative z-10 font-medium'>
                React fue creado por Facebook y es usado por Netflix, Instagram y muchas más apps que usas cada día. ¡Aprende React y construye el futuro!
              </p>
              <m.button
                className='px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-700 text-white font-black rounded-2xl sm:rounded-3xl text-lg sm:text-xl md:text-2xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center gap-2 sm:gap-3 mx-auto relative z-10'
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setPageState(prev => ({ ...prev, showRocket: true }))}
              >
                ¡Empezar ahora!
                <ArrowRight size={24} sm={{ size: 28 }} strokeWidth={3} className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
              </m.button>
            </div>
          </m.div>
        </div>

        {/* Loading rocket animation */}
        <AnimatePresence>
          {pageState.showRocket && <LoadingRocket />}
        </AnimatePresence>
      </div>
    </LazyMotion>
  )
}
