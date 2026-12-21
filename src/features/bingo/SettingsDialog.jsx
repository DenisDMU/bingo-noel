import { Dialog } from "../../components/Dialog.jsx";
import { SIZES } from "./bingo.js";

/** Réglages : choix de la taille de la grille. */
export function SettingsDialog({ open, size, onPick, onClose }) {
  return (
    <Dialog open={open} onClose={onClose} labelledBy="settings-title">
      <h2 id="settings-title">❄️ Taille de la grille</h2>
      <p>Plus la grille est grande, plus la partie dure longtemps.</p>
      <div className="sizes" role="radiogroup" aria-label="Taille de la grille">
        {Object.entries(SIZES).map(([key, { cols, rows, name }]) => (
          <button
            key={key}
            type="button"
            className="size"
            role="radio"
            aria-checked={key === size}
            onClick={() => onPick(key)}
          >
            <b>
              {cols}×{rows}
            </b>
            <small>{name}</small>
          </button>
        ))}
      </div>
      <div className="actions">
        <button className="pill" type="button" onClick={onClose}>
          C’est bon
        </button>
      </div>
    </Dialog>
  );
}

/** Bouton réglages en forme de flocon. */
export function SnowflakeButton({ onClick }) {
  return (
    <button className="gear" type="button" aria-label="Réglages : taille de la grille" aria-haspopup="dialog" onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#b80f28" strokeWidth="2" strokeLinecap="round">
        <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7" />
        <path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5M3 10.3l3.4-.9-.9-3.4M21 13.7l-3.4.9.9 3.4M5.5 18l.9-3.4L3 13.7M18.5 6l-.9 3.4 3.4.9" />
      </svg>
    </button>
  );
}
