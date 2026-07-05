function ProgressBar({ current, total }) {
  const progress = (current / total) * 100;

  return (
    <div className="w-full">

      <div className="flex justify-between mb-2">
        <span>
          Question {current} / {total}
        </span>

        <span>
          {Math.floor(progress)}%
        </span>
      </div>

      <div className="bg-slate-700 h-3 rounded-full">
        <div
          className="
          bg-cyan-400
          h-3
          rounded-full
          transition-all
          duration-500
          "
          style={{
            width: `${progress}%`,
          }}
        />
      </div>

    </div>
  );
}

export default ProgressBar;