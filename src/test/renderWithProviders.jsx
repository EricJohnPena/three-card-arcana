import { render } from "@testing-library/react";

import ToastProvider from "../context/ToastProvider";

import TarotProvider from "../context/TarotProvider";

function TestProviders({ children }) {
  return (
    <ToastProvider>
      <TarotProvider>{children}</TarotProvider>
    </ToastProvider>
  );
}

export function renderWithProviders(component, options = {}) {
  return render(component, {
    ...options,
    wrapper: TestProviders,
  });
}
