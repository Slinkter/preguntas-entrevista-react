'use client'
import { ThemeContext } from '../../model/ThemeContext'
import React, { useContext, useEffect, useState } from 'react'

export const ThemeProvider = ({ children }) => {
  const { theme } = useContext(ThemeContext)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (mounted) {
    return <div className={theme}>{children}</div>
  }
}

export default ThemeProvider
