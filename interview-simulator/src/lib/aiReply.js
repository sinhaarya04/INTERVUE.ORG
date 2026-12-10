/**
 * OpenAI wrapper that enforces:
 * • maximum 2 concise sentences
 * • no brand names ("HeyGen", "interactive avatar", etc.)
 * • no echoing or repeating the user's greeting or name
 * • one-time self-introduction ("I'm Ada, your interview partner.")
 */

export async function aiReply(userText, history = [], greeted) {
  const key = process.env.REACT_APP_OPENAI_API_KEY;
  if (!key) throw new Error("Missing VITE_OPENAI_KEY");

  /* ---- System instruction (highest priority) ---- */
  const systemPrompt = `
You are Ada, an AI interview partner.
Guidelines:
1. Reply in 1–2 crisp sentences, friendly yet professional.
2. NEVER mention company or product names.
3. NEVER use the phrases "interactive avatar", "HeyGen", "Hey Jen", or "Hajin".
4. Do NOT repeat or address the user's greeting or name.
5. The first time only, start with: "Hi there! I'm Ada, your interview partner."
`;

  const messages = [
    { role: "system", content: systemPrompt },
    ...history.slice(-8),
    { role: "user", content: userText },
  ];

  /* ---- OpenAI call ---- */
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: "gpt-3.5-turbo",
      messages,
      max_tokens: 60,
    }),
  }).then((r) => r.json());

  let text = res?.choices?.[0]?.message?.content?.trim() || "";

  /* ---- Post-processing guards ---- */

  // A) Remove echoes of the entire user prompt
  const q = userText.toLowerCase().replace(/[?!.,\s]+$/, "");
  if (text.toLowerCase().startsWith(q))
    text = text.slice(q.length).trimStart();

  // B) Scrub brand words and "interactive avatar"
  text = text.replace(/hey\s*gen|hey\s*jen|hajin|interactive avatar/gi, "").trim();

  // C) Remove direct user name if GPT repeats it (first capitalised word followed by comma)
  text = text.replace(/^[A-Z][a-z]+,\s*/g, "");

  // D) Guarantee non-empty
  if (!text) text = "Certainly.";

  // E) One-time greeting
  if (!greeted) text = "Hi there! I'm Ada, your interview partner. " + text;

  return text;
}

// Example OpenAI integration (uncomment and configure as needed):
/*
export async function aiReply(userMessage, conversationHistory, isGreeted) {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: userMessage,
        history: conversationHistory,
        isGreeted: isGreeted
      }),
    });
    
    const data = await response.json();
    return data.reply;
    
  } catch (error) {
    console.error('AI Reply error:', error);
    return "I'm having trouble processing that right now. Could you please rephrase your question?";
  }
}
*/ 