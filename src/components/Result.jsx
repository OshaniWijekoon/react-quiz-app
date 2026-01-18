function Result({ score, total, restartQuiz }) {
  return (
    <div className="result">
      <h2>Quiz Completed 🎉</h2>
      <p>
        Your Score: <strong>{score}</strong> / {total}
      </p>
      <button className="restart-btn" onClick={restartQuiz}>
        Restart Quiz
      </button>
    </div>
  );
}

export default Result;
