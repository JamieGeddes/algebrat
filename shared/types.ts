// Shared types between client and server

export type Difficulty = "easy" | "medium" | "hard" | "expert";

export interface Problem {
  id: string;
  expression: string;
  answer: number;
}

// Response sent to client (without the answer)
export interface ProblemResponse {
  id: string;
  expression: string;
}

export interface CheckAnswerRequest {
  answer: number;
}

export interface CheckAnswerResponse {
  correct: boolean;
  message: string;
  correctAnswer?: number;
}

export interface ProblemAttempt {
  problemId: string;
  userAnswer: number;
  correct: boolean;
  timestamp: number;
}

export interface HealthResponse {
  status: "ok";
  timestamp: number;
}
