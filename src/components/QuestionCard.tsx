interface Props {
  question: string;
  answers: string[];
  onAnswer: (answer: string) => void;
}

const QuestionCard = ({
  question,
  answers,
  onAnswer,
}: Props) => {
  return (
    <div className="bg-white/10 border border-white/20 backdrop-blur-lg rounded-3xl p-8">
      <h2 className="text-2xl text-white font-bold mb-8 text-center">
        {question}
      </h2>

      <div className="grid grid-cols-1 gap-4">
        {answers.map((answer) => (
          <button
            key={answer}
            onClick={() => onAnswer(answer)}
            className="bg-slate-800 hover:bg-purple-700 text-white p-4 rounded-xl transition-all"
          >
            {answer}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;