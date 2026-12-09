# AI Chat Assistant

A simple chat web app where you can ask study questions and get short answers from Google Gemini.
I built this project to learn how a React frontend talks to a Node.js backend, and how to use an AI API safely.

![Screenshot](screenshot.png) <!-- TODO: add a screenshot of the chat page here -->

## What it does

- You type a question and press **Enter** (or click **Send**).
- The app shows "Thinking..." while it waits for the answer.
- The answer from Gemini appears in the chat (max 3 short points).
- If something goes wrong (server down, AI busy), a friendly error message is shown.
- If no API key is set, the backend runs in **demo mode** and just repeats your message, so you can still test the UI.

## Tech used

- **Frontend:** React (Vite), JavaScript, CSS
- **Backend:** Node.js, Express, dotenv
- **AI:** Google Gemini API (REST, called with `fetch`)

## Project structure

```
ai-chat-assistant/
  backend/
    server.js                  -> creates the Express app and starts it
    config/index.js            -> reads .env (key, model, port) and the limits
    routes/chat.js             -> POST /api/chat
    controllers/chatController.js -> checks the message, sends back { reply }
    services/geminiService.js  -> calls Gemini (system prompt, 20 s timeout, 1 retry)
    middleware/errorHandler.js -> turns errors into friendly 503/500 messages
    utils/formatHistory.js     -> last 6 messages -> Gemini format
    .env.example
    package.json
  frontend/
    index.html
    vite.config.js             -> proxies /api to the backend
    src/
      main.jsx
      App.jsx                  -> page layout
      components/
        ChatWindow.jsx         -> the chat box, scrolls to the newest message
        MessageList.jsx
        MessageBubble.jsx
        ChatInput.jsx          -> text box + Send button
        Loader.jsx             -> "Thinking..." bubble
      hooks/useChat.js         -> messages, loading, error, sendMessage
      services/api.js          -> fetch to /api/chat + error messages
      utils/constants.js       -> welcome message and error texts
      styles/                  -> index.css, App.css, ChatWindow.css, ChatInput.css
    package.json
```

### Where things live

- The Gemini call, the system prompt, the timeout and the retry are in `backend/services/geminiService.js`.
- How many old messages are sent (6) and the timeout (20 s) are set in `backend/config/index.js`.
- Input checks (empty message -> 400) and demo mode are in `backend/controllers/chatController.js`.
- All chat state on the frontend is in the `useChat` hook (`frontend/src/hooks/useChat.js`).
- The only `fetch` call in the frontend is in `frontend/src/services/api.js`.

## How to run

You need Node.js 18 or newer (for the built-in `fetch`).

**1. Backend**

```bash
cd backend
npm install
cp .env.example .env     # on Windows: copy .env.example .env
# open .env and paste your Gemini API key (from Google AI Studio)
npm start
```

The server starts on http://localhost:5000. Without a key it runs in demo mode.

**2. Frontend** (in a second terminal)

```bash
cd frontend
npm install
npm run dev
```

Open the link Vite prints (usually http://localhost:5173).

## How it works

1. React keeps the list of messages in state.
2. When I send a message, the frontend calls `POST /api/chat` with `{ message, history }`.
3. Vite's dev proxy forwards `/api` to the Express server.
4. The server adds a system instruction ("You are a helpful study assistant...") and the last few messages,
   then calls the Gemini `generateContent` endpoint.
5. The server sends back `{ reply }` and React adds it to the chat.

Some extra things the server does:
- Returns **400** if the message is empty.
- Stops waiting after **20 seconds** (AbortController).
- **Retries once** if there is a network error or a 5xx error from Gemini.
- Returns a friendly **503/500** error message if it still fails.

## What I learned

- **Keep the API key on the server.** If the key is in React code, anyone can see it in the browser.
  So the key is only in the backend `.env` file, and `.env` is in `.gitignore`.
- **Prompts matter.** A short system instruction made the answers much shorter and easier to read.
  Sending the last few messages lets the AI remember the conversation.
- **Loading and error states.** APIs can be slow or fail, so the UI needs a "Thinking..." message,
  a disabled button while waiting, and a clear error message instead of just breaking.
- How a dev proxy avoids CORS problems during development.

## Next steps

- Show answers with Markdown formatting (bold, lists, code).
- Stream the answer word by word instead of waiting for the full reply.
- Save chat history in localStorage so it stays after a refresh.
- Add a "Clear chat" button and dark mode.
- Deploy the frontend and backend online.
