import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderWithFx } from "../../test/renderWithFx.jsx";
import { GamesPage } from "./GamesPage.jsx";
import { DRAWINGS, paintCells } from "./pixel/pixelArt.js";

const open = async (user, name) => {
  await user.click(screen.getByRole("button", { name: new RegExp(name) }));
  return screen.findByRole("button", { name: "← Jeux" });
};

describe("<GamesPage />", () => {
  it("propose les trois jeux et revient au menu", async () => {
    const { user } = renderWithFx(<GamesPage />);
    for (const name of ["Décore ton sapin", "Mots fléchés", "Pixel art"]) {
      expect(screen.getByRole("button", { name: new RegExp(name) })).toBeInTheDocument();
    }
    await open(user, "Mots fléchés");
    expect(screen.getByRole("grid", { name: "Grille de mots fléchés" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "← Jeux" }));
    expect(await screen.findByRole("button", { name: /Pixel art/ })).toBeInTheDocument();
  });

  it("mots fléchés : écrit une lettre, donne un indice et change de grille", async () => {
    const { user } = renderWithFx(<GamesPage />);
    await open(user, "Mots fléchés");
    const first = screen.getAllByRole("textbox")[0];
    await user.click(first);
    await user.keyboard("é");
    expect(first).toHaveValue("E");

    await user.click(screen.getByRole("button", { name: "💡 Une lettre" }));
    expect(screen.getAllByRole("textbox").some((i) => i.value)).toBe(true);

    await user.click(screen.getByRole("button", { name: "🎲 Nouvelle grille" }));
    await waitFor(() => expect(screen.getAllByRole("textbox").every((i) => i.value === "")).toBe(true));
  });

  it("pixel art : colorier toutes les cases révèle le dessin", async () => {
    const { user, fx } = renderWithFx(<GamesPage />);
    await open(user, "Pixel art");
    const drawing = DRAWINGS[0];
    const grid = screen.getByRole("img", { name: "Dessin mystère à colorier" });
    const palette = screen.getByRole("radiogroup", { name: "Couleur" });

    // On choisit chaque couleur puis on touche toutes ses cases.
    const codes = [...new Set(paintCells(drawing).map((c) => c.code))];
    for (const [n, code] of codes.entries()) {
      await user.click(within(palette).getAllByRole("radio")[n]);
      for (const cell of paintCells(drawing).filter((c) => c.code === code)) {
        const el = grid.querySelector(`[data-index="${cell.index}"]`);
        document.elementFromPoint = () => el;
        fireEvent.pointerDown(grid, { clientX: 1, clientY: 1 });
        fireEvent.pointerUp(grid);
      }
    }
    expect(await screen.findByRole("img", { name: drawing.name })).toBeInTheDocument();
    expect(fx.confetti).toHaveBeenCalled();
  });

  it("sapin : pose une décoration, change de sapin et annule", async () => {
    const { user } = renderWithFx(<GamesPage />);
    await open(user, "Décore ton sapin");
    const stage = screen.getByRole("application", { name: "Sapin à décorer" });
    stage.getBoundingClientRect = () => ({ left: 0, top: 0, width: 300, height: 400 });

    await user.click(screen.getByRole("radio", { name: "Étoile" }));
    fireEvent.click(stage, { clientX: 150, clientY: 100 });
    expect(within(stage).getByRole("img", { name: "Étoile" })).toBeInTheDocument();

    await user.click(screen.getByRole("radio", { name: "Rose" }));
    expect(within(stage).getByRole("img", { name: "Sapin rose" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "↩️ Annuler" }));
    await waitFor(() => expect(within(stage).queryByRole("img", { name: "Étoile" })).not.toBeInTheDocument());
  });
});
