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
import ErrorBoundary from "./components/common/ErrorBoundary";

import ToastProvider from "./context/ToastProvider";

import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundary>
      <ToastProvider>
        <TarotProvider>
          <App />
          <Analytics />
          <SpeedInsights />
        </TarotProvider>
      </ToastProvider>
    </ErrorBoundary>
  </StrictMode>,
);
