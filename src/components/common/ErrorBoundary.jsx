import { Component } from "react";

import { AlertTriangle } from "lucide-react";

import Button from "./Button";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError() {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Three-Card Arcana rendering error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main
          className="
            flex min-h-screen items-center
            justify-center bg-midnight px-6
          "
        >
          <div className="arcana-panel max-w-md p-8 text-center">
            <AlertTriangle
              size={40}
              className="mx-auto mb-6 text-gold"
              aria-hidden="true"
            />

            <h1 className="text-2xl text-gold">Something went wrong</h1>

            <p className="mt-4 text-sm leading-relaxed text-muted">
              Three-Card Arcana encountered an unexpected error. Please try
              reloading the page.
            </p>

            <Button className="mt-6" onClick={() => window.location.reload()}>
              Reload Application
            </Button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
