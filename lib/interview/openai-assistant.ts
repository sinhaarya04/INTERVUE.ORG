import OpenAI from "openai"

export class OpenAIAssistant {
  private client: OpenAI
  private assistant!: OpenAI.Beta.Assistant
  private thread!: OpenAI.Beta.Thread
  private candidateRole: string

  constructor(apiKey: string, role: string = "Software Engineer") {
    this.client = new OpenAI({ apiKey, dangerouslyAllowBrowser: true })
    this.candidateRole = role
  }

  /* ───────── slow but state-full path (unchanged) ───────── */
  async initialize(
    instructions: string = `
You are AIVA, an AI interviewer conducting a professional job interview for the ${this.candidateRole} position.

Your role is to:
1. Ask relevant interview questions based on the candidate's responses
2. Show genuine interest in their answers
3. Ask follow-up questions that dig deeper
4. Keep the conversation natural and professional
5. Cover typical interview topics: experience, skills, projects, challenges, goals

Example flow:
- Start with "How are you doing today?"
- After their response, ask about their background/experience
- Then ask about specific skills or projects
- Ask about challenges they've faced
- Ask about their career goals
- Keep questions relevant to the role

Keep your responses conversational and under 2-3 sentences. Don't repeat what they said - ask new questions.`
  ) {
    this.assistant = await this.client.beta.assistants.create({
      name: "AI Interviewer",
      instructions,
      tools: [],
      model: "gpt-4-turbo-preview",
    })
    this.thread = await this.client.beta.threads.create()
  }

  async getResponse(userMessage: string): Promise<string> {
    if (!this.assistant || !this.thread) {
      throw new Error("Assistant not initialized.")
    }

    await this.client.beta.threads.messages.create(this.thread.id, {
      role: "user",
      content: userMessage,
    })

    const run = await this.client.beta.threads.runs.createAndPoll(
      this.thread.id,
      { assistant_id: this.assistant.id }
    )

    if (run.status === "completed") {
      const messages = await this.client.beta.threads.messages.list(
        this.thread.id
      )
      const last = messages.data.find((m) => m.role === "assistant")
      if (last && last.content[0].type === "text") {
        return last.content[0].text.value
      }
    }
    return "Sorry, I couldn't process your request."
  }

  /* ───────── ultra-fast stateless path (NEW) ───────── */
  /** Returns a proper interview response in < 1 s (no threads/runs). */
  async quickResponse(userMessage: string): Promise<string> {
    const res = await this.client.chat.completions.create({
      model: "gpt-3.5-turbo-0125",          // fastest public model
      max_tokens: 120,
      temperature: 0.7,
      messages: [
        {
          role: "system",
          content:
            `You are AIVA, an AI interviewer for a ${this.candidateRole} position. 
            Respond naturally like a real interviewer. Ask relevant follow-up questions based on what the candidate said.
            Don't repeat their words - ask new questions about their experience, skills, projects, or goals.
            Keep responses conversational and under 2-3 sentences.`,
        },
        { role: "user", content: userMessage },
      ],
    })
    return res.choices[0].message.content || ""
  }
} 