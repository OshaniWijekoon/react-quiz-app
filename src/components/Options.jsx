function Options({ options, handleAnswer }) {
  return (
    <div className="options">
      {options.map((option, index) => (
        <button
          key={index}
          className="option-btn"
          onClick={() => handleAnswer(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default Options;
