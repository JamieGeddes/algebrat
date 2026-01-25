interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="start-screen">
      <h1>Algebrat</h1>
      <p className="subtitle">Learn algebra with your friendly rat teacher!</p>

      <img
        src="/algebrat_start.png"
        alt="Algebrat the friendly rat teacher"
        className="start-rat-image"
      />

      <button className="btn-start" onClick={onStart}>
        Start Learning
      </button>
    </div>
  );
}
