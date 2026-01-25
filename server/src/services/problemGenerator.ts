import type { Problem } from "@shared/types";

type ProblemTemplate = () => { expression: string; answer: number };

const templates: ProblemTemplate[] = [
  // x + a = b (addition)
  () => {
    const answer = Math.floor(Math.random() * 20) + 1;
    const a = Math.floor(Math.random() * 15) + 1;
    const b = answer + a;
    return { expression: `x + ${a} = ${b}`, answer };
  },

  // x - a = b (subtraction)
  () => {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 15) + 1;
    const answer = a + b;
    return { expression: `x - ${a} = ${b}`, answer };
  },

  // a + x = b (addition, x on right)
  () => {
    const answer = Math.floor(Math.random() * 20) + 1;
    const a = Math.floor(Math.random() * 15) + 1;
    const b = a + answer;
    return { expression: `${a} + x = ${b}`, answer };
  },

  // ax = b (simple multiplication)
  () => {
    const a = Math.floor(Math.random() * 9) + 2; // 2-10
    const answer = Math.floor(Math.random() * 10) + 1; // 1-10
    const b = a * answer;
    return { expression: `${a}x = ${b}`, answer };
  },

  // ax + b = c (two-step)
  () => {
    const a = Math.floor(Math.random() * 4) + 2; // 2-5
    const answer = Math.floor(Math.random() * 8) + 1; // 1-8
    const b = Math.floor(Math.random() * 10) + 1;
    const c = a * answer + b;
    return { expression: `${a}x + ${b} = ${c}`, answer };
  },

  // ax - b = c (two-step subtraction)
  () => {
    const a = Math.floor(Math.random() * 4) + 2; // 2-5
    const answer = Math.floor(Math.random() * 8) + 2; // 2-9
    const b = Math.floor(Math.random() * 8) + 1;
    const c = a * answer - b;
    return { expression: `${a}x - ${b} = ${c}`, answer };
  },
];

// In-memory store for current problems (keyed by ID)
const problemStore = new Map<string, Problem>();

export function generateProblem(): Problem {
  const template = templates[Math.floor(Math.random() * templates.length)];
  const { expression, answer } = template();
  const id = crypto.randomUUID();

  const problem: Problem = { id, expression, answer };
  problemStore.set(id, problem);

  return problem;
}

export function getProblem(id: string): Problem | undefined {
  return problemStore.get(id);
}

export function checkAnswer(id: string, userAnswer: number): boolean | null {
  const problem = problemStore.get(id);
  if (!problem) return null;
  return problem.answer === userAnswer;
}
