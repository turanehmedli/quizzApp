import { useNavigate } from "react-router-dom";
import { useState } from "react";

const categories = [
  "music",
  "sport_and_leisure",
  "film_and_tv",
  "arts_and_literature",
  "history",
  "society_and_culture",
  "science",
  "geography",
  "food_and_drink",
  "general_knowledge",
];


const difficulties = ["easy", "medium", "hard"];

const Home = () => {
  const navigate = useNavigate();

  const [category, setCategory] = useState("music");
  const [difficulty, setDifficulty] = useState("easy");

  const startQuiz = () => {
    navigate(
      `/quiz?category=${category}&difficulty=${difficulty}`
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-xl bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-2xl">
        <h1 className="text-5xl font-bold text-white text-center mb-8">
          Quiz App
        </h1>

        <div className="mb-6">
          <label className="text-white mb-2 block text-lg">
            Category
          </label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full p-4 rounded-xl bg-slate-800 text-white outline-none"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-8">
          <label className="text-white mb-2 block text-lg">
            Difficulty
          </label>

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="w-full p-4 rounded-xl bg-slate-800 text-white outline-none"
          >
            {difficulties.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={startQuiz}
          className="w-full bg-purple-600 hover:bg-purple-700 transition-all text-white py-4 rounded-xl text-lg font-semibold"
        >
          Start Quiz
        </button>
      </div>
    </div>
  );
};

export default Home;