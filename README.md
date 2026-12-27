# Next.js Documentation AI: Ask AI Docs Sketch

Documentation AI sketch for Next.js: MDX document page shape, Ask AI search modal, and a chat route that keyword matches local MDX files before streaming a model answer.

Full write-up: https://muhammadrauf.com/nextjs-documentation-ai-rag-mdx-search/

## Honest scope, read first

Checked on 2026-12-27 by static trace. Dependencies, the application, and the model were not run. There are no tests.

The repository ships no documentation. There is no docs folder and no MDX file, while the home page redirects to an introduction slug and the sidebar links introduction, quickstart, and components pages that do not exist.

The application cannot assemble as committed: no root layout, global stylesheet, Tailwind or PostCSS configuration, TypeScript configuration for the component alias, lockfile, public folder, environment example, or tests, the component barrel file is empty, and the chat route, document page, and search modal contain escaped template literals. Treat this as product shape material to copy into a real application.

Retrieval is a keyword heuristic, not semantic RAG. Every top level MDX file containing any query word longer than three characters matches, and the first 1,000 characters of each match are appended to the prompt. There is no section chunking, ranking, top two limit, token budget, relevance threshold, index, or cache, and nested folders are ignored. The answer can therefore be grounded in page openings while the relevant section sits later in the file.

Citations are absent. Filenames enter the prompt, but citation output is never requested, returned, or rendered, and chunks carry no title, heading path, URL, or version. The system prompt asks for strict grounding, but nothing verifies the answer, and a no match question still calls the model.

The no key mock response labels itself as a mock, which is good, but it ignores the question and context and returns the same sentence every time.

The search modal advertises Ctrl K with no keyboard listener. It has no dialog semantics, escape close, focus trap, stop, retry, or error state, two mounted copies keep separate chat state, and assistant replies render as plain text without Markdown, code formatting, or source links.

The MDX component map covers only basic headings, paragraphs, links, code, lists, and blockquotes. No frontmatter, table of contents, heading anchors, syntax highlighting, tables, images, previous and next navigation, edit link, or version handling. The slug is joined into a file path with no allowlist visible in the trace, so traversal behaviour needs testing before deployment.

The chat route is open with no authentication, rate limit, length cap, or privacy notice. Client supplied message roles are forwarded, malformed requests are not validated, documentation text enters the system prompt verbatim, provider errors are unhandled, and the model and SDK versions are old and hardcoded.

## What exists

- Home redirect and dynamic document page shape with hardcoded sidebar
- MDX wrapper with a small component map
- Ask AI modal shape with streamed plain text replies
- Chat route shape with keyword context, labelled mock, and model modes

## Installation

```bash
git clone https://github.com/muhammadrauf786/Nextjs-Documentation-AI.git
cd Nextjs-Documentation-AI
npm install
npm run dev
```

The documented start will fail as committed, and there are no documents to serve. Supply the application shell, configuration, and MDX content first, then rebuild ingestion, retrieval, citations, and route protection before calling it documentation AI.

## Build order

1. Assemble the app: layout, styles, configuration, lockfile, environment example, runnable start, tests.
2. Ship sample MDX pages matching the sidebar, frontmatter parsing, generated navigation, slug allowlist, metadata, heading anchors, table of contents.
3. Complete MDX rendering: tables, images, ordered lists, callouts, syntax highlighted code with copy buttons.
4. Ingest at build time by heading section, keeping code with explanations, storing title, heading path, URL, version, and content hash per chunk.
5. Hybrid keyword and embedding retrieval with reranking, relevance threshold, top few chunks, and a token budget.
6. Structured answers with numbered source links, safe Markdown rendering, and a no answer response below threshold without a model call.
7. Real search dialog: working Ctrl K, escape close, focus management, shared state, stop, retry, errors, feedback.
8. Protect the route: server built roles, validation, rate limits, length caps, privacy notice, current configurable model, safe errors.
9. Treat docs as untrusted prompt input and review contributed MDX before rendering or prompting.
10. Evaluate retrieval recall, citation accuracy, refusal accuracy, and latency on a maintained question set.

## Testing

Needed coverage: missing and nested docs, answers located late in long pages, weak match refusal, citation links, malformed requests, keyboard only search, sample mode labelling, and narrow screens.

## Limitations

- No docs folder or MDX content shipped, sidebar pages missing
- Cannot assemble as committed, missing shell and configuration
- Keyword matching over file openings, no chunking, ranking, or threshold
- No citations, source links, evaluation, or answer verification
- Ctrl K decoration, weak modal accessibility, plain text answers
- Open route, client supplied roles, unhandled provider errors

## Contributing

See CONTRIBUTING.md. Synthetic documentation only in issues and tests, never private product docs or keys.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file, unchanged.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/
