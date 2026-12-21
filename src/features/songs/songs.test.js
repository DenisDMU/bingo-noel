import { describe, expect, it } from "vitest";
import { SONGS } from "../../data/songs.js";
import { filterSongs, listenLinks } from "./songs.js";

describe("chants", () => {
  it("a des chants en français et en anglais, sans doublon", () => {
    expect(filterSongs(SONGS, "fr").length).toBeGreaterThan(0);
    expect(filterSongs(SONGS, "en").length).toBeGreaterThan(0);
    expect(filterSongs(SONGS, "all")).toHaveLength(SONGS.length);
    expect(new Set(SONGS.map((s) => s.title)).size).toBe(SONGS.length);
  });

  it("construit des liens YouTube et Spotify encodés", () => {
    const links = listenLinks({ title: "Last Christmas", artist: "Wham!" });
    expect(links.youtube).toBe("https://www.youtube.com/results?search_query=Last%20Christmas%20Wham!");
    expect(links.spotify).toBe("https://open.spotify.com/search/Last%20Christmas%20Wham!");
  });

  it("cherche « chant de Noël » pour les chants traditionnels", () => {
    expect(listenLinks({ title: "Douce nuit", artist: "Traditionnel" }).youtube).toContain("Douce%20nuit%20chant%20de%20No%C3%ABl");
  });
});
