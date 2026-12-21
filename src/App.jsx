import { useEffect, useState } from "react";
import { SvgDefs } from "./components/Decorations.jsx";
import { TabBar } from "./components/TabBar.jsx";
import { useFx } from "./effects/fxContext.js";
import { BingoPage } from "./features/bingo/BingoPage.jsx";
import { CountdownPage } from "./features/countdown/CountdownPage.jsx";
import { QuizPage } from "./features/quiz/QuizPage.jsx";
import { SongsPage } from "./features/songs/SongsPage.jsx";

const TABS = [
  { id: "bingo", icon: "🎄", label: "Bingo" },
  { id: "quiz", icon: "❓", label: "Quiz" },
  { id: "chants", icon: "🎶", label: "Chants" },
  { id: "noel", icon: "⏳", label: "Jusqu’à Noël" },
];

/** Neige de fond : plus dense sur l'onglet du compte à rebours. */
const AMBIENT_SNOW = { bingo: 0.05, quiz: 0.05, chants: 0.08, noel: 0.22 };

export function App() {
  const fx = useFx();
  const [tab, setTab] = useState("bingo");

  useEffect(() => {
    fx.setAmbientSnow(AMBIENT_SNOW[tab]);
    window.scrollTo(0, 0);
  }, [fx, tab]);

  // Les pages restent montées : on garde la grille et le quiz en cours en changeant d'onglet.
  return (
    <>
      <SvgDefs />
      <BingoPage hidden={tab !== "bingo"} />
      <QuizPage hidden={tab !== "quiz"} />
      <SongsPage hidden={tab !== "chants"} />
      <CountdownPage hidden={tab !== "noel"} />
      <TabBar tabs={TABS} current={tab} onChange={setTab} />
    </>
  );
}
