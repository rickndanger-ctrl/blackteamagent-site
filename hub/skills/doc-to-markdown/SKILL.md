---
name: doc-to-markdown
description: Convert local PDF, DOCX, XLSX, PPTX, HTML, and EPUB documents into clean Markdown with bt-doc (markitdown).
---
# Local document ingestion (`bt-doc`)
- Use `bt-doc` to turn binary office files and PDFs (`.pdf`, `.docx`, `.xlsx`, `.pptx`, `.epub`, `.html`) into clean, readable Markdown locally with no cloud API.
- For medium or large documents, write to a file first so you can inspect size and read targeted sections:
  `bt-doc /path/to/spec.pdf --out /tmp/spec.md --json`
- For short files, omit `--out` to print bounded Markdown directly to stdout (capped by `--max-chars`, default 40,000).
- Check the returned `characters` and `lines` counts before reading the entire Markdown output into a local model's context.
- For scanned image-only PDFs with no embedded text layer, warn the user that OCR is required rather than guessing missing text.
- Never upload private documents or sensitive business files to external converters when `bt-doc` handles them locally.
