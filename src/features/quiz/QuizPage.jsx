import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { Sheet } from "../../components/Sheet.jsx";
import { QUESTIONS } from "../../data/questions.js";
import { useFx } from "../../effects/fxContext.js";
import { QUESTIONS_PER_GAME, createGame, verdict } from "./quiz.js";
import "./quiz.css";

const newGame = () => ({ questions: createGame(QUESTIONS), index: 0, score: 0, picked: null, over: false });

export function QuizPage({ hidden }) {
  const fx = useFx();
  const [game, setGame] = useState(newGame);
  const nextRef = useRef(null);
  const total = QUESTIONS_PER_GAME;

  function answer(choiceIndex, button) {
    if (game.picked !== null) return;
    const choice = game.questions[game.index].choices[choiceIndex];
    if (choice.correct) {
      const r = button.getBoundingClientRect();
      fx.confetti(30, r.left + r.width / 2, r.top + r.height / 2);
      fx.buzz(20);
    } else {
      fx.buzz([30, 40, 30]);
    }
    setGame({ ...game, picked: choiceIndex, score: game.score + (choice.correct ? 1 : 0) });
    requestAnimationFrame(() => nextRef.current?.focus({ preventScroll: true }));
  }

  function next() {
    if (game.index < total - 1) {
      setGame({ ...game, index: game.index + 1, picked: null });
      return;
    }
    setGame({ ...game, over: true });
    const { party } = verdict(game.score, total);
    if (party === "big") {
      fx.confetti(160);
      fx.sleigh();
      fx.snow(5000);
      fx.toast(game.score === total ? "🏆 Sans faute !" : "🎉 Bravo !", 2800);
      fx.buzz([40, 50, 90]);
    } else if (party === "small") {
      fx.confetti(60);
      fx.toast("🎄 Bien joué !");
    }
  }

  return (
    <Sheet id="tab-quiz" hidden={hidden} title="Quiz de Noël" subtitle={`${total} questions pour devenir incollable sur Noël.`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={game.over ? "end" : `${game.questions[0].question}-${game.index}`}
          initial={{ opacity: 0, x: 48 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -48 }}
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
        >
          {game.over ? (
            <QuizEnd score={game.score} total={total} onReplay={() => setGame(newGame())} />
          ) : (
            <QuizQuestion game={game} total={total} nextRef={nextRef} onAnswer={answer} onNext={next} />
          )}
        </motion.div>
      </AnimatePresence>
    </Sheet>
  );
}

function QuizQuestion({ game, total, nextRef, onAnswer, onNext }) {
  const { question, choices, explanation } = game.questions[game.index];
  const answered = game.picked !== null;
  const right = answered && choices[game.picked].correct;

  const stateOf = (choice, i) => {
    if (!answered) return "";
    if (choice.correct) return " good";
    return i === game.picked ? " bad" : " dim";
  };

  return (
    <div>
      <div className="qhead">
        <span>
          Question {game.index + 1} / {total}
        </span>
        <motion.span
          key={game.score}
          className="score"
          initial={{ scale: game.score ? 1.5 : 1 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 10 }}
        >
          ⭐ {game.score}
        </motion.span>
      </div>
      <div className="qbar">
        <i style={{ width: `${(game.index / total) * 100}%` }} />
      </div>
      <p className="question">{question}</p>
      <div className="choices">
        {choices.map((choice, i) => (
          <motion.div
            key={`${game.index}-${choice.text}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + i * 0.06 }}
          >
          <button
            type="button"
            className={`choice${stateOf(choice, i)}`}
            onClick={(e) => onAnswer(i, e.currentTarget)}
          >
            {choice.text}
          </button>
          </motion.div>
        ))}
      </div>
      <p className="explain" aria-live="polite">
        {answered && `${right ? "✅ Bravo ! " : "❌ Raté ! "}${explanation}`}
      </p>
      <div className="qnext">
        {answered && (
          <motion.button
            ref={nextRef}
            type="button"
            className="pill big"
            onClick={onNext}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 16 }}
          >
            {game.index < total - 1 ? "Question suivante →" : "Voir mon score"}
          </motion.button>
        )}
      </div>
    </div>
  );
}

function QuizEnd({ score, total, onReplay }) {
  const { emoji, text } = verdict(score, total);
  return (
    <div className="qend">
      <motion.div
        className="big"
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 9, delay: 0.1 }}
      >
        {emoji}
      </motion.div>
      <p className="pts">
        {score} / {total}
      </p>
      <p>{text}</p>
      <div className="center">
        <button type="button" className="pill big" onClick={onReplay}>
          Rejouer
        </button>
      </div>
    </div>
  );
}
