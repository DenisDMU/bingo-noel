import { screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { renderWithFx } from "../../test/renderWithFx.jsx";
import { CountdownPage } from "./CountdownPage.jsx";

afterEach(() => vi.useRealTimers());

// On fige seulement la date : les animations continuent de tourner normalement.
const at = (date) => vi.useFakeTimers({ toFake: ["Date"], now: date });

describe("<CountdownPage />", () => {
  it("compte les dodos avant Noël", () => {
    at(new Date(2026, 11, 21, 12, 0, 0));
    renderWithFx(<CountdownPage />);
    expect(screen.getByText("Encore 4 dodos")).toBeInTheDocument();
    expect(screen.getByText("jours").previousSibling).toHaveTextContent("3");
  });

  it("souhaite joyeux Noël le 25, puis repart pour l'année suivante", () => {
    at(new Date(2026, 11, 25, 10));
    const { unmount } = renderWithFx(<CountdownPage />);
    expect(screen.getByText("🎅 Joyeux Noël ! 🎄")).toBeInTheDocument();
    unmount();

    at(new Date(2026, 11, 26, 10));
    renderWithFx(<CountdownPage />);
    expect(screen.getByText("Encore 364 dodos")).toBeInTheDocument();
  });

  it("appelle le Père Noël", async () => {
    const { user, fx } = renderWithFx(<CountdownPage />);
    await user.click(screen.getByRole("button", { name: "🦌 Appeler le Père Noël" }));
    expect(fx.sleigh).toHaveBeenCalled();
    expect(fx.toast).toHaveBeenCalledWith(expect.stringMatching(/^🦌 /));
  });
});
