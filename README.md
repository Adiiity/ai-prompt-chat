# 🧠 AI Prompt Chat App

A lightweight **AI-integrated web app** built with **Next.js (React + TypeScript)** and **OpenAI API**.  
Users can enter prompts, send them to an AI model, and view responses instantly — complete with saved chat history.

---

## 🚀 Features

✅ Clean, responsive UI (TailwindCSS)  
✅ Input prompt + AI-generated response  
✅ Secure backend route (API key not exposed to client)  
✅ Persistent prompt history using `localStorage`  
✅ Left drawer for quick access to previous prompts  
✅ Click a past prompt to reload its conversation  
✅ Clear history and reset functionality  
✅ Fully typed (TypeScript) with Next.js App Router

---

## 🛠️ Tech Stack

| Layer | Technology |
|--------|-------------|
| **Frontend** | Next.js (React, TypeScript, App Router) |
| **Styling** | Tailwind CSS |
| **AI API** | OpenAI SDK |
| **State Management** | React Hooks (`useState`, `useEffect`) |
| **Data Persistence** | Browser `localStorage` |
| **Build Tooling** | Vite/Next.js built-in |
| **Deployment (optional)** | Vercel |

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```bash
git clone https://github.com/<your-username>/ai-prompt-chat.git
cd ai-prompt-chat
