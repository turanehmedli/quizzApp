import { useLocation, useNavigate } from "react-router-dom";

const Result = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { score, total } = location.state;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4">
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-10 rounded-3xl text-center max-w-xl w-full">
        <h1 className="text-5xl text-white font-bold mb-6">
          Quiz Finished
        </h1>

        <p className="text-3xl text-white mb-8">
          {score} / {total}
        </p>

        <button
          onClick={() => navigate("/")}
          className="bg-purple-600 hover:bg-purple-700 transition-all px-8 py-4 rounded-xl text-white text-lg"
        >
          Play Again
        </button>
      </div>
    </div>
  );
};

export default Result;