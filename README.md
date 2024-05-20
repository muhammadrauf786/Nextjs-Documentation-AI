# Next.js Documentation AI

A beautifully styled (Tailwind + MDX) documentation template equipped with a built-in "Ask AI" search bar. The application leverages Retrieval-Augmented Generation (RAG) by dynamically parsing local `.mdx` files, passing relevant context to the Vercel AI SDK, and streaming cited answers directly back to the user.

## Features
- **MDX Rendering:** Seamlessly renders rich markdown documentation using `next-mdx-remote`.
- **RAG Architecture:** Searches local documentation context before querying the LLM to prevent hallucinations.
- **Vercel AI SDK:** Provides real-time, streaming text responses character-by-character for a smooth user experience.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables in `.env.local`:
   ```
   OPENAI_API_KEY=your_openai_api_key
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

**Author:** Muhammad Rauf
