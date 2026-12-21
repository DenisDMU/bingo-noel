import { Dialog } from "./Dialog.jsx";

/** Demande de confirmation. `request` = { title, text, confirmLabel, onConfirm } ou null. */
export function ConfirmDialog({ request, onClose }) {
  return (
    <Dialog open={request !== null} onClose={onClose} labelledBy="confirm-title">
      <h2 id="confirm-title">{request?.title}</h2>
      <p>{request?.text}</p>
      <div className="actions">
        <button className="pill ghost" type="button" onClick={onClose}>
          Annuler
        </button>
        <button
          className="pill"
          type="button"
          onClick={() => {
            onClose();
            request?.onConfirm();
          }}
        >
          {request?.confirmLabel ?? "C’est parti"}
        </button>
      </div>
    </Dialog>
  );
}
