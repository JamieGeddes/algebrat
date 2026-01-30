import { useState } from "react";
import type { Difficulty } from "@shared/types";
import { GameScreen } from "./components/GameScreen";
import { StartScreen } from "./components/StartScreen";

function App() {
  const [started, setStarted] = useState(false);
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");

  const handleStart = (selectedDifficulty: Difficulty) => {
    setDifficulty(selectedDifficulty);
    setStarted(true);
  };

  if (!started) {
    return <StartScreen onStart={handleStart} />;
  }

  return <GameScreen difficulty={difficulty} />;
}

export default App;
