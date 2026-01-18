import React, { useState } from "react";
import Quiz from "./components/Quiz";
import Result from "./components/Result";
import questions from "./data/questions";
import "./styles/App.css";

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (selectedOption) => {
    if (selectedOption === questions[currentQuestion].answer) {
      setScore((prev) => prev + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
  };

  return (
    <div className="app">
      <div className="quiz-container">
        <h1 className="title">React Quiz App</h1>

        {showResult ? (
          <Result
            score={score}
            total={questions.length}
            restartQuiz={restartQuiz}
          />
        ) : (
          <Quiz
            question={questions[currentQuestion]}
            questionNumber={currentQuestion + 1}
            totalQuestions={questions.length}
            handleAnswer={handleAnswer}
          />
        )}
      </div>
    </div>
  );
}

export default App;
