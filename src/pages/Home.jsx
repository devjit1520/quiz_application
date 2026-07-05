import CategoryCard from "../components/quiz/CategoryCard";
import { questions } from "../data/questions";
import { motion } from "framer-motion";

function Home({ startQuiz }) {
  return (
    <div
      className="
      min-h-screen
      bg-gradient-to-br
     bg-gray-100
    text-gray-900
    dark:bg-slate-950
    dark:text-white
      mt-3
      px-6
      py-16
      "
    >
     <div
  className="
  bg-white
  dark:bg-slate-800
  p-8
  rounded-3xl
  shadow-lg
  "
>

        <h1
          className="
          text-5xl
          font-bold
          text-center
          mb-4
          "
        >
          Quiz <span className="text-blue-700"> Master</span>
        </h1>

        <p
          className="
          text-center
          text-slate-400
          mb-16
          "
        >
          Test your programming knowledge
        </p>

        <motion.div
        initial={{
          opacity: 0,
          y: 50,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.8,
        }}
        className="
        
        grid
        md:grid-cols-3
        gap-8
      "
      >
          {questions.map((item, index) => (
            <CategoryCard
              key={index}
              title={item.category}
              difficulty={item.difficulty}
              onClick={() =>
                startQuiz(item)
              }
            />
          ))}
        </motion.div>

      </div>
    </div>
  );
}

export default Home;