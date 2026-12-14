export function createMockApiDeck() {
  const majorNames = [
    "The Fool",
    "The Magician",
    "The High Priestess",
    "The Empress",
    "The Emperor",
    "The Hierophant",
    "The Lovers",
    "The Chariot",
    "Strength",
    "The Hermit",
    "Wheel of Fortune",
    "Justice",
    "The Hanged Man",
    "Death",
    "Temperance",
    "The Devil",
    "The Tower",
    "The Star",
    "The Moon",
    "The Sun",
    "Judgement",
    "The World",
  ];

  const suits = [
    ["wa", "wands"],
    ["cu", "cups"],
    ["sw", "swords"],
    ["pe", "pentacles"],
  ];

  const ranks = [
    "Ace",
    "Two",
    "Three",
    "Four",
    "Five",
    "Six",
    "Seven",
    "Eight",
    "Nine",
    "Ten",
    "Page",
    "Knight",
    "Queen",
    "King",
  ];

  const majorCards = majorNames.map((name, index) => ({
    name_short: `ar${String(index).padStart(2, "0")}`,
    name,
    type: "major",
    value: String(index),
    value_int: index,
    meaning_up: "Growth and reflection.",
    meaning_rev: "Challenges and reconsideration.",
    desc: "A test tarot card.",
  }));

  const minorCards = suits.flatMap(([prefix, suit]) =>
    ranks.map((rank, index) => ({
      name_short: `${prefix}${String(index + 1).padStart(2, "0")}`,
      name: `${rank} of ${suit}`,
      type: "minor",
      suit,
      value: rank.toLowerCase(),
      value_int: index + 1,
      meaning_up: "Opportunity and awareness.",
      meaning_rev: "Reflection and adjustment.",
      desc: "A test tarot card.",
    })),
  );

  return [...majorCards, ...minorCards];
}

export function createMockApiResponse() {
  const cards = createMockApiDeck();

  return {
    nhits: cards.length,
    cards,
  };
}
