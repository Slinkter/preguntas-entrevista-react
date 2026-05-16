'use client'

import { LEVELS } from '../../config/constants.js'

const LITERALS = {
  [LEVELS.EASY]: 'Principiante',
  [LEVELS.MEDIUM]: 'Intermedio',
  [LEVELS.HARD]: 'Avanzado',
  [LEVELS.ERRORS]: 'Errores'
}

const COLORS = {
  [LEVELS.EASY]: 'level-easy',
  [LEVELS.MEDIUM]: 'level-medium',
  [LEVELS.HARD]: 'level-hard',
  [LEVELS.ERRORS]: 'level-hard'
}

export function Pill ({ level }) {
  const colorClass = COLORS[level] ?? COLORS[LEVELS.EASY]
  const literal = LITERALS[level] ?? LITERALS[LEVELS.EASY]

  return (
    <span className={`level-badge ${colorClass}`}>
      {literal}
    </span>
  )
}
