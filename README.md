# TRUSTLENS

Evidence-first AI verification agent. Paste a suspicious message or URL, then review a claim-by-claim evidence report before you act.

## Run locally

1. Copy `server/.env.example` to `server/.env` and add a [Gemini API key](https://aistudio.google.com/apikey).
2. From this folder:

```bash
npm install
npm run dev
```

3. Open [http://localhost:5173](http://localhost:5173).

The sample report works without an API key. Live investigations need `GEMINI_API_KEY`.

## Stack

- Frontend: React, TypeScript, Tailwind CSS
- Backend: Node.js, Express
- AI: Gemini (claim extraction and evidence comparison)
- Retrieval: submitted URL fetch + public web search snippets
- Storage: local JSON (swapable for PostgreSQL later)  
