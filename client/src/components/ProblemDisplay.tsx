interface ProblemDisplayProps {
  expression: string;
}

export function ProblemDisplay({ expression }: ProblemDisplayProps) {
  return (
    <div className="problem-display">
      <span className="problem-text">{expression}</span>
    </div>
  );
}
