export function generateMockReading(reading) {
  const { category, cards } = reading;

  const [past, present, future] = cards;

  return {
    title: "Your Three-Card Journey",

    summary:
      `Your reading begins with ${past.name}, ` +
      `continues with ${present.name}, ` +
      `and concludes with ${future.name}. ` +
      `Consider how these symbols relate to your ` +
      `experiences and current choices.`,

    guidance:
      "Take time to reflect on what these cards " + "represent in your life.",

    reflectionQuestion:
      "What lessons from your past can help " + "guide your present decisions?",

    category,
    source: "mock",
  };
}
