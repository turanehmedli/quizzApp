import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import QuestionCard from "../components/QuestionCard";
import Lives from "../components/Lives";

interface Question {
  id: string;
  question: {
    text: string;
  };
  correctAnswer: string;
  incorrectAnswers: string[];
}

const Quiz = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);

  const navigate = useNavigate();

  const [params] = useSearchParams();

  const category = params.get("category");
  const difficulty = params.get("difficulty");

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await axios.get(
          `https://the-trivia-api.com/v2/questions?category=${category}&difficulties=${difficulty}`
        );


        setQuestions(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  const handleAnswer = (answer: string) => {
    const question = questions[currentQuestion];

    if (answer === question.correctAnswer) {
      setScore((prev) => prev + 1);
    } else {
      setLives((prev) => prev - 1);
    }

    const nextQuestion = currentQuestion + 1;

    if (nextQuestion >= questions.length || lives - 1 <= 0) {
      navigate("/result", {
        state: {
          score,
          total: questions.length,
        },
      });

      return;
    }

    setCurrentQuestion(nextQuestion);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white text-3xl">
        Loading...
      </div>
    );
  }

  const question = questions[currentQuestion];

  const answers = [
    question.correctAnswer,
    ...question.incorrectAnswers,
  ].sort(() => Math.random() - 0.5);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 px-4 py-10">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="text-white text-xl font-semibold">
            Score: {score}
          </div>

          <Lives lives={lives} />
        </div>

        <QuestionCard
          question={question.question.text}
          answers={answers}
          onAnswer={handleAnswer}
        />

        <div className="text-center text-white mt-8 text-lg">
          Question {currentQuestion + 1} / {questions.length}
        </div>
      </div>
    </div>
  );
};

export default Quiz;