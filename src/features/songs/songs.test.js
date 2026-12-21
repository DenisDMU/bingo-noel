import { describe, expect, it } from "vitest";
import { SONGS } from "../../data/songs.js";
import { frequency, melodyDuration, parseMelody } from "./musicBox.js";
import { filterSongs, listenLink } from "./songs.js";

describe("chants", () => {
  it("a des chants en français et en anglais, sans doublon", () => {
    expect(filterSongs(SONGS, "fr").length).toBeGreaterThan(0);
    expect(filterSongs(SONGS, "en").length).toBeGreaterThan(0);
    expect(filterSongs(SONGS, "all")).toHaveLength(SONGS.length);
    expect(new Set(SONGS.map((s) => s.title)).size).toBe(SONGS.length);
  });

  it("n'a de paroles ou de mélodie que pour des chants d'avant 1900 (domaine public)", () => {
    for (const song of SONGS.filter((s) => s.lyrics || s.tune)) {
      expect(song.year === undefined || song.year < 1900, song.title).toBe(true);
    }
  });

  it("donne quelque chose à lire dans l'app pour chaque chanson : paroles ou histoire", () => {
    for (const song of SONGS) expect(Boolean(song.lyrics || song.story), song.title).toBe(true);
  });

  it("cherche le titre et l'interprète pour une chanson moderne", () => {
    expect(listenLink({ title: "Last Christmas", artist: "Wham!", year: 1984, lang: "en" })).toBe(
      "https://www.youtube.com/results?search_query=Last%20Christmas%20Wham!",
    );
  });

  it("cherche « chant de Noël » pour un chant ancien", () => {
    expect(listenLink({ title: "Douce nuit", artist: "Franz Gruber", year: 1818, lang: "fr" })).toContain(
      "Douce%20nuit%20chant%20de%20No%C3%ABl",
    );
  });
});

describe("boîte à musique", () => {
  it("calcule la fréquence des notes", () => {
    expect(frequency("A4")).toBeCloseTo(440);
    expect(frequency("C4")).toBeCloseTo(261.63, 1);
    expect(frequency("F#4")).toBeCloseTo(369.99, 1);
  });

  it.each(SONGS.filter((s) => s.tune).map((s) => [s.title, s.tune]))("la mélodie de « %s » est valide", (_title, tune) => {
    expect(parseMelody(tune.melody).length).toBeGreaterThan(10);
    const seconds = melodyDuration(tune.melody, tune.bpm);
    expect(seconds).toBeGreaterThan(5);
    expect(seconds).toBeLessThan(60);
  });

  it("refuse une note mal écrite", () => {
    expect(() => parseMelody("H4:1")).toThrow();
    expect(() => parseMelody("C4:0")).toThrow();
  });
});
