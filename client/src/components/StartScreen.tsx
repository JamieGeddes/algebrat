import { useState } from "react";
import type { Difficulty } from "@shared/types";

interface StartScreenProps {
  onStart: (difficulty: Difficulty) => void;
}

const difficultyOptions: { value: Difficulty; emoji: string; label: string; description: string }[] = [
  { value: "easy", emoji: "🌱", label: "Easy", description: "Addition & Subtraction" },
  { value: "medium", emoji: "🌿", label: "Medium", description: "Plus Multiplication" },
  { value: "hard", emoji: "🌳", label: "Hard", description: "Two-Step Problems" },
  { value: "expert", emoji: "🏔️", label: "Expert", description: "Brackets & Division" },
];

export function StartScreen({ onStart }: StartScreenProps) {
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>("easy");

  return (
    <div className="start-screen">
      <h1>Algebrat</h1>
      <p className="subtitle">Learn algebra with your friendly rat teacher!</p>

      <img
        src="/algebrat_start.png"
        alt="Algebrat the friendly rat teacher"
        className="start-rat-image"
      />

      <div className="difficulty-selector">
        <p className="difficulty-label">Choose your level:</p>
        <div className="difficulty-buttons">
          {difficultyOptions.map((option) => (
            <button
              key={option.value}
              className={`difficulty-btn difficulty-${option.value} ${selectedDifficulty === option.value ? "selected" : ""}`}
              onClick={() => setSelectedDifficulty(option.value)}
            >
              <span className="difficulty-emoji">{option.emoji}</span>
              <span className="difficulty-name">{option.label}</span>
              <span className="difficulty-desc">{option.description}</span>
            </button>
          ))}
        </div>
      </div>

      <button className="btn-start" onClick={() => onStart(selectedDifficulty)}>
        Start Learning
      </button>
    </div>
  );
}
