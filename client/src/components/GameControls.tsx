interface GameControlsProps {
  showRetry: boolean;
  showReveal: boolean;
  showNext: boolean;
  onRetry: () => void;
  onReveal: () => void;
  onNext: () => void;
}

export function GameControls({
  showRetry,
  showReveal,
  showNext,
  onRetry,
  onReveal,
  onNext,
}: GameControlsProps) {
  return (
    <div className="game-controls">
      {showRetry && (
        <button className="btn-retry" onClick={onRetry}>
          Try Again
        </button>
      )}
      {showReveal && (
        <button className="btn-reveal" onClick={onReveal}>
          Show Answer
        </button>
      )}
      {showNext && (
        <button className="btn-next" onClick={onNext}>
          Next Problem
        </button>
      )}
    </div>
  );
}
