import { screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { QUESTIONS } from "../../data/questions.js";
import { renderWithFx } from "../../test/renderWithFx.jsx";
import { QuizPage } from "./QuizPage.jsx";

/** La bonne réponse de la question affichée (toujours la première dans les données). */
function rightAnswer() {
  const text = document.querySelector(".question").textContent;
  return QUESTIONS.find((q) => q.question === text).answers[0];
}
function wrongAnswer() {
  const text = document.querySelector(".question").textContent;
  return QUESTIONS.find((q) => q.question === text).answers[1];
}

describe("<QuizPage />", () => {
  it("valide une bonne réponse et fait monter le score", async () => {
    const { user, fx } = renderWithFx(<QuizPage />);
    expect(screen.getByText("Question 1 / 10")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: rightAnswer() }));
    expect(screen.getByText(/✅ Bravo !/)).toBeInTheDocument();
    expect(screen.getByText("⭐ 1")).toBeInTheDocument();
    expect(fx.confetti).toHaveBeenCalled();
  });

  it("montre la bonne réponse après une erreur", async () => {
    const { user } = renderWithFx(<QuizPage />);
    const good = rightAnswer();
    await user.click(screen.getByRole("button", { name: wrongAnswer() }));
    expect(screen.getByText(/❌ Raté !/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: good })).toHaveClass("good");
    expect(screen.getByText("⭐ 0")).toBeInTheDocument();
  });

  it("joue une partie entière, affiche le score et permet de rejouer", async () => {
    const { user, fx } = renderWithFx(<QuizPage />);
    for (let i = 0; i < 10; i++) {
      // Attendre la fin du glissement : une seule question affichée, la bonne.
      await screen.findByText(`Question ${i + 1} / 10`);
      await waitFor(() => expect(document.querySelectorAll(".question")).toHaveLength(1));
      await user.click(screen.getByRole("button", { name: rightAnswer() }));
      await user.click(screen.getByRole("button", { name: i < 9 ? "Question suivante →" : "Voir mon score" }));
    }
    expect(await screen.findByText("10 / 10")).toBeInTheDocument();
    expect(fx.toast).toHaveBeenCalledWith("🏆 Sans faute !", 2800);

    await user.click(screen.getByRole("button", { name: "Rejouer" }));
    expect(await screen.findByText("Question 1 / 10")).toBeInTheDocument();
  }, 20_000); // 10 questions avec leurs animations de transition
});
