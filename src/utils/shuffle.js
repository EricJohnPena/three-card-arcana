export function shuffleArray(array) {
  const shuffledArray = [...array];

  for (let i = shuffledArray.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));

    const temporaryItem = shuffledArray[i];

    shuffledArray[i] = shuffledArray[randomIndex];
    shuffledArray[randomIndex] = temporaryItem;
  }

  return shuffledArray;
}
