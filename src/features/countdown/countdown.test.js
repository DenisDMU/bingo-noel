import { describe, expect, it } from "vitest";
import { countdown, pad } from "./countdown.js";

describe("countdown", () => {
  it("compte les jours et les dodos avant Noël", () => {
    const t = countdown(new Date(2026, 11, 21, 12, 0, 0));
    expect(t).toMatchObject({ days: 3, hours: 12, minutes: 0, seconds: 0, isChristmas: false });
    expect(t.title).toBe("Encore 4 dodos");
  });

  it("annonce le réveillon le 24", () => {
    expect(countdown(new Date(2026, 11, 24, 18)).title).toBe("C’est le réveillon ce soir !");
  });

  it("souhaite joyeux Noël le 25", () => {
    const t = countdown(new Date(2026, 11, 25, 9));
    expect(t.isChristmas).toBe(true);
    expect(t.days + t.hours + t.minutes + t.seconds).toBe(0);
  });

  it("passe au Noël suivant à partir du 26", () => {
    const t = countdown(new Date(2026, 11, 26, 0, 0, 1));
    expect(t.isChristmas).toBe(false);
    expect(t.days).toBe(363);
  });

  it("dit « plus qu'un dodo » la veille du réveillon", () => {
    expect(countdown(new Date(2026, 11, 23, 20)).title).toBe("Plus qu’un dodo !");
  });
});

describe("pad", () => {
  it("ajoute un zéro devant les nombres à un chiffre", () => {
    expect(pad(5)).toBe("05");
    expect(pad(42)).toBe("42");
  });
});
