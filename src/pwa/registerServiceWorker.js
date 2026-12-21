/**
 * Enregistre le service worker et garde l'app installée à jour :
 * - vérifie s'il y a une nouvelle version à chaque retour sur l'app ;
 * - quand une nouvelle version prend la main, recharge la page une fois
 *   pour l'afficher (la grille en cours est sauvegardée, rien n'est perdu).
 */
export function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;

  const hadController = Boolean(navigator.serviceWorker.controller);
  let reloading = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    // Première installation : pas besoin de recharger.
    if (!hadController || reloading) return;
    reloading = true;
    window.location.reload();
  });

  window.addEventListener("load", async () => {
    try {
      const registration = await navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" });
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") registration.update().catch(() => {});
      });
    } catch {
      /* hors ligne ou navigateur sans service worker : l'app marche quand même */
    }
  });
}
