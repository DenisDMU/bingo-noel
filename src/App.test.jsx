import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { App } from "./App.jsx";
import { FxProvider } from "./effects/FxProvider.jsx";

describe("<App />", () => {
  it("passe d'un onglet à l'autre en gardant les pages en mémoire", async () => {
    const user = userEvent.setup();
    render(
      <FxProvider>
        <App />
      </FxProvider>,
    );

    const pages = {
      bingo: document.getElementById("tab-bingo"),
      quiz: document.getElementById("tab-quiz"),
      jeux: document.getElementById("tab-jeux"),
      chants: document.getElementById("tab-chants"),
      noel: document.getElementById("tab-noel"),
    };
    // On vérifie l'attribut `hidden` : l'opacité, elle, est animée en fondu.
    expect(pages.bingo).not.toHaveAttribute("hidden");
    expect(pages.quiz).toHaveAttribute("hidden");

    for (const [name, id] of [
      ["Quiz", "quiz"],
      ["Jeux", "jeux"],
      ["Chants", "chants"],
      ["Noël", "noel"],
      ["Bingo", "bingo"],
    ]) {
      await user.click(screen.getByRole("tab", { name: new RegExp(name) }));
      expect(screen.getByRole("tab", { name: new RegExp(name) })).toHaveAttribute("aria-selected", "true");
      for (const [other, page] of Object.entries(pages)) {
        if (other === id) expect(page).not.toHaveAttribute("hidden");
        else expect(page).toHaveAttribute("hidden");
      }
    }
  });
});
