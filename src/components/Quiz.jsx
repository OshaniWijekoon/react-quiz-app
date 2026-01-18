import Question from "./Question";
import Options from "./Options";
import "../styles/Quiz.css";

function Quiz({ question, handleAnswer, questionNumber, totalQuestions }) {
  return (
    <div className="quiz">
      <p className="progress">
        Question {questionNumber} / {totalQuestions}
      </p>
      <Question text={question.question} />
      <Options options={question.options} handleAnswer={handleAnswer} />
    </div>
  );
}

export default Quiz;
