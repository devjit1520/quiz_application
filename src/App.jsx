import { useState } from "react";

import Home from "./pages/Home";
import Quiz from "./pages/Quiz";

import Footer from "./components/layout/Footer";
import ThemeToggle from "./components/layout/ThemeToggle";
import QuizSetupModal from "./components/quiz/QuizSetupModal";

import useTheme from "./hooks/useTheme";

function App() {
  const [activeQuiz, setActiveQuiz] =
    useState(null);

  const [setupQuiz, setSetupQuiz] =
    useState(null);

  const [
    historyRefreshKey,
    setHistoryRefreshKey,
  ] = useState(0);

  const {
    darkMode,
    setDarkMode,
  } = useTheme();

  const handleSelectQuiz = (
    quiz,
  ) => {
    setSetupQuiz(quiz);
  };

  const handleStartQuiz = ({
    quiz,
    settings,
  }) => {
    setActiveQuiz({
      quiz,
      settings,
    });

    setSetupQuiz(null);
  };

  const handleCloseSetup = () => {
    setSetupQuiz(null);
  };

  const handleGoHome = () => {
    setActiveQuiz(null);

    setHistoryRefreshKey(
      (previous) => previous + 1,
    );
  };

  return (
    <div
      className="
        flex
        min-h-screen
        flex-col
        bg-slate-50
        text-slate-900
        transition-colors
        duration-300
        dark:bg-slate-950
        dark:text-white
      "
    >
      {/* Theme toggle */}
      <div className="fixed right-5 top-5 z-50">
        <ThemeToggle
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
      </div>

      {/* Main content */}
      <main className="flex-1">
        {activeQuiz ? (
          <Quiz
            quiz={activeQuiz.quiz}
            settings={
              activeQuiz.settings
            }
            goHome={handleGoHome}
          />
        ) : (
          <Home
            startQuiz={
              handleSelectQuiz
            }
            historyRefreshKey={
              historyRefreshKey
            }
          />
        )}
      </main>

      {/* Footer only on home page */}
      {!activeQuiz && <Footer />}

      {/* Quiz setup modal */}
      <QuizSetupModal
        quiz={setupQuiz}
        open={Boolean(setupQuiz)}
        onClose={
          handleCloseSetup
        }
        onStart={
          handleStartQuiz
        }
      />
    </div>
  );
}

export default App;