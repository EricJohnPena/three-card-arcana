import { useCallback, useEffect, useRef, useState } from "react";

import { ToastContext } from "./ToastContext";

import ToastContainer from "../components/common/ToastContainer";

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const timers = useRef(new Map());

  const dismissToast = useCallback((id) => {
    const timer = timers.current.get(id);

    if (timer !== undefined) {
      clearTimeout(timer);
      timers.current.delete(id);
    }

    setToasts((previous) => previous.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    ({ title, message = "", type = "info", duration = 4000 }) => {
      const id = crypto.randomUUID();

      const toast = {
        id,
        title,
        message,
        type,
      };

      setToasts((previous) => [...previous, toast]);

      if (duration > 0) {
        const timer = setTimeout(() => {
          dismissToast(id);
        }, duration);

        timers.current.set(id, timer);
      }

      return id;
    },
    [dismissToast],
  );

  useEffect(() => {
    const activeTimers = timers.current;

    return () => {
      activeTimers.forEach((timer) => {
        clearTimeout(timer);
      });

      activeTimers.clear();
    };
  }, []);

  return (
    <ToastContext.Provider
      value={{
        showToast,
        dismissToast,
      }}
    >
      {children}

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </ToastContext.Provider>
  );
}

export default ToastProvider;
