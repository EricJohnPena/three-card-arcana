import { useEffect, useId, useRef } from "react";

import { X } from "lucide-react";

function Modal({ isOpen, onClose, title, children }) {
  const dialogRef = useRef(null);

  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (isOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  function handleCancel(event) {
    event.preventDefault();

    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={handleCancel}
      className="
        fixed inset-0 m-auto
        max-h-[85dvh]
        w-[calc(100%-2rem)] max-w-lg
        overflow-y-auto
        rounded-2xl border border-arcane-border
        bg-arcana p-0 text-moonlight
        shadow-card
        backdrop:bg-black/70
        backdrop:backdrop-blur-sm
      "
    >
      <div className="animate-arcana-fade p-6 sm:p-8">
        <header className="mb-5 flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-xl font-semibold text-gold">
            {title}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="
              shrink-0 rounded-lg p-1
              text-muted hover:bg-twilight
              hover:text-moonlight
            "
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        {children}
      </div>
    </dialog>
  );
}

export default Modal;
