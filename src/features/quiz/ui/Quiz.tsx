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
      className='p-10 md:p-14 text-center bg-white dark:bg-zinc-900 rounded-3xl border-2 border-zinc-200 dark:border-zinc-800 shadow-xl'
    >
      <m.div
        animate={{ rotate: [0, 10, -10, 10, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 0.6, repeat: 1 }}
        className='text-7xl mb-6 select-none'
      >
        {emoji}
      </m.div>
      <h3 className='text-3xl font-bold text-zinc-900 dark:text-white mb-2'>
        ¡Quiz Completado!
      </h3>
      <p className='text-zinc-500 dark:text-zinc-400 mb-8 text-base'>{message}</p>
      <div className='inline-flex items-baseline gap-2 mb-10'>
        <span className='text-6xl font-bold text-indigo-600 dark:text-indigo-400'>{score}</span>
        <span className='text-2xl text-zinc-400 font-medium'>/ {questions.length}</span>
      </div>

      <div className='w-full h-4 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden mb-10 border border-zinc-200/50 dark:border-zinc-700/50'>
        <m.div
          className={`h-full rounded-full ${isPerfect ? 'bg-emerald-500' : isGood ? 'bg-indigo-500' : 'bg-amber-500'}`}
          initial={{ width: 0 }}
          animate={{ width: `${(score / questions.length) * 100}%` }}
          transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
        />
      </div>

      <button
        onClick={resetQuiz}
        className='px-10 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-base transition-all hover:shadow-lg shadow-indigo-500/20 active:scale-95'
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
      className='p-6 md:p-10 bg-zinc-50 dark:bg-zinc-900/50 rounded-3xl border border-zinc-200 dark:border-zinc-800'
    >
      <h4 className='text-xl font-bold text-zinc-900 dark:text-white mb-8 flex items-center gap-3'>
        <div className='size-8 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center shadow-sm'>
          <span>📝</span>
        </div>
        Revisión de respuestas
      </h4>

      <div className='space-y-6'>
        {questions.map((q, qIndex) => {
          const userAnswer = userAnswers[qIndex]
          const isCorrect = userAnswer === q.answer

          return (
            <div
              key={q.question}
              className={`p-6 rounded-2xl border-2 bg-white dark:bg-zinc-900 transition-all shadow-sm ${
                isCorrect
                  ? 'border-emerald-200 dark:border-emerald-900/30'
                  : 'border-red-200 dark:border-red-900/30'
              }`}
            >
              <div className='flex items-start gap-4 mb-6'>
                <span
                  className={`flex-shrink-0 size-8 rounded-xl flex items-center justify-center font-bold text-white text-sm shadow-sm ${
                    isCorrect ? 'bg-emerald-500' : 'bg-red-500'
                  }`}
                >
                  {isCorrect ? '✓' : '✗'}
                </span>
                <div className='space-y-1'>
                  <span className='text-[10px] uppercase tracking-[0.2em] font-black text-zinc-400 dark:text-zinc-500'>
                    Pregunta {qIndex + 1}
                  </span>
                  <h5 className='text-base font-bold text-zinc-900 dark:text-white leading-snug'>
                    {q.question}
                  </h5>
                </div>
              </div>

              <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
                {q.options.map((option, oIndex) => {
                  const isUserSelected = userAnswer === oIndex
                  const isCorrectOption = q.answer === oIndex

                  let optClass = 'p-3.5 rounded-xl border text-sm transition-all flex justify-between items-center gap-3 '
                  let badge: React.ReactNode = null

                  if (isCorrectOption) {
                    optClass += 'border-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 font-bold'
                    badge = <span className='text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-wider shrink-0'>✓ Correcta</span>
                  } else if (isUserSelected) {
                    optClass += 'border-red-400 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 font-bold'
                    badge = <span className='text-red-500 dark:text-red-400 text-[10px] font-black uppercase tracking-wider shrink-0'>Tu selección</span>
                  } else {
                    optClass += 'border-zinc-100 dark:border-zinc-800 text-zinc-400 dark:text-zinc-500 opacity-60'
                  }

                  return (
                    <div key={option} className={optClass}>
                      <span className='flex items-center gap-3'>
                        <span className='font-black text-zinc-300 dark:text-zinc-700 text-[10px]'>
                          {OPTION_LETTERS[oIndex]}
                        </span>
                        <span className='font-medium'>{option}</span>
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
