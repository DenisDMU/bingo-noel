import { MotionConfig } from "motion/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.jsx";
import { FxProvider } from "./effects/FxProvider.jsx";
import { registerServiceWorker } from "./pwa/registerServiceWorker.js";
import "./styles/global.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Animations désactivées si le téléphone demande moins de mouvement */}
    <MotionConfig reducedMotion="user">
      <FxProvider>
        <App />
      </FxProvider>
    </MotionConfig>
  </StrictMode>,
);

if (import.meta.env.PROD) registerServiceWorker();
