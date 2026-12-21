import { screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SITUATIONS } from "../../data/situations.js";
import { renderWithFx } from "../../test/renderWithFx.jsx";
import { BingoPage } from "./BingoPage.jsx";
import { STORAGE_KEY } from "./bingo.js";

/** Démarre avec une grille 3×3 connue : les situations 0 à 8, dans l'ordre. */
function seedGrid(on = []) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ size: "3x3", cells: [0, 1, 2, 3, 4, 5, 6, 7, 8], on }));
}

const cell = (i) => screen.getByRole("button", { name: SITUATIONS[i] });

describe("<BingoPage />", () => {
  it("reprend la grille sauvegardée sur le téléphone", () => {
    seedGrid([4]);
    renderWithFx(<BingoPage />);
    expect(screen.getAllByRole("listitem")).toHaveLength(9);
    expect(cell(4)).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("🎁 1 / 9")).toBeInTheDocument();
  });

  it("coche une case, la sauvegarde et la décoche", async () => {
    seedGrid();
    const { user, fx } = renderWithFx(<BingoPage />);
    await user.click(cell(0));
    expect(cell(0)).toHaveAttribute("aria-pressed", "true");
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)).on).toEqual([0]);
    expect(fx.buzz).toHaveBeenCalled();

    await user.click(cell(0));
    expect(cell(0)).toHaveAttribute("aria-pressed", "false");
  });

  it("fête une ligne complète", async () => {
    seedGrid([0, 1]);
    const { user, fx } = renderWithFx(<BingoPage />);
    await user.click(cell(2));
    expect(screen.getByText("Bingo ! Une ligne complète.")).toBeInTheDocument();
    expect(fx.toast).toHaveBeenCalledWith("🎉 Bingo ! Ligne complète");
    expect(fx.confetti).toHaveBeenCalled();
    expect(fx.sleigh).toHaveBeenCalled();
  });

  it("fête une diagonale", async () => {
    seedGrid([0, 4]);
    const { user, fx } = renderWithFx(<BingoPage />);
    await user.click(cell(8));
    expect(fx.toast).toHaveBeenCalledWith("🎉 Bingo ! Diagonale complète");
  });

  it("affiche la carte de victoire quand la grille est complète", async () => {
    seedGrid([0, 1, 2, 3, 4, 5, 6, 7]);
    const { user, fx } = renderWithFx(<BingoPage />);
    await user.click(cell(8));
    expect(screen.getByText("Grille complète ! Tu as tout vu. 🎄")).toBeInTheDocument();
    await waitFor(() => expect(fx.showWin).toHaveBeenCalledWith(expect.objectContaining({ title: "Grille complète !" })), {
      timeout: 2500,
    });
  });

  it("demande confirmation avant d'effacer une grille commencée", async () => {
    seedGrid([0]);
    const { user } = renderWithFx(<BingoPage />);
    await user.click(screen.getByRole("button", { name: "🎲 Nouvelle grille" }));

    const dialog = screen.getByRole("dialog", { name: "Nouvelle grille ?" });
    await user.click(within(dialog).getByRole("button", { name: "Annuler" }));
    expect(cell(0)).toHaveAttribute("aria-pressed", "true");

    await user.click(screen.getByRole("button", { name: "🎲 Nouvelle grille" }));
    await user.click(within(screen.getByRole("dialog", { name: "Nouvelle grille ?" })).getByRole("button", { name: "C’est parti" }));
    expect(screen.getByText("🎁 0 / 9")).toBeInTheDocument();
  });

  it("change la taille de la grille depuis le bouton flocon", async () => {
    seedGrid();
    const { user } = renderWithFx(<BingoPage />);
    await user.click(screen.getByRole("button", { name: "Réglages : taille de la grille" }));
    await user.click(await screen.findByRole("radio", { name: /5×5/ }));
    await waitFor(() => expect(screen.getAllByRole("listitem")).toHaveLength(25));
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)).size).toBe("5x5");
  });
});
