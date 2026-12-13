import { useEffect } from "react";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Hero from "./components/sections/Hero";
import ReadingSection from "./components/sections/ReadingSection";
import AboutSection from "./components/sections/AboutSection";

import SectionDivider from "./components/common/SectionDivider";

import { useTarotReading } from "./hooks/useTarotReading";
import { APP_NAME } from "./constants/tarot";

function App() {
  const {
    drawnCards,
    hasReading,
    isLoading,
    error,
    deckSize,
    canDraw,
    drawCards,
    resetReading,
    retryLoading,
    readingVersion,
    reading,
  } = useTarotReading();

  useEffect(() => {
    document.title = hasReading ? `Your Reading | ${APP_NAME}` : APP_NAME;
  }, [hasReading]);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:rounded-md focus:bg-gold focus:px-4 focus:py-2 focus:text-midnight"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1} className="flex-1">
        <Hero />

        <SectionDivider />

        <ReadingSection
          drawnCards={drawnCards}
          hasReading={hasReading}
          isLoading={isLoading}
          error={error}
          deckSize={deckSize}
          canDraw={canDraw}
          readingVersion={readingVersion}
          onDraw={drawCards}
          onReset={resetReading}
          onRetry={retryLoading}
          reading={reading}
        />

        <AboutSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
