// Préparation des tests de composants (Vitest + jsdom + Testing Library).
import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.restoreAllMocks();
});

// jsdom ne connaît pas encore tout ce qu'un navigateur sait faire : on complète.
if (!HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function close() {
    if (!this.hasAttribute("open")) return;
    this.removeAttribute("open");
    this.dispatchEvent(new Event("close"));
  };
}

window.matchMedia ??= (query) => ({
  matches: false,
  media: query,
  addEventListener() {},
  removeEventListener() {},
  addListener() {},
  removeListener() {},
});

window.scrollTo = () => {};
Element.prototype.scrollIntoView = () => {};

// Canvas factice : le moteur de particules peut tourner sans rien dessiner.
const noop = () => {};
const fakeContext = new Proxy({}, { get: () => noop });
HTMLCanvasElement.prototype.getContext = () => fakeContext;
