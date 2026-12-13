import { useEffect, useReducer } from "react";

import { TarotContext } from "./TarotContext";

import { tarotReducer, initialTarotState } from "../reducers/tarotReducer";

import { loadTarotState, saveTarotState } from "../services/storageService";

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

  useEffect(() => {
    saveTarotState(state);
  }, [state]);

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
