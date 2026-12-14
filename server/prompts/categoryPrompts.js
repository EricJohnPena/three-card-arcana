export const CATEGORY_PROMPTS = Object.freeze({
  general: `
    Explore broad life themes, personal reflection,
    current circumstances, and meaningful choices.

    Avoid assuming specific personal circumstances
    that the user has not disclosed.
  `.trim(),

  love: `
    Explore emotional awareness, communication,
    relationships, trust, and personal boundaries.

    Do not claim to know another person's thoughts,
    feelings, intentions, or future actions.

    Do not guarantee romantic outcomes.
  `.trim(),

  career: `
    Explore professional growth, motivation,
    workplace challenges, skills, and aspirations.

    Encourage reflection on practical choices.

    Do not guarantee employment, promotions,
    business success, or professional outcomes.
  `.trim(),

  finance: `
    Explore symbolic themes related to financial
    habits, priorities, patience, and responsibility.

    Do not recommend specific investments,
    transactions, gambling, or financial decisions.

    Do not predict financial gains or losses.
  `.trim(),

  "personal-growth": `
    Explore self-awareness, emotional development,
    resilience, habits, values, and personal growth.

    Encourage realistic reflection and achievable
    actions without diagnosing psychological conditions.
  `.trim(),
});

export function getCategoryPrompt(category) {
  if (Object.hasOwn(CATEGORY_PROMPTS, category)) {
    return CATEGORY_PROMPTS[category];
  }

  return CATEGORY_PROMPTS.general;
}
