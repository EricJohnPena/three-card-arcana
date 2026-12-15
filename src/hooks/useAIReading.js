import { useState, useRef, useEffect, useCallback } from "react";

import { AI_READING_STATUS } from "../constants/ai";

import { requestAIReading } from "../services/aiReadingService";

import { createAIReadingRequest } from "../utils/createAIReadingRequest";

import { useCooldown } from "./useCooldown";

import { AI_RATE_LIMIT_CODES, AI_ERROR_MESSAGES } from "../constants/aiErrors";

const INITIAL_STATE = {
  status: AI_READING_STATUS.IDLE,
  reading: null,
  error: null,
};

export function useAIReading({ request = requestAIReading } = {}) {
  const [state, setState] = useState(INITIAL_STATE);

  const controllerRef = useRef(null);

  const requestIdRef = useRef(0);

  const { remainingSeconds, isCoolingDown, startCooldown } = useCooldown();

  const reset = useCallback(() => {
    requestIdRef.current += 1;

    controllerRef.current?.abort();

    controllerRef.current = null;

    setState(INITIAL_STATE);
  }, []);

  const generate = useCallback(
    async (cards, options = {}) => {
      // Prevent duplicate concurrent requests.
      if (controllerRef.current) {
        return null;
      }

      // Prevent network requests during a cooldown.
      if (isCoolingDown) {
        return null;
      }

      let payload;

      try {
        payload = createAIReadingRequest(cards, options);
      } catch (error) {
        setState({
          status: AI_READING_STATUS.ERROR,
          reading: null,
          error,
        });

        return null;
      }

      const controller = new AbortController();

      controllerRef.current = controller;

      const requestId = ++requestIdRef.current;

      setState({
        status: AI_READING_STATUS.LOADING,
        reading: null,
        error: null,
      });

      try {
        const reading = await request(payload, {
          signal: controller.signal,
        });

        // Ignore stale or cancelled requests.
        if (requestId !== requestIdRef.current || controller.signal.aborted) {
          return null;
        }

        setState({
          status: AI_READING_STATUS.SUCCESS,
          reading,
          error: null,
        });

        return reading;
      } catch (error) {
        // Ignore errors from stale or cancelled requests.
        if (requestId !== requestIdRef.current || controller.signal.aborted) {
          return null;
        }

        if (error.name === "AbortError") {
          setState(INITIAL_STATE);

          return null;
        }

        // Start a cooldown when the server rejects
        // a request because of a usage limit.
        if (error.status === 429 || AI_RATE_LIMIT_CODES.includes(error.code)) {
          startCooldown(error.retryAfter ?? 60);
        }

        // Preserve the structured error while providing
        // a user-friendly message.
        const message =
          AI_ERROR_MESSAGES[error.code] ||
          error.message ||
          "Unable to generate an AI reading.";

        error.message = message;

        setState({
          status: AI_READING_STATUS.ERROR,
          reading: null,
          error,
        });

        return null;
      } finally {
        if (controllerRef.current === controller) {
          controllerRef.current = null;
        }
      }
    },
    [request, isCoolingDown, startCooldown],
  );

  useEffect(() => {
    return () => {
      requestIdRef.current += 1;

      controllerRef.current?.abort();

      controllerRef.current = null;
    };
  }, []);

  return {
    ...state,

    isLoading: state.status === AI_READING_STATUS.LOADING,

    isSuccess: state.status === AI_READING_STATUS.SUCCESS,

    isError: state.status === AI_READING_STATUS.ERROR,

    remainingSeconds,

    isCoolingDown,

    generate,

    reset,

    cancel: reset,
  };
}
