import {
  FaReact,
  FaJs,
  FaHtml5,
} from "react-icons/fa";

function CategoryCard({
  title,
  difficulty,
  onClick,
}) {
  const icons = {
    React: <FaReact size={50} className="text-blue-600" />,
    JavaScript: <FaJs size={50}  className="text-yellow-400"/>,
    HTML: <FaHtml5 size={50}  className="text-red-700"/>,
  };

  return (
    <div
      onClick={onClick}
      className="
      cursor-pointer
      p-8
      rounded-3xl
      backdrop-blur-xl
      bg-white/10
      border border-white/10
      hover:scale-105
      hover:border-cyan-400
      transition-all
      duration-300
      "
    >
      <div className="mb-4">
        {icons[title]}
      </div>

      <h2 className="text-2xl font-bold">
        {title}
      </h2>

      <p className="mt-3 text-slate-300">
        {difficulty}
      </p>
    </div>
  );
}

export default CategoryCard;