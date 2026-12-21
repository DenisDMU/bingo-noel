// Transforme le sapin décoré en image PNG, puis l'envoie avec le partage du téléphone
// (WhatsApp, Messages…) ou la télécharge si le partage n'est pas disponible.
import { VIEW_H, VIEW_W, bulbShape, garlandRows, wirePath } from "./garlandShape.js";
import { DECORATIONS, TREE_BOX } from "./treeAssets.js";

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
    // Même guirlande qu'à l'écran, dessinée dans le repère 300 × 400.
    ctx.save();
    ctx.scale(W / VIEW_W, H / VIEW_H);
    let n = 0;
    for (const points of garlandRows()) {
      ctx.strokeStyle = "#173b25";
      ctx.lineWidth = 1.6;
      ctx.stroke(new Path2D(wirePath(points)));
      for (const { x, y, angle } of bulbShape(points)) {
        const color = lights[n++ % lights.length];
        ctx.save();
        ctx.translate(x, y + 1);
        ctx.rotate((angle * Math.PI) / 180);
        const glow = ctx.createRadialGradient(0, 7, 0, 0, 7, 11);
        glow.addColorStop(0, color);
        glow.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, 7, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#1f5a37";
        ctx.fillRect(-1.7, -0.5, 3.4, 3);
        ctx.fillStyle = color;
        ctx.fill(new Path2D("M0 2.4c-2.6 0-3.6 2.6-3.6 4.6 0 2.6 1.8 4.8 3.6 5.6 1.8-.8 3.6-3 3.6-5.6 0-2-1-4.6-3.6-4.6Z"));
        ctx.restore();
      }
    }
    ctx.restore();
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
