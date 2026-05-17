'use client'
import { ThemeContext } from '../../model/ThemeContext'
import React, { useContext, useEffect, useState } from 'react'

export const ThemeProvider = ({ children }) => {
  const { theme } = useContext(ThemeContext)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted) {
      if (theme === 'dark') {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }
  }, [theme, mounted])

  return (
    <div className={mounted ? theme : 'light'}>
      {children}
    </div>
  )
}

export default ThemeProvider
