import { useEffect, useState } from "react";

/**
 * Bouton « Installer l'app », affiché seulement quand le navigateur propose
 * l'installation (Chrome sur Android, Edge, Chrome ordinateur).
 */
export function InstallButton() {
  const [prompt, setPrompt] = useState(null);

  useEffect(() => {
    const onPrompt = (event) => {
      event.preventDefault();
      setPrompt(event);
    };
    const onInstalled = () => setPrompt(null);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (!prompt) return null;

  return (
    <button
      className="pill red install"
      type="button"
      onClick={() => {
        prompt.prompt();
        prompt.userChoice.finally(() => setPrompt(null));
      }}
    >
      📲 Installer l’app sur le téléphone
    </button>
  );
}
