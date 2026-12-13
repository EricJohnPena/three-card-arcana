export function getCardImage(cardId, baseUrl = import.meta.env.BASE_URL) {
  if (typeof cardId !== "string" || !/^[a-z0-9]+$/.test(cardId)) {
    return null;
  }

  return `${baseUrl}images/cards/${cardId}.jpg`;
}
