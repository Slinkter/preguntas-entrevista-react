import { create } from 'zustand'

interface QuizState {
  currentQuestionIndex: number;
  score: number;
  isFinished: boolean;
  userAnswers: number[];
  setAnswer: (questionIndex: number, answerIndex: number) => void;
  nextQuestion: () => void;
  resetQuiz: () => void;
  finishQuiz: () => void;
}

export const useQuizStore = create<QuizState>((set) => ({
  currentQuestionIndex: 0,
  score: 0,
  isFinished: false,
  userAnswers: [],
  setAnswer: (questionIndex, answerIndex) =>
    set((state) => ({
      userAnswers: [...state.userAnswers, answerIndex]
    })),
  nextQuestion: () =>
    set((state) => ({
      currentQuestionIndex: state.currentQuestionIndex + 1
    })),
  resetQuiz: () =>
    set({
      currentQuestionIndex: 0,
      score: 0,
      isFinished: false,
      userAnswers: []
    }),
  finishQuiz: () => set({ isFinished: true })
}))
