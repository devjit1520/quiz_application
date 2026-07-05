function QuestionCard({
  question,
  selectedAnswer,
  setSelectedAnswer,
}) {
  return (
    <div
      className="
      bg-slate-800
      p-8
      rounded-3xl
      shadow-xl
      "
    >
      <h2
        className="
        text-2xl
        font-bold
        mb-8
        "
      >
        {question.question}
      </h2>

      <div className="space-y-4">

        {question.options.map((option) => (
          <button
            key={option}
            onClick={() =>
              setSelectedAnswer(option)
            }
            className={`
            w-full
            p-4
            rounded-2xl
            border
            transition
            duration-300

            ${
              selectedAnswer === option
                ? "bg-cyan-500 border-cyan-500"
                : "bg-slate-700 border-slate-600 hover:border-cyan-400"
            }
            `}
          >
            {option}
          </button>
        ))}

      </div>
    </div>
  );
}

export default QuestionCard;