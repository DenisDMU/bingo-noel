import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { buzz, prefersReducedMotion } from "../lib/haptics.js";
import { createParticleEngine } from "./particleEngine.js";
import { Sleigh } from "./Sleigh.jsx";
import { Toast } from "./Toast.jsx";
import { WinCard } from "./WinCard.jsx";
import { FxContext } from "./fxContext.js";
import "./effects.css";

/**
 * Fournit les effets de fête à toute l'app : confettis, neige, traîneau,
 * bandeau (toast), vibration et carte de victoire.
 */
export function FxProvider({ children }) {
  const canvasRef = useRef(null);
  const sleighRef = useRef(null);
  const engineRef = useRef(null);
  const toastTimer = useRef(0);
  const [toast, setToast] = useState({ text: "", visible: false });
  const [win, setWin] = useState(null);

  // Effet de mise en page : le moteur existe avant les effets des pages,
  // qui peuvent donc s'en servir dès leur premier affichage.
  useLayoutEffect(() => {
    const engine = createParticleEngine({
      canvas: canvasRef.current,
      sleigh: sleighRef.current,
      reducedMotion: prefersReducedMotion(),
    });
    engineRef.current = engine;
    return () => engine.destroy();
  }, []);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const showToast = useCallback((text, ms = 2600) => {
    clearTimeout(toastTimer.current);
    setToast({ text, visible: true });
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), ms);
  }, []);

  const closeWin = useCallback(() => setWin(null), []);

  const api = useMemo(
    () => ({
      confetti: (count, x, y) => engineRef.current?.confetti(count, x, y),
      sleigh: () => engineRef.current?.sleigh(),
      snow: (ms) => engineRef.current?.snow(ms),
      setAmbientSnow: (rate) => engineRef.current?.setAmbientSnow(rate),
      isSleighFlying: () => engineRef.current?.isSleighFlying() ?? false,
      toast: showToast,
      buzz,
      showWin: setWin,
    }),
    [showToast],
  );

  return (
    <FxContext.Provider value={api}>
      {children}
      <WinCard win={win} onClose={closeWin} />
      <canvas ref={canvasRef} className="fx" aria-hidden="true" />
      <Toast text={toast.text} visible={toast.visible} />
      <Sleigh ref={sleighRef} />
    </FxContext.Provider>
  );
}

