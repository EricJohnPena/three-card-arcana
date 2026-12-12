import { useEffect } from "react";
import Header from "./components/Header";
import TarotSpread from "./components/TarotSpread";
import ReadingControls from "./components/ReadingControls";
import { useTarotReading } from "./hooks/useTarotReading";
import { APP_NAME } from "./constants/tarot";

function App() {
  const { drawnCards, hasReading, drawCards, resetReading } = useTarotReading();

  useEffect(() => {
    document.title = hasReading ? `Your Reading | ${APP_NAME}` : APP_NAME;
  }, [hasReading]);

  return (
    <main className="min-h-screen px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <Header />

        <TarotSpread cards={drawnCards} />

        <ReadingControls
          hasReading={hasReading}
          onDraw={drawCards}
          onReset={resetReading}
        />
      </div>
    </main>
  );
}

export default App;
