// Shared types between client and server

export interface Problem {
  id: string;
  expression: string;
  answer: number;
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
