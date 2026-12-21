// Transforme le sapin décoré en image PNG, puis l'envoie avec le partage du téléphone
// (WhatsApp, Messages…) ou la télécharge si le partage n'est pas disponible.
import { DECORATIONS, TREE_BOX, lightBulbs } from "./treeAssets.js";

const W = 900;
const H = 1200;

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/** Dessine l'image « cover » comme en CSS. */
function drawCover(ctx, img) {
  const scale = Math.max(W / img.width, H / img.height);
  const w = img.width * scale;
  const h = img.height * scale;
  ctx.drawImage(img, (W - w) / 2, (H - h) / 2, w, h);
}

export async function renderTree({ background, tree, lights, items }) {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  if (background) {
    drawCover(ctx, await loadImage(background));
  } else {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#fff6e8");
    g.addColorStop(1, "#f6d9c9");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }

  const treeImg = await loadImage(tree);
  ctx.drawImage(
    treeImg,
    (TREE_BOX.left / 100) * W,
    (TREE_BOX.top / 100) * H,
    (TREE_BOX.width / 100) * W,
    (TREE_BOX.width / 100) * W * (treeImg.height / treeImg.width || 4 / 3),
  );

  if (lights.length) {
    lightBulbs().forEach((b, i) => {
      const x = (b.x / 100) * W;
      const y = (b.y / 100) * H;
      const color = lights[i % lights.length];
      const glow = ctx.createRadialGradient(x, y, 0, x, y, 26);
      glow.addColorStop(0, color);
      glow.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  for (const item of items) {
    const deco = DECORATIONS.find((d) => d.id === item.decoId);
    if (!deco) continue;
    const img = await loadImage(deco.src);
    const size = (deco.size / 100) * W;
    ctx.drawImage(img, (item.x / 100) * W - size / 2, (item.y / 100) * H - size / 2, size, size);
  }

  ctx.fillStyle = "rgba(255,255,255,.85)";
  ctx.font = "600 30px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("Mon sapin de Noël 🎄", W / 2, H - 26);

  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("image vide"))), "image/png"),
  );
}

/** Partage l'image si le téléphone sait le faire, sinon la télécharge. Renvoie "shared" ou "downloaded". */
export async function shareTree(state) {
  const blob = await renderTree(state);
  const file = new File([blob], "mon-sapin-de-noel.png", { type: "image/png" });
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: "Mon sapin de Noël", text: "Regarde mon sapin ! 🎄" });
      return "shared";
    } catch (error) {
      if (error?.name === "AbortError") return "cancelled";
    }
  }
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement("a"), { href: url, download: file.name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  return "downloaded";
}
