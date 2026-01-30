import type { Problem, Difficulty } from "@shared/types";

type ProblemTemplate = () => { expression: string; answer: number };

// Easy: Multiplication problems (ax = b)
const easyTemplates: ProblemTemplate[] = [
  // ax = b (multiplication)
  () => {
    const a = Math.floor(Math.random() * 7) + 2; // 2-8
    const answer = Math.floor(Math.random() * 11) + 2; // 2-12
    const b = a * answer;
    return { expression: `${a}x = ${b}`, answer };
  },
];

// Medium: Two-step problems (ax + b = c, ax - b = c)
const mediumTemplates: ProblemTemplate[] = [
  // ax + b = c (two-step)
  () => {
    const a = Math.floor(Math.random() * 5) + 2; // 2-6
    const answer = Math.floor(Math.random() * 11) + 2; // 2-12
    const b = Math.floor(Math.random() * 14) + 2; // 2-15
    const c = a * answer + b;
    return { expression: `${a}x + ${b} = ${c}`, answer };
  },
  // ax - b = c (two-step subtraction)
  () => {
    const a = Math.floor(Math.random() * 5) + 2; // 2-6
    const answer = Math.floor(Math.random() * 10) + 3; // 3-12
    const b = Math.floor(Math.random() * 11) + 2; // 2-12
    const c = a * answer - b;
    return { expression: `${a}x - ${b} = ${c}`, answer };
  },
];

// Hard: Variables on both sides (ax + b = cx + d)
const hardTemplates: ProblemTemplate[] = [
  // ax + b = cx + d (variables on both sides, a > c)
  () => {
    const answer = Math.floor(Math.random() * 10) + 2; // 2-11
    const a = Math.floor(Math.random() * 4) + 3; // 3-6 (left coefficient)
    const c = Math.floor(Math.random() * (a - 1)) + 1; // 1 to (a-1), ensures a > c
    const b = Math.floor(Math.random() * 10) + 1; // 1-10
    const d = (a - c) * answer + b; // solve: ax + b = cx + d → (a-c)x = d - b
    return { expression: `${a}x + ${b} = ${c}x + ${d}`, answer };
  },
  // ax + b = x + d (simplified: one side has coefficient 1)
  () => {
    const answer = Math.floor(Math.random() * 8) + 2; // 2-9
    const a = Math.floor(Math.random() * 4) + 2; // 2-5
    const b = Math.floor(Math.random() * 8) + 1; // 1-8
    const d = (a - 1) * answer + b; // solve: ax + b = x + d → (a-1)x = d - b
    return { expression: `${a}x + ${b} = x + ${d}`, answer };
  },
];

// Templates specific to each difficulty (for weighted selection)
const primaryTemplates: Record<Difficulty, ProblemTemplate[]> = {
  easy: easyTemplates,
  medium: mediumTemplates,
  hard: hardTemplates,
};

// Easier templates to mix in occasionally for variety
const easierTemplates: Record<Difficulty, ProblemTemplate[]> = {
  easy: [],
  medium: easyTemplates,
  hard: [...easyTemplates, ...mediumTemplates],
};

// In-memory store for current problems (keyed by ID)
const problemStore = new Map<string, Problem>();

export function generateProblem(difficulty: Difficulty = "easy"): Problem {
  // 70% chance to use primary difficulty templates, 30% chance to mix in easier ones
  const useEasier = easierTemplates[difficulty].length > 0 && Math.random() < 0.3;
  const templates = useEasier ? easierTemplates[difficulty] : primaryTemplates[difficulty];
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
