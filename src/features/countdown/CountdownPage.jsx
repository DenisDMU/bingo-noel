import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Sheet } from "../../components/Sheet.jsx";
import { useFx } from "../../effects/fxContext.js";
import { pick } from "../../lib/random.js";
import { ChristmasTree } from "./ChristmasTree.jsx";
import { countdown, pad } from "./countdown.js";
import "./countdown.css";

const SANTA_LINES = [
  "Ho ho ho !",
  "Le Père Noël arrive !",
  "Tu as été sage cette année ?",
  "Les rennes sont en route !",
  "Il a vérifié sa liste deux fois…",
];

/** L'heure courante, mise à jour chaque seconde tant que la page est visible. */
function useClock(active) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    if (!active) return undefined;
    let timer;
    const tick = () => {
      const current = new Date();
      setNow(current);
      timer = setTimeout(tick, 1000 - current.getMilliseconds() + 5);
    };
    tick();
    return () => clearTimeout(timer);
  }, [active]);
  return now;
}

/** Chiffre qui bascule comme une horloge à palettes quand il change. */
function Flip({ value }) {
  return (
    <i className="flip">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.b
          key={value}
          initial={{ y: "-100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ type: "spring", stiffness: 380, damping: 26 }}
        >
          {value}
        </motion.b>
      </AnimatePresence>
    </i>
  );
}

export function CountdownPage({ hidden }) {
  const fx = useFx();
  const time = countdown(useClock(!hidden));

  function callSanta() {
    if (fx.isSleighFlying()) return;
    fx.sleigh();
    fx.buzz([30, 60, 30, 60, 30]);
    fx.toast(`🦌 ${pick(SANTA_LINES)}`);
    fx.snow(4000);
  }

  return (
    <Sheet id="tab-noel" hidden={hidden} title="Bientôt Noël" subtitle="Le Père Noël prépare son traîneau…">
      <ChristmasTree />
      <p className="cdmsg">{time.title}</p>
      <div className="cd">
        <div>
          <Flip value={time.days} />
          <span>jours</span>
        </div>
        <div>
          <Flip value={pad(time.hours)} />
          <span>heures</span>
        </div>
        <div>
          <Flip value={pad(time.minutes)} />
          <span>min</span>
        </div>
        <div>
          <Flip value={pad(time.seconds)} />
          <span>sec</span>
        </div>
      </div>
      <p className="cdsub">{time.subtitle}</p>
      <div className="center">
        <button className="pill red big" type="button" onClick={callSanta}>
          🦌 Appeler le Père Noël
        </button>
      </div>
    </Sheet>
  );
}
