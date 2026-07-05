function Timer({ timeLeft }) {
  return (
    <div
      className="
      bg-red-500/20
      border border-red-500
      px-5 py-2
      rounded-2xl
      font-bold
      "
    >
      ⏱ {timeLeft}s
    </div>
  );
}

export default Timer;