import { useState, useRef, useEffect, useCallback } from "react";

import { AI_READING_STATUS } from "../constants/ai";

import { requestAIReading } from "../services/aiReadingService";

import { createAIReadingRequest } from "../utils/createAIReadingRequest";

const INITIAL_STATE = {
  status: AI_READING_STATUS.IDLE,
  reading: null,
  error: null,
};

export function useAIReading({ request = requestAIReading } = {}) {
  const [state, setState] = useState(INITIAL_STATE);

  const controllerRef = useRef(null);

  const requestIdRef = useRef(0);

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
        if (requestId !== requestIdRef.current || controller.signal.aborted) {
          return null;
        }

        if (error.name === "AbortError") {
          setState(INITIAL_STATE);

          return null;
        }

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
    [request],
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

    generate,

    reset,

    cancel: reset,
  };
}
