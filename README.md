# 🎄 Bingo des téléfilms de Noël

[![CI / Déploiement](https://github.com/DenisDMU/bingo-noel/actions/workflows/deploy.yml/badge.svg)](https://github.com/DenisDMU/bingo-noel/actions/workflows/deploy.yml)

Petite application web à installer sur son téléphone pour pimenter les soirées téléfilms de Noël : on coche les clichés dès qu'ils apparaissent à l'écran (le baiser sous la neige, la boulangerie menacée de fermeture, le retour dans la ville natale…).

**👉 [Ouvrir l'app](https://denisdmu.github.io/bingo-noel/)**

<p align="center"><img src="public/icons/icon-512.png" alt="Icône de l'app" width="160"></p>

## Fonctionnalités

- **🎄 Bingo** : grille de clichés tirés au hasard parmi 60 situations, 4 tailles au choix via le bouton ❄️ (3×3, 4×4, 4×6, 5×5). Lignes, colonnes et diagonales sont détectées automatiquement.
- **❓ Quiz** : 10 questions sur les traditions de Noël, tirées parmi 24, avec une explication après chaque réponse.
- **🎶 Chants** : les grands classiques de Noël en français et en anglais (de *Petit Papa Noël* à Mariah Carey), à écouter sur YouTube ou Spotify, avec un bouton 🎲 Surprise.
- **⏳ Jusqu'à Noël** : compte à rebours en direct jusqu'au 25 décembre.
- **Animations** : traîneau du Père Noël, neige, confettis, cases qui tombent comme des cadeaux, chiffres qui basculent, vibration à chaque bingo.
- **Comme une vraie app** : installable sur l'écran d'accueil, plein écran, hors ligne, partie sauvegardée, **mise à jour automatique** à chaque déploiement.
- **Mode clair et sombre** selon le téléphone, et respect de l'option « réduire les animations ».

## Stack

| | |
|---|---|
| Interface | [React 19](https://react.dev) |
| Animations | [Motion](https://motion.dev) pour l'interface, un moteur canvas maison pour la neige, les confettis et le traîneau |
| Build | [Vite](https://vite.dev) |
| Qualité | [ESLint](https://eslint.org), tests [Vitest](https://vitest.dev) |
| PWA | manifest + service worker généré au build |
| CI/CD | GitHub Actions → GitHub Pages |

Pas de backend, pas de compte, aucune donnée envoyée : tout est stocké sur le téléphone (`localStorage`).

## Architecture

Le code est découpé **par fonctionnalité**. Chaque fonctionnalité sépare sa logique pure (testée, sans React) de son affichage.

```
src/
├── main.jsx                  # point d'entrée
├── App.jsx                   # onglets et pages
├── components/               # composants partagés (feuille, onglets, fenêtres, décorations)
├── effects/                  # effets de fête : moteur de particules, traîneau, bandeau, carte de victoire
├── features/
│   ├── bingo/                # bingo.js (règles) · useBingo.js (état + sauvegarde) · composants
│   ├── quiz/                 # quiz.js (partie, verdict) · QuizPage.jsx
│   ├── songs/                # songs.js (filtres, liens d'écoute) · SongsPage.jsx
│   ├── countdown/            # countdown.js (calcul) · CountdownPage.jsx
│   └── install/              # bouton « Installer l'app »
├── data/                     # les situations, les questions et les chants
├── lib/                      # utilitaires (hasard, stockage, vibration)
├── pwa/                      # enregistrement et mise à jour du service worker
├── styles/                   # thème et styles globaux
└── service-worker.js         # modèle du service worker
build/
└── service-worker-plugin.js  # plugin Vite qui génère sw.js
```

Quelques choix :

- **Logique pure à part** (`bingo.js`, `quiz.js`, `countdown.js`) : facile à tester et à relire, indépendante de l'interface.
- **Effets hors de React** : le moteur de particules tourne sur un `<canvas>` à 60 images/s sans provoquer de rendu React. Les composants y accèdent par un contexte (`useFx()`).
- **Service worker généré au build** : la liste des fichiers à mettre en cache et le numéro de version sont calculés à partir du contenu. Chaque déploiement produit une nouvelle version, sans rien changer à la main.
- **Sauvegarde compatible** avec la première version de l'app (même clé, même format) : les parties en cours survivent aux mises à jour.

## Déploiement et mises à jour

Chaque push sur `main` lance le workflow [`deploy.yml`](.github/workflows/deploy.yml) :

1. lint, tests et build ;
2. vérification que le service worker a bien été généré ;
3. mise en ligne sur GitHub Pages.

Les pull requests passent par les mêmes vérifications, sans mise en ligne.

Côté téléphone, l'app installée vérifie s'il existe une nouvelle version à chaque ouverture. Si c'est le cas, elle la télécharge, l'active et se recharge toute seule. La grille en cours est conservée.

## Développement

Prérequis : Node.js 22 ou plus récent (voir `.nvmrc`).

```bash
npm install
npm run dev       # serveur de développement
npm run lint      # ESLint
npm run test      # tests Vitest
npm run build     # build de production dans dist/
npm run preview   # tester le build (service worker compris)
```

## Personnaliser

- **Les situations du bingo** : `src/data/situations.js` (ajouter à la fin, sans réordonner : la sauvegarde garde les numéros des cases)
- **Les questions du quiz** : `src/data/questions.js` (la bonne réponse est toujours la première, l'ordre est mélangé à l'affichage)
- **Les tailles de grille** : `SIZES` dans `src/features/bingo/bingo.js`
- **Les chants** : `src/data/songs.js` (pas de paroles ni d'audio, pour respecter les droits d'auteur : l'app ouvre la chanson sur YouTube ou Spotify)

## Installer l'app sur un téléphone

- **Android (Chrome)** : ouvrir le lien puis toucher « 📲 Installer l'app sur le téléphone », ou menu ⋮ → *Installer l'application*.
- **iPhone (Safari)** : bouton *Partager* → *Sur l'écran d'accueil*.

---

Joyeux Noël ! 🎅
