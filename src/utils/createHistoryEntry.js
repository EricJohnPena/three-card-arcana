export function createHistoryEntry(cards) {
  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    cards: cards.map((card) => ({
      ...card,
    })),
  };
}
