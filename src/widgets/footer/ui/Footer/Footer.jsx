export async function Footer () {
  return (
    <footer className='w-full py-12 mt-24 border-t border-zinc-200 dark:border-zinc-800'>
      <div className='flex flex-col md:flex-row items-center justify-between gap-6'>
        <div className='flex items-center gap-2 text-zinc-500 dark:text-zinc-400 text-sm font-medium'>
          <span>Desarrollado por midudev</span>
          <span className='opacity-30'>•</span>
          <span>Basado en React 18+</span>
        </div>

        <div className='flex items-center gap-6'>
          <a
            href='https://github.com/midudev/preguntas-entrevista-react'
            target='_blank'
            rel='noopener noreferrer'
            className='text-sm font-bold text-zinc-900 dark:text-zinc-100 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors'
          >
            GitHub
          </a>
          <a
            href='https://youtube.com/midudev'
            target='_blank'
            rel='noopener noreferrer'
            className='text-sm font-bold text-zinc-900 dark:text-zinc-100 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors'
          >
            YouTube
          </a>
        </div>
      </div>
    </footer>
  )
}
