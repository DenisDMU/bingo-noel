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

  it("raconte l'histoire d'une chanson protégée, avec un seul lien pour l'écouter", async () => {
    const { user } = renderWithFx(<SongsPage />);
    const page = await openSong(user, "All I Want for Christmas Is You");

    expect(within(page).getByRole("heading", { name: "📜 L’histoire de la chanson" })).toBeInTheDocument();
    expect(within(page).getByText(/Walter Afanasieff/)).toBeInTheDocument();
    expect(within(page).queryByRole("button", { name: /Jouer/ })).not.toBeInTheDocument();
    const links = within(page).getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute("href", expect.stringContaining("youtube.com/results?search_query=All%20I%20Want"));
  });

  it("revient à la liste avec le bouton retour", async () => {
    const { user } = renderWithFx(<SongsPage />);
    await openSong(user, "Deck the Halls");
    await user.click(screen.getByRole("button", { name: "← Chants" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });
});
