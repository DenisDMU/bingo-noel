import { describe, expect, it } from "vitest";
import { QUESTIONS } from "../../data/questions.js";
import { QUESTIONS_PER_GAME, createGame, verdict } from "./quiz.js";

describe("questions", () => {
  it("en a assez pour une partie", () => {
    expect(QUESTIONS.length).toBeGreaterThanOrEqual(QUESTIONS_PER_GAME);
  });

  it.each(QUESTIONS.map((q) => [q.question, q]))("« %s » a 4 réponses distinctes et une explication", (_label, q) => {
    expect(q.answers).toHaveLength(4);
    expect(new Set(q.answers).size).toBe(4);
    expect(q.explanation.length).toBeGreaterThan(0);
  });
});

describe("createGame", () => {
  it("tire des questions différentes avec une seule bonne réponse chacune", () => {
    const game = createGame(QUESTIONS);
    expect(game).toHaveLength(QUESTIONS_PER_GAME);
    expect(new Set(game.map((q) => q.question)).size).toBe(QUESTIONS_PER_GAME);
    for (const q of game) expect(q.choices.filter((c) => c.correct)).toHaveLength(1);
  });

  it("garde la bonne réponse après le mélange", () => {
    const [q] = createGame([QUESTIONS[0]], 1);
    expect(q.choices.find((c) => c.correct).text).toBe(QUESTIONS[0].answers[0]);
  });
});

describe("verdict", () => {
  it.each([
    [10, "🏆", "big"],
    [7, "🎅", "big"],
    [5, "🦌", "small"],
    [2, "☃️", null],
  ])("score %i → %s", (score, emoji, party) => {
    expect(verdict(score)).toMatchObject({ emoji, party });
  });
});
