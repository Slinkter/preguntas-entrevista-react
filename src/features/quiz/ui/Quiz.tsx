'use client'

import React, { useEffect, useMemo } from 'react'
import { m, AnimatePresence, LazyMotion, domAnimation } from 'framer-motion'
import { useQuizStore } from '../model/useQuizStore'
import { QuizQuestion } from '@/entities/post/model/types'

interface QuizProps {
  questions: QuizQuestion[];
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D']

function ScoreScreen ({ questions, score, resetQuiz }: { questions: QuizQuestion[], score: number, resetQuiz: () => void }) {
  const isPerfect = score === questions.length
  const isGood = score >= questions.length / 2
  const emoji = isPerfect ? '👑' : isGood ? '🎉' : '📚'
  const message = isPerfect
    ? '¡Perfecto! Dominas este tema.'
    : isGood
      ? '¡Muy bien! Sigue practicando.'
      : 'Repasa el contenido y vuelve a intentarlo.'

  return (
    <m.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className='p-8 text-center bg-white dark:bg-zinc-900 rounded-2xl border-2 border-zinc-200 dark:border-zinc-800 shadow-lg'
    >
      <m.div
        animate={{ rotate: [0, 10, -10, 10, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 0.6, repeat: 1 }}
        className='text-6xl mb-4 select-none'
      >
        {emoji}
      </m.div>
      <h3 className='text-2xl font-bold text-zinc-900 dark:text-white mb-1'>
        ¡Quiz Completado!
      </h3>
      <p className='text-zinc-500 dark:text-zinc-400 mb-4 text-sm'>{message}</p>
      <div className='inline-flex items-baseline gap-1 mb-6'>
        <span className='text-5xl font-bold text-indigo-600 dark:text-indigo-400'>{score}</span>
        <span className='text-xl text-zinc-400'>/{questions.length}</span>
      </div>

      <div className='w-full h-3 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden mb-6'>
        <m.div
          className={`h-full rounded-full ${isPerfect ? 'bg-emerald-500' : isGood ? 'bg-indigo-500' : 'bg-amber-500'}`}
          initial={{ width: 0 }}
          animate={{ width: `${(score / questions.length) * 100}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>

      <button
        onClick={resetQuiz}
        className='px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm transition-all hover:shadow-lg active:scale-95'
      >
        🔄 Intentar de nuevo
      </button>
    </m.div>
  )
}

function ReviewSection ({ questions, userAnswers }: { questions: QuizQuestion[], userAnswers: number[] }) {
  return (
    <m.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25 }}
      className='p-5 bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl border border-zinc-200 dark:border-zinc-800'
    >
      <h4 className='text-lg font-bold text-zinc-900 dark:text-white mb-5 flex items-center gap-2'>
        <span>📝</span> Revisión de respuestas
      </h4>

      <div className='space-y-5'>
        {questions.map((q, qIndex) => {
          const userAnswer = userAnswers[qIndex]
          const isCorrect = userAnswer === q.answer

          return (
            <div
              key={q.question}
              className={`p-4 rounded-xl border-2 bg-white dark:bg-zinc-900 transition-all ${
                isCorrect
                  ? 'border-emerald-200 dark:border-emerald-900/30'
                  : 'border-red-200 dark:border-red-900/30'
              }`}
            >
              <div className='flex items-start gap-3 mb-3'>
                <span
                  className={`flex-shrink-0 size-7 rounded-full flex items-center justify-center font-bold text-white text-xs ${
                    isCorrect ? 'bg-emerald-500' : 'bg-red-500'
                  }`}
                >
                  {isCorrect ? '✓' : '✗'}
                </span>
                <div>
                  <span className='text-[10px] uppercase tracking-wider font-bold text-zinc-400 dark:text-zinc-500'>
                    Pregunta {qIndex + 1}
                  </span>
                  <h5 className='text-sm font-bold text-zinc-900 dark:text-white mt-0.5 leading-snug'>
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
                    badge = <span className='text-emerald-600 dark:text-emerald-400 text-[10px] font-bold shrink-0'>✓ Correcta</span>
                  } else if (isUserSelected) {
                    optClass += 'border-red-400 bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-300 font-semibold'
                    badge = <span className='text-red-500 dark:text-red-400 text-[10px] font-bold shrink-0'>Tu respuesta</span>
                  } else {
                    optClass += 'border-zinc-100 dark:border-zinc-800 text-zinc-400 dark:text-zinc-500 opacity-60'
                  }

                  return (
                    <div key={option} className={optClass}>
                      <span className='flex items-center gap-2'>
                        <span className='font-bold text-zinc-400 dark:text-zinc-600 text-[10px]'>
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
    </m.div>
  )
}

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

  const quizId = useMemo(
    () => questions?.[0]?.question ?? null,
    [questions]
  )

  useEffect(() => {
    resetQuiz()
  }, [quizId, resetQuiz])

  if (!questions || questions.length === 0) return null

  const currentQuestion = questions[currentQuestionIndex] || questions[0]
  const showResult = selectedOption !== null
  const isCorrectAnswer = showResult && selectedOption === currentQuestion.answer

  const handleOptionClick = (index: number) => {
    if (selectedOption !== null) return
    setSelectedOption(index)
    setAnswer(currentQuestionIndex, index, currentQuestion.answer)
  }

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      nextQuestion()
    } else {
      finishQuiz()
    }
  }

  if (isFinished) {
    return (
      <LazyMotion features={domAnimation}>
        <div className='space-y-6'>
          <ScoreScreen questions={questions} score={score} resetQuiz={resetQuiz} />
          <ReviewSection questions={questions} userAnswers={userAnswers} />
        </div>
      </LazyMotion>
    )
  }

  return (
    <LazyMotion features={domAnimation}>
      <div className='bg-white dark:bg-zinc-900 rounded-2xl border-2 border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden'>
        {/* Progress Header */}
        <div className='px-4 sm:px-6 pt-4 sm:pt-5 pb-3 sm:pb-4 border-b border-zinc-100 dark:border-zinc-800'>
          <div className='flex items-center justify-between mb-2 sm:mb-3 gap-2'>
            <span className='text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide'>
              Pregunta {currentQuestionIndex + 1} de {questions.length}
            </span>
            <div className='flex items-center gap-2 sm:gap-3'>
              <span className='text-xs font-bold text-emerald-600 dark:text-emerald-400'>
                Puntos: {score}
              </span>
              <span className='text-xs font-bold text-indigo-600 dark:text-indigo-400'>
                {Math.round(((currentQuestionIndex) / questions.length) * 100)}%
              </span>
            </div>
          </div>

          <div className='flex items-center gap-1.5'>
            {questions.map((q) => (
              <div
                key={q.question}
                className={`quiz-step-dot ${
                  questions.indexOf(q) < currentQuestionIndex
                    ? 'quiz-step-dot-done'
                    : questions.indexOf(q) === currentQuestionIndex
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
            <m.div
              key={currentQuestionIndex}
              initial={{ x: 10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -10, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <p className='text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100 mb-4 sm:mb-5 leading-snug'>
                {currentQuestion.question}
              </p>

              <div className='space-y-2 sm:space-y-2.5 mb-4 sm:mb-5'>
                {currentQuestion.options.map((option, index) => {
                  const isSelected = selectedOption === index
                  const isCorrect = index === currentQuestion.answer

                  let btnClass = 'w-full p-3 sm:p-3.5 text-left rounded-xl border-2 transition-all flex items-center gap-2 sm:gap-3 group '

                  if (!showResult) {
                    btnClass += 'border-zinc-200 dark:border-zinc-800 hover:border-indigo-400 dark:hover:border-indigo-600 bg-white dark:bg-zinc-950 cursor-pointer'
                  } else if (isCorrect) {
                    btnClass += 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-200 font-bold cursor-default'
                  } else if (isSelected) {
                    btnClass += 'border-red-500 bg-red-50 dark:bg-red-950/20 text-red-800 dark:text-red-200 font-bold cursor-default'
                  } else {
                    btnClass += 'border-zinc-100 dark:border-zinc-900 opacity-50 bg-white dark:bg-zinc-950 cursor-default'
                  }

                  return (
                    <button
                      key={option}
                      onClick={() => handleOptionClick(index)}
                      disabled={showResult}
                      className={btnClass}
                      aria-pressed={isSelected}
                    >
                      <span className={`flex-shrink-0 size-7 rounded-lg flex items-center justify-center text-xs font-bold transition-colors ${
                        !showResult
                          ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 group-hover:bg-indigo-100 dark:group-hover:bg-indigo-900/40 group-hover:text-indigo-700 dark:group-hover:text-indigo-300'
                          : isCorrect
                            ? 'bg-emerald-200 dark:bg-emerald-800 text-emerald-800 dark:text-emerald-200'
                            : isSelected
                              ? 'bg-red-200 dark:bg-red-800 text-red-800 dark:text-red-200'
                              : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-400'
                      }`}
                      >
                        {showResult && isCorrect ? '✓' : showResult && isSelected ? '✗' : OPTION_LETTERS[index]}
                      </span>
                      <span className='text-xs sm:text-sm font-medium leading-snug'>{option}</span>
                    </button>
                  )
                })}
              </div>

              <AnimatePresence>
                {showResult && (
                  <m.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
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
                    </p>
                  </m.div>
                )}
              </AnimatePresence>

              {showResult && (
                <div className='flex justify-end'>
                  <button
                    onClick={handleNext}
                    className='px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm transition-all shadow-md hover:shadow-lg active:scale-95'
                  >
                    {currentQuestionIndex < questions.length - 1 ? 'Siguiente →' : 'Ver resultados 🏆'}
                  </button>
                </div>
              )}
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </LazyMotion>
  )
}
