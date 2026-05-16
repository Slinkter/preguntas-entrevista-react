import React from 'react'
import { PageTransition } from '@/shared/ui/PageTransition/PageTransition'

export default function Template ({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>
}
