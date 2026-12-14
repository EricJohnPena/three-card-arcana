const apiKey = process.env.GROQ_API_KEY;
const model = process.env.GROQ_MODEL || "openai/gpt-oss-20b";

if (!apiKey) {
  throw new Error("GROQ_API_KEY is missing.");
}

async function testAI() {
  const response = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",

      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        model,

        messages: [
          {
            role: "system",
            content: `
              You are a tarot interpretation assistant.
              Interpret tarot as a tool for personal reflection.
              Do not make certain predictions.
            `,
          },
          {
            role: "user",
            content: `
              Interpret this three-card spread:

              Past: The Fool (Upright)
              Present: The Tower (Reversed)
              Future: The Star (Upright)

              Write a concise, connected interpretation.
            `,
          },
        ],

        temperature: 0.7,
        reasoning_effort: "low",
        max_completion_tokens: 1000,
      }),

      signal: AbortSignal.timeout(30000),
    },
  );

  if (!response.ok) {
    throw new Error(`Groq API returned HTTP ${response.status}`);
  }

  const data = await response.json();
  const summary = data.choices?.[0]?.message?.content;

  if (!summary?.trim()) {
    throw new Error("No AI interpretation was returned.");
  }

  console.log("\nAI Reading:\n");
  console.log(summary);

  console.log("\nToken Usage:");
  console.log(data.usage);
}

testAI().catch((error) => {
  console.error("AI test failed:", error.message);
  process.exitCode = 1;
});
