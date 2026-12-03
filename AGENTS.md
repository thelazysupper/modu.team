# Gemini API Guidelines

- Before writing Gemini API code, consult the `geminiDocs` MCP server (`gemini_search_docs` / `gemini_get_doc`) or `https://aistudio.google.com/llms.txt`.
- Always use the current Google Gen AI SDK (`google-genai` for Python, `@google/genai` for TypeScript/JavaScript). Never use legacy SDKs (`google-generativeai` or `@google/generative-ai`).
- Use the Interactions API (`client.interactions.create`) for new applications unless a specific feature requires `generateContent`.
- Use current recommended models (see https://aistudio.google.com/docs/models) and avoid deprecated models.

# Modal & Overlay Rules

- Never place modals or drawers inside `#app-shell`, `<main>`, `<section>`, or any element with `.animate-fade` or CSS `transform` (which traps `position: fixed` inside that container).
- Every modal or drawer (`fixed inset-0`) MUST be placed as a direct child of `<body>` with `fixed inset-0 w-screen h-screen` (`style="width:100vw;height:100vh;"`) so the backdrop always covers the entire fullscreen viewport.
