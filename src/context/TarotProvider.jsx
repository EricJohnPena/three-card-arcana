import { useEffect, useReducer, useRef } from "react";

import { TarotContext } from "./TarotContext";

import { tarotReducer, initialTarotState } from "../reducers/tarotReducer";

import { loadTarotState, saveTarotState } from "../services/storageService";

import { useToast } from "../hooks/useToast";

function initializeState(initialState) {
  const savedState = loadTarotState();

  if (!savedState) {
    return initialState;
  }

  return {
    ...initialState,
    ...savedState,
  };
}

function TarotProvider({ children }) {
  const [state, dispatch] = useReducer(
    tarotReducer,
    initialTarotState,
    initializeState,
  );

  const { showToast } = useToast();

  const storageWarningShown = useRef(false);

  useEffect(() => {
    const saved = saveTarotState(state);

    if (!saved && !storageWarningShown.current) {
      storageWarningShown.current = true;

      showToast({
        type: "warning",
        title: "Storage unavailable",
        message: "Your readings may not be preserved after refreshing.",
        duration: 0,
      });
    }

    if (saved) {
      storageWarningShown.current = false;
    }
  }, [state, showToast]);

  return (
    <TarotContext.Provider
      value={{
        state,
        dispatch,
      }}
    >
      {children}
    </TarotContext.Provider>
  );
}

export default TarotProvider;
