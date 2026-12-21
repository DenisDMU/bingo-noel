# 🎄 Bingo des téléfilms de Noël

Petite application web à installer sur son téléphone pour pimenter les soirées téléfilms de Noël : on coche les clichés dès qu'ils apparaissent à l'écran (le baiser sous la neige, la boulangerie menacée de fermeture, le retour dans la ville natale…).

**👉 [Ouvrir l'app](https://denisdmu.github.io/bingo-noel/)**

<p align="center"><img src="icons/icon-512.png" alt="Icône de l'app" width="160"></p>

## Fonctionnalités

- **🎄 Bingo** : grille de clichés tirés au hasard parmi 60 situations, avec 4 tailles au choix via le bouton ❄️ (3×3, 4×4, 4×6, 5×5). Lignes, colonnes et diagonales sont détectées automatiquement.
- **❓ Quiz** : 10 questions sur les traditions de Noël, tirées parmi 24, avec une explication après chaque réponse.
- **⏳ Jusqu'à Noël** : compte à rebours en direct jusqu'au 25 décembre.
- **Animations** : traîneau du Père Noël, neige, confettis et vibration à chaque bingo.
- **Comme une vraie app** : installable sur l'écran d'accueil, plein écran, fonctionne hors ligne, la partie en cours est sauvegardée.
- **Mode clair et sombre** selon le réglage du téléphone, et respect de l'option « réduire les animations ».

## Choix techniques

App volontairement simple : **un seul fichier HTML**, sans framework, sans dépendance et sans étape de build. Ça ne sert à rien de faire compliqué pour un petit projet comme ça.

- HTML, CSS et JavaScript natifs
- [PWA](https://developer.mozilla.org/fr/docs/Web/Progressive_web_apps) : un `manifest.webmanifest` pour l'installation et un service worker (`sw.js`) pour le hors-ligne
- Sauvegarde locale avec `localStorage` : aucune donnée n'est envoyée nulle part, il n'y a ni serveur ni compte
- Hébergement gratuit sur GitHub Pages

## Structure

```
.
├── index.html             # toute l'app (interface, styles, logique)
├── manifest.webmanifest   # nom, couleurs et icônes pour l'installation
├── sw.js                  # service worker : cache et mode hors ligne
└── icons/                 # icônes de l'app (192, 512, maskable, Apple)
```

## Installer l'app sur un téléphone

- **Android (Chrome)** : ouvrir le lien puis toucher « 📲 Installer l'app sur le téléphone », ou passer par le menu ⋮ → *Installer l'application*.
- **iPhone (Safari)** : bouton *Partager* → *Sur l'écran d'accueil*.

## Lancer en local

Le service worker a besoin d'un serveur HTTP, ouvrir le fichier directement ne suffit pas :

```bash
python -m http.server 8000
```

Puis ouvrir <http://localhost:8000>.

## Personnaliser

- **Les situations du bingo** : tableau `POOL` dans `index.html`
- **Les questions du quiz** : tableau `QUESTIONS` dans `index.html` (la bonne réponse est toujours la première, l'ordre est mélangé à l'affichage)
- **Les tailles de grille** : objet `SIZES` dans `index.html`

Après une modification, changer la valeur de `VERSION` en haut de `sw.js` (par exemple `bingo-noel-v6`) pour que les téléphones où l'app est déjà installée récupèrent bien les nouveaux fichiers.

---

Joyeux Noël ! 🎅
