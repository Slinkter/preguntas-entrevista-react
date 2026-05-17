'use client'
import { ThemeContext } from '../../model/ThemeContext'
import React, { useContext, useEffect, useState } from 'react'

export const ThemeProvider = ({ children }) => {
  const { theme } = useContext(ThemeContext)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const isDark = theme === 'dark'
    document.documentElement.classList.toggle('dark', isDark)
  }, [theme])

  if (!mounted) {
    return <div className='invisible'>{children}</div>
  }

  return (
    <div className={theme}>
      {children}
    </div>
  )
}

export default ThemeProvider
