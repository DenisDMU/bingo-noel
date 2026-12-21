import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import { FxContext } from "../effects/fxContext.js";

/** Effets factices : on vérifie qu'ils sont déclenchés sans rien animer. */
export function createFakeFx() {
  return {
    confetti: vi.fn(),
    sleigh: vi.fn(),
    snow: vi.fn(),
    setAmbientSnow: vi.fn(),
    isSleighFlying: vi.fn(() => false),
    toast: vi.fn(),
    buzz: vi.fn(),
    showWin: vi.fn(),
  };
}

/** Affiche un composant avec des effets factices et un utilisateur simulé. */
export function renderWithFx(ui) {
  const fx = createFakeFx();
  const user = userEvent.setup();
  const result = render(<FxContext.Provider value={fx}>{ui}</FxContext.Provider>);
  return { ...result, fx, user };
}
