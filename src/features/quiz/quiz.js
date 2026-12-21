import { shuffle } from "../../lib/random.js";

export const QUESTIONS_PER_GAME = 10;

/** Prépare une partie : questions tirées au sort, réponses mélangées une fois pour toutes. */
export function createGame(questions, count = QUESTIONS_PER_GAME, random = Math.random) {
  return shuffle(questions, random)
    .slice(0, count)
    .map((q) => ({
      question: q.question,
      explanation: q.explanation,
      choices: shuffle(
        q.answers.map((text, i) => ({ text, correct: i === 0 })),
        random,
      ),
    }));
}

/** Verdict de fin de partie selon le score. */
export function verdict(score, total = QUESTIONS_PER_GAME) {
  const ratio = score / total;
  if (ratio >= 0.9) return { emoji: "🏆", text: "Incollable ! Tu pourrais écrire les téléfilms toi-même.", party: "big" };
  if (ratio >= 0.7) return { emoji: "🎅", text: "Très fort ! Le Père Noël est impressionné.", party: "big" };
  if (ratio >= 0.5) return { emoji: "🦌", text: "Pas mal du tout, encore un petit effort !", party: "small" };
  return { emoji: "☃️", text: "Le bonhomme de neige te conseille de réviser…", party: null };
}
