export interface QuizQuestion {
  question: string;
  options: string[];
  answer: number;
}

export interface PostData {
  id: string;
  title: string;
  content: string;
  level: number;
  summary?: string;
  keyConcepts?: string[];
  quiz?: QuizQuestion[];
  prev?: { id: string; text: string } | null;
  next?: { id: string; text: string } | null;
}
