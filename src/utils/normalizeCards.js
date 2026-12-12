export function normalizeCard(card) {
  return {
    id: card.name_short,
    name: card.name,
    arcana: card.type,
    suit: card.suit ?? null,
    value: card.value,
    valueInt: card.value_int,
    description: card.desc ?? "",
    meaning: card.meaning_up,
    uprightMeaning: card.meaning_up,
    reversedMeaning: card.meaning_rev,
  };
}
