import { useState, useEffect, useCallback } from "react";
import type { ProblemResponse, CheckAnswerResponse, Difficulty } from "@shared/types";
import { ProblemDisplay } from "./ProblemDisplay";
import { AnswerInput } from "./AnswerInput";
import { FeedbackDisplay } from "./FeedbackDisplay";
import { GameControls } from "./GameControls";
import { RatCharacter, RatMood } from "./RatCharacter";
import { ScoreDisplay } from "./ScoreDisplay";
import { DifficultyBadge } from "./DifficultyBadge";

type GameState = "loading" | "presenting" | "correct" | "incorrect" | "revealed";

interface GameScreenProps {
  difficulty: Difficulty;
}

export function GameScreen({ difficulty }: GameScreenProps) {
  const [gameState, setGameState] = useState<GameState>("loading");
  const [problem, setProblem] = useState<ProblemResponse | null>(null);
  const [correctAnswer, setCorrectAnswer] = useState<number | undefined>();
  const [clearTrigger, setClearTrigger] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [score, setScore] = useState({ correct: 0, incorrect: 0 });

  const fetchProblem = useCallback(async () => {
    setGameState("loading");
    setCorrectAnswer(undefined);
    setError(null);

    try {
      const response = await fetch(`/api/problems/next?difficulty=${difficulty}`);
      if (!response.ok) {
        throw new Error("Failed to fetch problem");
      }
      const data: ProblemResponse = await response.json();
      setProblem(data);
      setGameState("presenting");
      setClearTrigger((t) => t + 1);
    } catch (err) {
      setError("Could not load problem. Please try again.");
      setGameState("presenting");
    }
  }, [difficulty]);

  useEffect(() => {
    fetchProblem();
  }, [fetchProblem]);

  const handleSubmitAnswer = async (answer: number) => {
    if (!problem) return;

    try {
      const response = await fetch(`/api/problems/${problem.id}/check`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answer }),
      });

      const data: CheckAnswerResponse = await response.json();

      if (data.correct) {
        setGameState("correct");
        setScore((prev) => ({ ...prev, correct: prev.correct + 1 }));
      } else {
        setCorrectAnswer(data.correctAnswer);
        setGameState("incorrect");
      }
    } catch (err) {
      setError("Could not check answer. Please try again.");
    }
  };

  const handleRetry = () => {
    setGameState("presenting");
    setClearTrigger((t) => t + 1);
  };

  const handleReveal = () => {
    setGameState("revealed");
    setScore((prev) => ({ ...prev, incorrect: prev.incorrect + 1 }));
  };

  const handleNext = () => {
    fetchProblem();
  };

  const getRatMood = (): RatMood => {
    switch (gameState) {
      case "correct":
        return "happy";
      case "incorrect":
        return "encouraging";
      default:
        return "neutral";
    }
  };

  const isAnswered = gameState === "correct" || gameState === "incorrect" || gameState === "revealed";

  return (
    <div className="game-screen">
      <header className="game-header">
        <h1>Algebrat</h1>
        <p className="subtitle">Learn algebra with your friendly rat teacher!</p>
        <DifficultyBadge difficulty={difficulty} />
        <ScoreDisplay correct={score.correct} incorrect={score.incorrect} />
      </header>

      <main className="game-main">
        <RatCharacter mood={getRatMood()} />

        {error && <div className="error-message">{error}</div>}

        {gameState === "loading" && (
          <div className="loading">Loading problem...</div>
        )}

        {problem && gameState !== "loading" && (
          <>
            <ProblemDisplay expression={problem.expression} />

            <AnswerInput
              onSubmit={handleSubmitAnswer}
              disabled={isAnswered}
              clearTrigger={clearTrigger}
            />

            <FeedbackDisplay
              isCorrect={gameState === "correct" ? true : gameState === "incorrect" || gameState === "revealed" ? false : null}
              correctAnswer={correctAnswer}
              showAnswer={gameState === "revealed"}
            />

            <GameControls
              showRetry={gameState === "incorrect"}
              showReveal={gameState === "incorrect"}
              showNext={gameState === "correct" || gameState === "revealed"}
              onRetry={handleRetry}
              onReveal={handleReveal}
              onNext={handleNext}
            />
          </>
        )}
      </main>
    </div>
  );
}
