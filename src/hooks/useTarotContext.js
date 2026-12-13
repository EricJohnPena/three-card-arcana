import { useContext } from "react";

import { TarotContext } from "../context/TarotContext";

export function useTarotContext() {
  const context = useContext(TarotContext);

  if (context === null) {
    throw new Error("useTarotContext must be used within TarotProvider");
  }

  return context;
}
