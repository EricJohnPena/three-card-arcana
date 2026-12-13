import { createPortal } from "react-dom";

import Toast from "./Toast";

function ToastContainer({ toasts, onDismiss }) {
  return createPortal(
    <div
      aria-label="Notifications"
      className="
        pointer-events-none
        fixed inset-x-4 bottom-4 z-[100]
        flex flex-col gap-3
        sm:inset-x-auto sm:right-6
        sm:bottom-6 sm:w-96
      "
    >
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>,
    document.body,
  );
}

export default ToastContainer;
