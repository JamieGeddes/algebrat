interface FeedbackDisplayProps {
  isCorrect: boolean | null;
  correctAnswer?: number;
  showAnswer: boolean;
}

export function FeedbackDisplay({
  isCorrect,
  correctAnswer,
  showAnswer,
}: FeedbackDisplayProps) {
  if (isCorrect === null && !showAnswer) {
    return null;
  }

  return (
    <div className={`feedback-display ${isCorrect ? "correct" : "incorrect"}`}>
      {isCorrect === true && (
        <div className="feedback-icon correct-icon">
          <svg viewBox="0 0 24 24" className="tick-icon">
            <path
              fill="currentColor"
              d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"
            />
          </svg>
        </div>
      )}
      {isCorrect === false && (
        <div className="feedback-icon incorrect-icon">
          <svg viewBox="0 0 24 24" className="cross-icon">
            <path
              fill="currentColor"
              d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"
            />
          </svg>
        </div>
      )}
      {showAnswer && correctAnswer !== undefined && (
        <div className="answer-reveal">
          The answer is: <strong>x = {correctAnswer}</strong>
        </div>
      )}
    </div>
  );
}
