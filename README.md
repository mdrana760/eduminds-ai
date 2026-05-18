# EduMind AI — Advanced AI Learning Platform

An AI-powered educational platform built with **React + Vite + Tailwind CSS + Google Gemini**.

## ✨ Features

- 🤖 AI tutoring powered by Google Gemini 2.0 Flash
- 💬 Multi-turn conversations with chat history (persisted locally)
- 📚 Topic explorer with 8 subjects
- ⚡ Real-time streaming responses
- 🎨 Beautiful dark UI with animations (Framer Motion)
- 🔑 Your own API key — no backend needed

---

## 🚀 Quick Start (Local)

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/edumind-ai.git
cd edumind-ai

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) and enter your **Google Gemini API key** in Settings.

Get a free API key from [Google AI Studio](https://aistudio.google.com/app/apikey).

---

## 🌐 Deploy to GitHub Pages

### Automatic (GitHub Actions)

1. Push this repo to GitHub
2. Go to **Settings → Pages → Source** → select **GitHub Actions**
3. Every push to `main` will auto-deploy

### Manual build

```bash
npm run build
# Outputs to /dist — deploy that folder anywhere
```

---

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| React 19 | UI framework |
| Vite 7 | Build tool |
| Tailwind CSS 4 | Styling |
| Framer Motion | Animations |
| Zustand | State management |
| React Router v7 | Routing |
| Google Gemini SDK | AI API |
| React Markdown | Render AI responses |

---

## 📁 Project Structure

```
src/
├── pages/
│   ├── Home.tsx        # Landing page
│   ├── Chat.tsx        # AI chat interface
│   ├── Learn.tsx       # Topic explorer
│   └── NotFound.tsx    # 404 page
├── store/
│   └── chatStore.ts    # Zustand state (conversations, API key)
├── lib/
│   ├── gemini.ts       # Google Gemini API wrapper
│   └── utils.ts        # Utility functions
├── App.tsx             # Router setup
├── main.tsx            # Entry point
└── index.css           # Global styles + Tailwind
```

---

## 🔑 API Key Security

Your API key is stored **only in your browser's localStorage**. It is never sent to any server other than Google's Gemini API directly from your browser.
