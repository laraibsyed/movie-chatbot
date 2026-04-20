# 🎭 Movie Character Chatbot

A minimal GenAI web app where users can chat with iconic movie characters — each powered by prompt-engineered personalities.

## 🚀 Features

* Select a character (Batman, Iron Man, Joker)
* Chat in real-time with AI responses **in character**
* Lightweight, fast, and fully serverless

## 🧠 Tech Stack

* **Frontend/Backend:** Next.js (App Router)
* **LLM:** LLaMA 3.1 8B via Groq API
* **Tracing & Observability:** LangSmith
* **Deployment:** Vercel

## ⚙️ How It Works

User input is sent to an API route, where a **character-specific system prompt** is injected before calling the Groq LLM. The model generates a response while maintaining strict role-play consistency.

## 🛠️ Run Locally

```bash
npm install
npm run dev
```

Create a `.env.local` file:

```
GROQ_API_KEY=your_key_here
```

## 🌐 Deployment

Deployed on Vercel with environment variables configured in the dashboard.

## 📌 Notes

* No database, no RAG — pure prompt engineering
* Designed for speed, simplicity, and reliability in constrained environments (e.g., exams)

---

Built for rapid prototyping and demonstrating applied GenAI concepts.
