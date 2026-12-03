import type { FastifyInstance } from "fastify";
import type {
  ProblemResponse,
  CheckAnswerRequest,
  CheckAnswerResponse,
  Difficulty,
} from "@shared/types";
import {
  generateProblem,
  getProblem,
  checkAnswer,
} from "../services/problemGenerator";

const validDifficulties: Difficulty[] = ["easy", "medium", "hard", "expert"];

export async function problemRoutes(fastify: FastifyInstance) {
  // Get a new random problem
  fastify.get<{ Querystring: { difficulty?: string }; Reply: ProblemResponse }>(
    "/api/problems/next",
    async (request) => {
      const { difficulty: rawDifficulty } = request.query;
      const difficulty: Difficulty = validDifficulties.includes(rawDifficulty as Difficulty)
        ? (rawDifficulty as Difficulty)
        : "easy";

      const problem = generateProblem(difficulty);
      // Don't send the answer to the client
      return {
        id: problem.id,
        expression: problem.expression,
      };
    }
  );

  // Check an answer
  fastify.post<{
    Params: { id: string };
    Body: CheckAnswerRequest;
    Reply: CheckAnswerResponse;
  }>("/api/problems/:id/check", async (request, reply) => {
    const { id } = request.params;
    const { answer } = request.body;

    const result = checkAnswer(id, answer);

    if (result === null) {
      reply.status(404);
      return { correct: false, message: "Problem not found" };
    }

    const problem = getProblem(id)!;

    if (result) {
      return { correct: true, message: "Correct! Great job!" };
    } else {
      return {
        correct: false,
        message: "Not quite. Try again!",
        correctAnswer: problem.answer,
      };
    }
  });
}
