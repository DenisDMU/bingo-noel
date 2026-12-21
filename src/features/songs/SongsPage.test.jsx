import { screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { renderWithFx } from "../../test/renderWithFx.jsx";
import { SongsPage } from "./SongsPage.jsx";

// Pas de son pendant les tests : on vérifie seulement que la lecture est lancée et arrêtée.
const stop = vi.fn();
vi.mock("./musicBox.js", () => ({ playMelody: vi.fn(() => stop) }));
const { playMelody } = await import("./musicBox.js");

const openSong = async (user, title) => {
  await user.click(screen.getByRole("button", { name: new RegExp(title) }));
  return screen.findByRole("dialog", { name: title });
};

describe("<SongsPage />", () => {
  it("filtre les chants par langue", async () => {
    const { user } = renderWithFx(<SongsPage />);
    expect(screen.getByText("Last Christmas")).toBeInTheDocument();

    await user.click(screen.getByRole("radio", { name: "🇫🇷 Français" }));
    await waitFor(() => expect(screen.queryByText("Last Christmas")).not.toBeInTheDocument());
    expect(screen.getByText("Petit Papa Noël")).toBeInTheDocument();
  });

  it("ouvre la page d'un chant du domaine public avec paroles et lecture", async () => {
    const { user } = renderWithFx(<SongsPage />);
    const page = await openSong(user, "Jingle Bells");

    expect(within(page).getByText(/Dashing through the snow/)).toBeInTheDocument();

    await user.click(within(page).getByRole("button", { name: "▶ Jouer la mélodie" }));
    expect(playMelody).toHaveBeenCalledWith(expect.objectContaining({ bpm: expect.any(Number) }), expect.any(Function));
    expect(within(page).getByRole("button", { name: "■ Stop" })).toHaveAttribute("aria-pressed", "true");

    await user.click(within(page).getByRole("button", { name: "■ Stop" }));
    expect(stop).toHaveBeenCalled();
    expect(within(page).getByRole("button", { name: "▶ Jouer la mélodie" })).toBeInTheDocument();
  });

  it("renvoie vers les paroles et l'écoute pour une chanson protégée", async () => {
    const { user } = renderWithFx(<SongsPage />);
    const page = await openSong(user, "All I Want for Christmas Is You");

    expect(within(page).getByText(/protégées par le droit d’auteur/)).toBeInTheDocument();
    expect(within(page).queryByRole("button", { name: /Jouer/ })).not.toBeInTheDocument();
    expect(within(page).getByRole("link", { name: "📖 Paroles" })).toHaveAttribute(
      "href",
      expect.stringContaining("google.com/search?q=paroles%20All%20I%20Want%20for%20Christmas%20Is%20You%20Mariah%20Carey"),
    );
    expect(within(page).getByRole("link", { name: "▶ YouTube" })).toHaveAttribute("target", "_blank");
  });

  it("revient à la liste avec le bouton retour", async () => {
    const { user } = renderWithFx(<SongsPage />);
    await openSong(user, "Deck the Halls");
    await user.click(screen.getByRole("button", { name: "← Chants" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });
});
