import type { Difficulty } from "@shared/types";

interface DifficultyBadgeProps {
  difficulty: Difficulty;
}

const difficultyInfo: Record<Difficulty, { emoji: string; label: string }> = {
  easy: { emoji: "🌱", label: "Easy" },
  medium: { emoji: "🌿", label: "Medium" },
  hard: { emoji: "🌳", label: "Hard" },
  expert: { emoji: "🏔️", label: "Expert" },
};

export function DifficultyBadge({ difficulty }: DifficultyBadgeProps) {
  const info = difficultyInfo[difficulty];

  return (
    <div className={`difficulty-badge difficulty-badge-${difficulty}`}>
      <span className="badge-emoji">{info.emoji}</span>
      <span className="badge-label">{info.label}</span>
    </div>
  );
}
