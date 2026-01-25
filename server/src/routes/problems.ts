import type { FastifyInstance } from "fastify";
import type {
  ProblemResponse,
  CheckAnswerRequest,
  CheckAnswerResponse,
} from "@shared/types";
import {
  generateProblem,
  getProblem,
  checkAnswer,
} from "../services/problemGenerator";

export async function problemRoutes(fastify: FastifyInstance) {
  // Get a new random problem
  fastify.get<{ Reply: ProblemResponse }>(
    "/api/problems/next",
    async () => {
      const problem = generateProblem();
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
