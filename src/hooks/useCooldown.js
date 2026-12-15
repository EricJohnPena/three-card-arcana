import { useCallback, useEffect, useState } from "react";

export function useCooldown() {
  const [expiresAt, setExpiresAt] = useState(0);

  const [remainingSeconds, setRemainingSeconds] = useState(0);

  const startCooldown = useCallback((seconds) => {
    if (!Number.isFinite(seconds) || seconds <= 0) {
      return;
    }

    const duration = Math.ceil(seconds);

    setExpiresAt(Date.now() + duration * 1000);

    setRemainingSeconds(duration);
  }, []);

  const clearCooldown = useCallback(() => {
    setExpiresAt(0);
    setRemainingSeconds(0);
  }, []);

  useEffect(() => {
    if (!expiresAt) {
      return;
    }

    function updateRemainingTime() {
      const remaining = Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000));

      setRemainingSeconds(remaining);

      if (remaining === 0) {
        setExpiresAt(0);
      }
    }

    updateRemainingTime();

    const intervalId = setInterval(updateRemainingTime, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [expiresAt]);

  return {
    remainingSeconds,
    isCoolingDown: remainingSeconds > 0,
    startCooldown,
    clearCooldown,
  };
}
