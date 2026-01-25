interface ScoreDisplayProps {
  correct: number;
  incorrect: number;
}

export function ScoreDisplay({ correct, incorrect }: ScoreDisplayProps) {
  return (
    <div className="score-display">
      <span className="score-correct">{correct}</span>
      <span className="score-separator">|</span>
      <span className="score-incorrect">{incorrect}</span>
    </div>
  );
}
