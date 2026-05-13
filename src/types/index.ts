export type Category =
  | "music"
  | "sport_and_leisure"
  | "film_and_tv"
  | "arts_and_literature"
  | "history"
  | "society_and_culture"
  | "science"
  | "geography"
  | "food_and_drink"
  | "general_knowledge";

export type Difficulty = "easy" | "medium" | "hard";

export interface Question {
  category: Category;
  id: string;
  difficulty: Difficulty;
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
}

export interface QuizState {
  screen: "category" | "difficulty" | "quiz" | "results";
  category: Category | null;
  difficulty: Difficulty | null;
  questions: Question[];
  currentQuestionIndex: number;
  score: number;
  selectedAnswers: string[];
  loading: boolean;
}
