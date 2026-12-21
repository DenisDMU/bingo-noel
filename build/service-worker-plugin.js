import { createHash } from "node:crypto";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";

/** Liste récursive des fichiers d'un dossier, en chemins relatifs au format web. */
function listFiles(dir, root = dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? listFiles(full, root) : [relative(root, full).split(sep).join("/")];
  });
}

/**
 * Génère sw.js au moment du build :
 * - la liste exacte des fichiers à mettre en cache (JS/CSS hachés + fichiers publics) ;
 * - une version calculée à partir du contenu, donc différente à chaque changement.
 * Plus besoin de changer un numéro de version à la main : chaque déploiement
 * met à jour les apps déjà installées.
 */
export function serviceWorker({ template }) {
  let config;
  return {
    name: "bingo:service-worker",
    apply: "build",
    configResolved(resolved) {
      config = resolved;
    },
    generateBundle(_options, bundle) {
      const hash = createHash("sha256");
      const built = Object.values(bundle)
        .filter((file) => !file.fileName.endsWith(".map"))
        .sort((a, b) => a.fileName.localeCompare(b.fileName));
      for (const file of built) {
        hash.update(file.fileName);
        hash.update(file.type === "chunk" ? file.code : file.source);
      }

      const publicDir = config.publicDir;
      const publicFiles = publicDir ? listFiles(publicDir).sort() : [];
      for (const name of publicFiles) {
        hash.update(name);
        hash.update(readFileSync(join(publicDir, name)));
      }

      const precache = ["./", ...built.map((f) => f.fileName), ...publicFiles]
        .filter((name) => name !== "index.html")
        .map((name) => (name === "./" ? name : `./${name}`));
      precache.splice(1, 0, "./index.html");

      const source = readFileSync(resolve(config.root, template), "utf8")
        .replace('"__VERSION__"', JSON.stringify(hash.digest("hex").slice(0, 12)))
        .replace("= __PRECACHE__;", `= ${JSON.stringify(precache, null, 2)};`);
      if (source.includes("__VERSION__") || source.includes("__PRECACHE__")) {
        this.error("sw.js : la version ou la liste des fichiers n'a pas été injectée.");
      }

      this.emitFile({ type: "asset", fileName: "sw.js", source });
    },
  };
}
