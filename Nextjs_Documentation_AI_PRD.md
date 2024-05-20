# Product Requirements Document (PRD)

**Project Title:** Next.js Documentation AI
**Category:** React/Next.js - Web Applications
**Target Audience:** Open Source Maintainers, Developer Relations.

## 1. Executive Summary & Objective
Modern docs sites need AI search. The "Next.js Documentation AI" is a beautifully styled (Tailwind + Nextra/MDX) documentation template. It features a built-in "Ask AI" search bar. The backend indexes all `.mdx` files in the repository, and when a user asks a question, it uses Retrieval-Augmented Generation (RAG) to stream back an answer cited directly from the docs.

## 2. Core Features & Capabilities
- **MDX Rendering:** Next.js native MDX support to write documentation using React components inside Markdown.
- **RAG Architecture:** A Next.js API route that loads the local `.mdx` files, chunks them, and performs a simple semantic search (or exact keyword matching for a lightweight version).
- **Vercel AI SDK:** Uses the `ai` package to stream the LLM response back to the client UI character-by-character for a fast UX.

## 3. Technical Specifications & Architecture
- **Language/Framework:** TypeScript, React, Next.js.
- **Paradigm:** Static Site Generation & AI Search.
- **Dependencies:** `next-mdx-remote`, `ai`, `openai`.

### 3.1 Required Directory Structure
```text
Nextjs_Documentation_AI/
├── Nextjs_Documentation_AI_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── app/
│   ├── page.tsx
│   ├── docs/
│   │   └── [slug]/page.tsx
│   ├── api/chat/route.ts
├── components/
│   ├── SearchBar.tsx
│   └── MdxWrapper.tsx
└── public/
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Developer Docs / Framework" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Setup Next.js MDX documentation site`.
  - **Commit 2:** Message: `Add Markdown parser and dynamic routing for docs pages`.
  - **Commit 3:** Message: `Integrate Vercel AI SDK and RAG search endpoint`.

## 5. Security & Edge Cases
- **Token Exhaustion on RAG:** Sending the entire docs folder to the LLM on every search will fail. The API MUST chunk the `.mdx` files and only append the top 2 most relevant chunks to the system prompt as context before generating the answer.
