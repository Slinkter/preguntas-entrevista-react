'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useQuizStore } from '../model/useQuizStore'
import { QuizQuestion } from '@/entities/post/model/types'

interface QuizProps {
  questions: QuizQuestion[];
}

export const Quiz = ({ questions }: QuizProps) => {
  const {
    currentQuestionIndex,
    isFinished,
    setAnswer,
    nextQuestion,
    finishQuiz,
    resetQuiz,
    userAnswers
  } = useQuizStore()

  const [selectedOption, setSelectedOption] = useState<number | null>(null)

  if (!questions || questions.length === 0) return null

  const currentQuestion = questions[currentQuestionIndex]

  const handleOptionClick = (index: number) => {
    if (selectedOption !== null) return
    setSelectedOption(index)
    setAnswer(currentQuestionIndex, index)
  }

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      nextQuestion()
      setSelectedOption(null)
    } else {
      finishQuiz()
    }
  }

  const calculateScore = () => {
    return userAnswers.reduce((score, answer, index) => {
      return answer === questions[index].answer ? score + 1 : score
    }, 0)
  }

  if (isFinished) {
    const score = calculateScore()
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className='p-8 mt-8 text-center bg-white rounded-2xl shadow-xl dark:bg-slate-800 border-2 border-green-400'
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 10, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 0.5, repeat: 2 }}
          className='text-6xl mb-4'
        >
          🎉
        </motion.div>
        <h3 className='text-2xl font-bold text-blue-900 dark:text-white mb-2'>¡Quiz Completado!</h3>
        <p className='text-lg text-slate-600 dark:text-slate-300 mb-6'>
          Has acertado {score} de {questions.length} preguntas.
        </p>
        <button
          onClick={resetQuiz}
          className='px-6 py-2 bg-blue-600 text-white rounded-full font-bold hover:bg-blue-700 transition-colors'
        >
          Intentar de nuevo
        </button>
      </motion.div>
    )
  }

  return (
    <div className='p-6 mt-8 bg-blue-50 dark:bg-slate-900/50 rounded-2xl border border-blue-100 dark:border-slate-800'>
      <div className='flex justify-between items-center mb-6'>
        <h3 className='text-xl font-bold text-blue-900 dark:text-blue-100'>Autoevaluación</h3>
        <span className='text-sm font-medium text-blue-600 dark:text-blue-400'>
          Pregunta {currentQuestionIndex + 1} de {questions.length}
        </span>
      </div>

      <AnimatePresence mode='wait'>
        <motion.div
          key={currentQuestionIndex}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <p className='text-lg font-medium text-slate-800 dark:text-slate-200 mb-6'>
            {currentQuestion.question}
          </p>

          <div className='space-y-3'>
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedOption === index
              const isCorrect = index === currentQuestion.answer
              const showResult = selectedOption !== null

              let buttonClass = 'w-full p-4 text-left rounded-xl border-2 transition-all '
              if (!showResult) {
                buttonClass += 'border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500 bg-white dark:bg-slate-800'
              } else if (isCorrect) {
                buttonClass += 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300'
              } else if (isSelected && !isCorrect) {
                buttonClass += 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300'
              } else {
                buttonClass += 'border-slate-200 dark:border-slate-700 opacity-50 bg-white dark:bg-slate-800'
              }

              return (
                <motion.button
                  key={index}
                  whileHover={!showResult ? { scale: 1.01, x: 5 } : {}}
                  whileTap={!showResult ? { scale: 0.99 } : {}}
                  onClick={() => handleOptionClick(index)}
                  disabled={showResult}
                  className={buttonClass}
                  aria-pressed={isSelected}
                >
                  {option}
                </motion.button>
              )
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      {selectedOption !== null && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className='mt-6 flex justify-end'
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNext}
            className='px-6 py-2 bg-neon-blue text-black rounded-full font-black uppercase tracking-tight hover:shadow-neon transition-all'
          >
            {currentQuestionIndex < questions.length - 1 ? 'Siguiente' : 'Ver resultados'}
          </motion.button>
        </motion.div>
      )}
    </div>
  )
}
