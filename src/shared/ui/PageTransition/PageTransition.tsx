'use client'

import { m, LazyMotion, domAnimation } from 'framer-motion'
import { ReactNode } from 'react'

interface PageTransitionProps {
  children: ReactNode;
}

const variants = {
  hidden: { opacity: 0, x: 0, y: 10 },
  enter: { opacity: 1, x: 0, y: 0 },
  exit: { opacity: 0, x: 0, y: -10 }
}

export const PageTransition = ({ children }: PageTransitionProps) => {
  return (
    <LazyMotion features={domAnimation}>
      <m.div
        initial='hidden'
        animate='enter'
        exit='exit'
        variants={variants}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        {children}
      </m.div>
    </LazyMotion>
  )
}
