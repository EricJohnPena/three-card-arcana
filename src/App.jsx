import { useEffect } from "react";
import Header from "./components/Header";
import TarotSpread from "./components/TarotSpread";
import ReadingControls from "./components/ReadingControls";
import { useTarotReading } from "./hooks/useTarotReading";
import { APP_NAME } from "./constants/tarot";
import "./App.css";

function App() {
  const { drawnCards, hasReading, drawCards, resetReading } = useTarotReading();

  useEffect(() => {
    document.title = hasReading ? `Your Reading | ${APP_NAME}` : APP_NAME;
  }, [hasReading]);

  return (
    <main>
      <Header />

      <TarotSpread cards={drawnCards} />

      <ReadingControls
        hasReading={hasReading}
        onDraw={drawCards}
        onReset={resetReading}
      />
    </main>
  );
}

export default App;
