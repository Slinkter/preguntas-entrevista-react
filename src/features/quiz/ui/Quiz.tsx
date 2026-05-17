'use client'

import React, { useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useQuizStore } from '../model/useQuizStore'
import { QuizQuestion } from '@/entities/post/model/types'

interface QuizProps {
  questions: QuizQuestion[];
}

// Explanation text is derived from the correct option label for now
// (future: add explanation field to QuizQuestion type)
const OPTION_LETTERS = ['A', 'B', 'C', 'D']

export const Quiz = ({ questions }: QuizProps) => {
  const {
    currentQuestionIndex,
    isFinished,
    selectedOption,
    setAnswer,
    setSelectedOption,
    nextQuestion,
    finishQuiz,
    resetQuiz,
    userAnswers,
    score
  } = useQuizStore()

  // Stable quiz ID based on first question text — avoids reset on every render
  const quizId = useMemo(
    () => questions && questions.length > 0 ? questions[0].question : null,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [questions?.[0]?.question]
  )

  // Reset quiz state only when the actual question set changes (different post)
  useEffect(() => {
    resetQuiz()
  }, [quizId, resetQuiz])

  if (!questions || questions.length === 0) return null

  // Guard index bounds to prevent SSR/hydration crashes
  const currentQuestion = questions[currentQuestionIndex] || questions[0]

  const handleOptionClick = (index: number) => {
    if (selectedOption !== null) return
    setSelectedOption(index)
    setAnswer(currentQuestionIndex, index, currentQuestion.answer)
  }

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      nextQuestion() // store already resets selectedOption
    } else {
      finishQuiz()
    }
  }

  const calculateScore = () => {
    return userAnswers.reduce((score, answer, index) => {
      if (!questions[index]) return score
      return answer === questions[index].answer ? score + 1 : score
    }, 0)
  }

  // ── Finished Screen ──────────────────────────────────────────────────────
  if (isFinished) {
    const score = calculateScore()
    const isPerfect = score === questions.length
    const isGood = score >= questions.length / 2
    const emoji = isPerfect ? '👑' : isGood ? '🎉' : '📚'
    const message = isPerfect
      ? '¡Perfecto! Dominas este tema.'
      : isGood
        ? '¡Muy bien! Sigue practicando.'
        : 'Repasa el contenido y vuelve a intentarlo.'

    return (
      <div className='space-y-6'>
        {/* Score Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className='p-8 text-center bg-white dark:bg-slate-800 rounded-2xl border-2 border-slate-200 dark:border-slate-700 shadow-lg'
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 10, 0], scale: [1, 1.3, 1] }}
            transition={{ duration: 0.6, repeat: 2 }}
            className='text-6xl mb-4 select-none'
          >
            {emoji}
          </motion.div>
          <h3 className='text-2xl font-black text-slate-900 dark:text-white mb-1'>
            ¡Quiz Completado!
          </h3>
          <p className='text-slate-500 dark:text-slate-400 mb-4 text-sm'>{message}</p>
          <div className='inline-flex items-baseline gap-1 mb-6'>
            <span className='text-5xl font-black text-blue-600 dark:text-blue-400'>{score}</span>
            <span className='text-xl text-slate-400'>/{questions.length}</span>
          </div>

          {/* Score bar */}
          <div className='w-full h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden mb-6'>
            <motion.div
              className={`h-full rounded-full ${isPerfect ? 'bg-emerald-500' : isGood ? 'bg-blue-500' : 'bg-amber-500'}`}
              initial={{ width: 0 }}
              animate={{ width: `${(score / questions.length) * 100}%` }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
            />
          </div>

          <button
            onClick={resetQuiz}
            className='px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm transition-all hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]'
          >
            🔄 Intentar de nuevo
          </button>
        </motion.div>

        {/* Review Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className='p-5 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800'
        >
          <h4 className='text-lg font-black text-slate-900 dark:text-white mb-5 flex items-center gap-2'>
            <span>📝</span> Revisión de respuestas
          </h4>

          <div className='space-y-5'>
            {questions.map((q, qIndex) => {
              const userAnswer = userAnswers[qIndex]
              const isCorrect = userAnswer === q.answer

              return (
                <div
                  key={qIndex}
                  className={`p-4 rounded-xl border-2 bg-white dark:bg-slate-800 transition-all ${
                    isCorrect
                      ? 'border-emerald-200 dark:border-emerald-800/50'
                      : 'border-red-200 dark:border-red-800/50'
                  }`}
                >
                  <div className='flex items-start gap-3 mb-3'>
                    <span
                      className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center font-bold text-white text-xs ${
                        isCorrect ? 'bg-emerald-500' : 'bg-red-500'
                      }`}
                    >
                      {isCorrect ? '✓' : '✗'}
                    </span>
                    <div>
                      <span className='text-[10px] uppercase tracking-wider font-black text-slate-400 dark:text-slate-500'>
                        Pregunta {qIndex + 1}
                      </span>
                      <h5 className='text-sm font-bold text-slate-900 dark:text-white mt-0.5 leading-snug'>
                        {q.question}
                      </h5>
                    </div>
                  </div>

                  <div className='grid grid-cols-1 sm:grid-cols-2 gap-2'>
                    {q.options.map((option, oIndex) => {
                      const isUserSelected = userAnswer === oIndex
                      const isCorrectOption = q.answer === oIndex

                      let optClass = 'p-2.5 rounded-lg border text-xs transition-all flex justify-between items-center gap-2 '
                      let badge: React.ReactNode = null

                      if (isCorrectOption) {
                        optClass += 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-300 font-semibold'
                        badge = <span className='text-emerald-600 text-[10px] font-black shrink-0'>✓ Correcta</span>
                      } else if (isUserSelected && !isCorrectOption) {
                        optClass += 'border-red-400 bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-300 font-semibold'
                        badge = <span className='text-red-500 text-[10px] font-black shrink-0'>Tu respuesta</span>
                      } else {
                        optClass += 'border-slate-100 dark:border-slate-700 text-slate-400 dark:text-slate-500 opacity-60'
                      }

                      return (
                        <div key={oIndex} className={optClass}>
                          <span className='flex items-center gap-2'>
                            <span className='font-black text-slate-400 dark:text-slate-600 text-[10px]'>
                              {OPTION_LETTERS[oIndex]}
                            </span>
                            {option}
                          </span>
                          {badge}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>
    )
  }

  // ── Active Quiz ──────────────────────────────────────────────────────────
  const showResult = selectedOption !== null
  const isCorrectAnswer = showResult && selectedOption === currentQuestion.answer

  return (
    <div className='bg-white dark:bg-slate-900 rounded-2xl border-2 border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden'>

      {/* Progress Header */}
      <div className='px-4 sm:px-6 pt-4 sm:pt-5 pb-3 sm:pb-4 border-b border-slate-100 dark:border-slate-800'>
        <div className='flex items-center justify-between mb-2 sm:mb-3 gap-2'>
          <span className='text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide'>
            Pregunta {currentQuestionIndex + 1} de {questions.length}
          </span>
          <div className='flex items-center gap-2 sm:gap-3'>
            <span className='text-xs font-bold text-emerald-600 dark:text-emerald-400'>
              Puntos: {score}
            </span>
            <span className='text-xs font-bold text-blue-600 dark:text-blue-400'>
              {Math.round(((currentQuestionIndex) / questions.length) * 100)}%
            </span>
          </div>
        </div>

        {/* Step dots */}
        <div className='flex items-center gap-1.5'>
          {questions.map((_, i) => (
            <div
              key={i}
              className={`quiz-step-dot ${
                i < currentQuestionIndex
                  ? 'quiz-step-dot-done'
                  : i === currentQuestionIndex
                    ? 'quiz-step-dot-active'
                    : 'quiz-step-dot-pending'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Question */}
      <div className='p-4 sm:p-6'>
        <AnimatePresence mode='wait'>
          <motion.div
            key={currentQuestionIndex}
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <p className='text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 mb-4 sm:mb-5 leading-snug'>
              {currentQuestion.question}
            </p>

            {/* Options */}
            <div className='space-y-2 sm:space-y-2.5 mb-4 sm:mb-5'>
              {currentQuestion.options.map((option, index) => {
                const isSelected = selectedOption === index
                const isCorrect = index === currentQuestion.answer

                let btnClass = 'w-full p-3 sm:p-3.5 text-left rounded-xl border-2 transition-all flex items-center gap-2 sm:gap-3 group '

                if (!showResult) {
                  btnClass += 'border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-600 bg-white dark:bg-slate-800 cursor-pointer'
                } else if (isCorrect) {
                  btnClass += 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-200 font-semibold cursor-default'
                } else if (isSelected && !isCorrect) {
                  btnClass += 'border-red-500 bg-red-50 dark:bg-red-950/20 text-red-800 dark:text-red-200 font-semibold cursor-default'
                } else {
                  btnClass += 'border-slate-100 dark:border-slate-800 opacity-50 bg-white dark:bg-slate-800 cursor-default'
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleOptionClick(index)}
                    disabled={showResult}
                    className={btnClass}
                    aria-pressed={isSelected}
                  >
                    {/* Letter bubble */}
                    <span className={`flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center text-xs font-black transition-colors ${
                      !showResult
                        ? 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/40 group-hover:text-blue-700 dark:group-hover:text-blue-300'
                        : isCorrect
                          ? 'bg-emerald-200 dark:bg-emerald-800 text-emerald-800 dark:text-emerald-200'
                          : isSelected
                            ? 'bg-red-200 dark:bg-red-800 text-red-800 dark:text-red-200'
                            : 'bg-slate-100 dark:bg-slate-700 text-slate-400'
                    }`}
                    >
                      {showResult && isCorrect ? '✓' : showResult && isSelected ? '✗' : OPTION_LETTERS[index]}
                    </span>
                    <span className='text-xs sm:text-sm leading-snug'>{option}</span>
                  </button>
                )
              })}
            </div>

            {/* Explanation panel */}
            <AnimatePresence>
              {showResult && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -8 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`rounded-xl p-3 sm:p-4 mb-4 sm:mb-5 border ${
                    isCorrectAnswer
                      ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/50'
                      : 'bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800/50'
                  }`}
                >
                  <p className={`text-sm font-bold mb-1 ${isCorrectAnswer ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}`}>
                    {isCorrectAnswer ? '✅ ¡Correcto!' : '❌ No es correcto'}
                  </p>
                  <p className={`text-xs sm:text-sm leading-relaxed ${isCorrectAnswer ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-300'}`}>
                    La respuesta correcta es: <strong>{currentQuestion.options[currentQuestion.answer]}</strong>.
                    Revisa el contenido de arriba para profundizar en este concepto.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Next button */}
            {showResult && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className='flex justify-end'
              >
                <button
                  onClick={handleNext}
                  className='px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm transition-all shadow-md hover:shadow-lg active:scale-95'
                >
                  {currentQuestionIndex < questions.length - 1 ? 'Siguiente →' : 'Ver resultados 🏆'}
                </button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
