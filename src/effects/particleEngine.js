// Moteur de particules sur un <canvas> plein écran : confettis, neige et
// traînée d'étoiles du traîneau. Volontairement hors de React : il tourne à
// 60 images/seconde et n'a pas besoin de re-render.

const COLORS = ["#c3112b", "#1f5a37", "#fff6e8", "#d9a520", "#e0364d", "#6fbf8a"];
const CREAM = "#fff6e8";
const LIFETIME = { confetti: 260, sparkle: 55, snow: 2000 };

/** Halo de neige flou, dessiné une seule fois puis réutilisé pour chaque flocon. */
const FLAKE = (() => {
  const c = typeof document !== "undefined" ? document.createElement("canvas") : null;
  if (!c) return null;
  c.width = c.height = 64;
  const g = c.getContext("2d");
  const grad = g?.createRadialGradient?.(32, 32, 0, 32, 32, 32);
  if (!grad) return c; // canvas factice (tests)
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.25, "rgba(255,255,255,.85)");
  grad.addColorStop(0.55, "rgba(255,255,255,.25)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return c;
})();

/** Profondeur 0 (loin) → 1 (près) : taille, vitesse, balancement et opacité. */
export function snowflakeDepth(depth) {
  return {
    size: 1.2 + depth * depth * 4.2,
    vy: 0.5 + depth * 1.6,
    sway: 0.25 + depth * 0.6,
    alpha: 0.35 + depth * 0.4,
  };
}

function drawStar(ctx, x, y, size) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const r = i % 2 ? size * 0.35 : size;
    ctx.lineTo(x + Math.cos(angle) * r, y + Math.sin(angle) * r);
  }
  ctx.closePath();
  ctx.fill();
}

export function createParticleEngine({ canvas, sleigh, reducedMotion }) {
  const ctx = canvas.getContext("2d");
  let particles = [];
  let frame = 0;
  let flight = null;
  let snowUntil = 0;
  let ambientRate = 0;

  function fit() {
    const ratio = window.devicePixelRatio || 1;
    const width = Math.round(innerWidth * ratio);
    const height = Math.round(innerHeight * ratio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function start() {
    if (!frame) {
      fit();
      frame = requestAnimationFrame(tick);
    }
  }

  function moveSleigh(now, width) {
    const t = (now - flight.start) / flight.duration;
    if (t >= 1) {
      flight = null;
      sleigh.style.display = "none";
      return;
    }
    const w = sleigh.getBoundingClientRect().width || 200;
    const x = -w + (width + w * 1.2) * t;
    const y = flight.y + Math.sin(t * Math.PI * 3) * 16;
    const rotation = Math.cos(t * Math.PI * 3) * -5;
    sleigh.style.transform = `translate(${x}px, ${y}px) rotate(${rotation}deg)`;
    for (let i = 0; i < 2; i++) {
      particles.push({
        kind: "sparkle",
        x: x + w * 0.04 + Math.random() * 8,
        y: y + w * 0.26 + Math.random() * 6,
        vx: -0.6 - Math.random(),
        vy: (Math.random() - 0.5) * 0.8,
        size: 2 + Math.random() * 3,
        color: Math.random() < 0.7 ? "#f5c542" : CREAM,
        life: 0,
      });
    }
  }

  function draw(p) {
    p.life++;
    if (p.kind === "confetti") {
      p.vy += 0.32;
      p.vx *= 0.985;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.spin;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      const outlined = p.color === CREAM;
      if (outlined) {
        ctx.strokeStyle = "rgba(58,26,26,.25)";
        ctx.lineWidth = 1;
      }
      if (p.round) {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
        if (outlined) ctx.stroke();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        if (outlined) ctx.strokeRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      }
      ctx.restore();
    } else if (p.kind === "sparkle") {
      p.vy += 0.03;
      p.x += p.vx;
      p.y += p.vy;
      ctx.globalAlpha = Math.max(0, 1 - p.life / LIFETIME.sparkle);
      ctx.fillStyle = p.color;
      drawStar(ctx, p.x, p.y, p.size);
      ctx.globalAlpha = 1;
    } else {
      // Flocon doux : un halo flou pré-dessiné, plus net et plus pâle au loin, plus gros et flou de près.
      p.y += p.vy;
      p.x += Math.sin(p.life / 40 + p.phase) * p.sway;
      const d = p.size * 4;
      ctx.globalAlpha = p.alpha * Math.min(1, p.life / 20); // apparition en fondu
      ctx.drawImage(FLAKE, p.x - d / 2, p.y - d / 2, d, d);
      ctx.globalAlpha = 1;
    }
  }

  function tick(now) {
    fit();
    const width = innerWidth;
    const height = innerHeight;
    ctx.clearRect(0, 0, width, height);

    if ((snowUntil > now && Math.random() < 0.75) || Math.random() < ambientRate) {
      particles.push({
        kind: "snow",
        x: Math.random() * width,
        y: -8,
        ...snowflakeDepth(Math.random()),
        phase: Math.random() * Math.PI * 2,
        life: 0,
      });
    }
    if (flight) moveSleigh(now, width);

    particles = particles.filter((p) => p.y < height + 30 && p.life < LIFETIME[p.kind]);
    particles.forEach(draw);

    const busy = particles.length || flight || snowUntil > now || ambientRate > 0;
    frame = busy ? requestAnimationFrame(tick) : 0;
    if (!busy) ctx.clearRect(0, 0, width, height);
  }

  return {
    confetti(count, x = innerWidth / 2, y = innerHeight * 0.55) {
      if (reducedMotion) return;
      for (let i = 0; i < count; i++) {
        particles.push({
          kind: "confetti",
          x: x + (Math.random() - 0.5) * Math.min(innerWidth * 0.3, 140),
          y,
          vx: (Math.random() - 0.5) * 9,
          vy: -Math.random() * 13 - 5,
          size: Math.random() * 6 + 4,
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.3,
          color: COLORS[i % COLORS.length],
          round: Math.random() < 0.35,
          life: 0,
        });
      }
      start();
    },
    sleigh() {
      if (reducedMotion || flight) return;
      flight = { start: performance.now(), duration: 4600, y: innerHeight * (0.12 + Math.random() * 0.16) };
      sleigh.style.display = "block";
      start();
    },
    snow(ms) {
      if (reducedMotion) return;
      snowUntil = Math.max(snowUntil, performance.now() + ms);
      start();
    },
    /** Neige de fond permanente : probabilité d'un flocon par image (0 = arrêt). */
    setAmbientSnow(rate) {
      ambientRate = reducedMotion ? 0 : rate;
      if (ambientRate > 0) start();
    },
    isSleighFlying: () => flight !== null,
    destroy() {
      cancelAnimationFrame(frame);
      frame = 0;
      particles = [];
    },
  };
}
