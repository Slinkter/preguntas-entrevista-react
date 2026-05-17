import { create } from 'zustand'

interface QuizState {
  currentQuestionIndex: number;
  score: number;
  isFinished: boolean;
  userAnswers: number[];
  selectedOption: number | null;
  setAnswer: (questionIndex: number, answerIndex: number, correctAnswer: number) => void;
  setSelectedOption: (index: number | null) => void;
  nextQuestion: () => void;
  resetQuiz: () => void;
  finishQuiz: () => void;
}

export const useQuizStore = create<QuizState>((set) => ({
  currentQuestionIndex: 0,
  score: 0,
  isFinished: false,
  userAnswers: [],
  selectedOption: null,
  setAnswer: (questionIndex, answerIndex, correctAnswer) =>
    set((state) => {
      const newUserAnswers = [...state.userAnswers]
      newUserAnswers[questionIndex] = answerIndex
      const isCorrect = answerIndex === correctAnswer
      const wasAlreadyCorrect = state.userAnswers[questionIndex] === correctAnswer
      const scoreIncrement = isCorrect && !wasAlreadyCorrect ? 1 : 0
      return { userAnswers: newUserAnswers, score: state.score + scoreIncrement }
    }),
  setSelectedOption: (index) => set({ selectedOption: index }),
  nextQuestion: () =>
    set((state) => ({
      currentQuestionIndex: state.currentQuestionIndex + 1,
      selectedOption: null
    })),
  resetQuiz: () =>
    set({
      currentQuestionIndex: 0,
      score: 0,
      isFinished: false,
      userAnswers: [],
      selectedOption: null
    }),
  finishQuiz: () => set({ isFinished: true })
}))
