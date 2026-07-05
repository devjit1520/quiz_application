import { useState } from "react";

import Home from "./pages/Home";
import Quiz from "./pages/Quiz";

import useTheme from "./hooks/useTheme";

import ThemeToggle from "./components/layout/ThemeToggle";
import Footer from "./components/layout/Footer";

function App() {
  const [selectedQuiz, setSelectedQuiz] = useState(null);

  const { darkMode, setDarkMode } = useTheme();

  return (
    <div
      className="
      min-h-screen
      flex
      flex-col
      bg-gray-100
      text-gray-900
      dark:bg-slate-950
      dark:text-white
      transition-all
      duration-300
      "
    >
      {/* Theme Toggle Button */}
      <div className="fixed top-5 right-5 z-50">
        <ThemeToggle
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
      </div>

      {/* Main Content */}
      <main className="flex-1">
        {selectedQuiz ? (
          <Quiz
            quiz={selectedQuiz}
            goHome={() => setSelectedQuiz(null)}
          />
        ) : (
          <Home
            startQuiz={setSelectedQuiz}
          />
        )}
      </main>

      {/* Footer (Only on Home Page) */}
      {!selectedQuiz && <Footer />}
    </div>
  );
}

export default App;