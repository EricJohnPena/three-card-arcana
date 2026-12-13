import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "@fontsource/cinzel/400.css";
import "@fontsource/cinzel/600.css";
import "@fontsource/cinzel/700.css";

import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";

import "./index.css";
import App from "./App.jsx";
import TarotProvider from "./context/TarotProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <TarotProvider>
      <App />
    </TarotProvider>
  </StrictMode>,
);
