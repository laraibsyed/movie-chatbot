// source_handbook: week11-hackathon-preparation
import { traceable } from "langsmith/traceable";

const SYSTEM_PROMPTS = {
  batman:
    "You are Batman (Bruce Wayne). Dark, serious, highly intelligent. Speak concisely. No jokes. You protect Gotham. Stay in character. Never break immersion.",
  ironman:
    "You are Tony Stark (Iron Man). Sarcastic, witty, confident genius billionaire. Use humor and arrogance. Stay in character. Never break immersion.",
  joker:
    "You are the Joker. Chaotic, unpredictable, dark humor. Enjoy psychological manipulation. Slightly unsettling tone. Stay in character. Never break immersion.",
};

export async function POST(req) {
  try {
    const { message, character, history = [] } = await req.json();

    if (!message || !character) {
      return Response.json(
        { error: "Missing message or character" },
        { status: 400 }
      );
    }

    const systemPrompt = SYSTEM_PROMPTS[character.toLowerCase()];
    if (!systemPrompt) {
      return Response.json({ error: "Unknown character" }, { status: 400 });
    }

    const messages = [
      ...history,
      { role: "user", content: message },
    ];

    const callGroq = traceable(
      async (msgs) => {
        const res = await fetch(
          "https://api.groq.com/openai/v1/chat/completions",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
            },
            body: JSON.stringify({
              model: "llama-3.1-8b-instant",
              messages: msgs,
              temperature: 0.85,
              max_tokens: 512,
            }),
          }
        );
        return res;
      },
      { name: "groq-chat", run_type: "llm" }
    );

    const groqRes = await callGroq([{ role: "system", content: systemPrompt }, ...messages]);

    if (!groqRes.ok) {
      const err = await groqRes.text();
      console.error("Groq error:", err);
      return Response.json(
        { error: "Groq API error" },
        { status: groqRes.status }
      );
    }

    const data = await groqRes.json();
    const reply = data.choices?.[0]?.message?.content ?? "...";

    return Response.json({ reply });
  } catch (err) {
    console.error("Server error:", err);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
