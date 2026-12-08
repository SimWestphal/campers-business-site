---
name: research
description: Run a research task from context/research/<name>.md and write documentation
argument-hint: <prompt-name>
---

# Research

Task: $ARGUMENTS

1. If empty, error: "Usage: /research <prompt-name>".
2. Read `context/research/$ARGUMENTS.md`. If missing, error with the expected path.
3. The prompt file defines: **Output** (target path, default `docs/`), **Research** (questions), **Include** (required details), **Sources** (files, MCPs, URLs).
4. Investigate with read-only tools, Context7 / official docs, and database MCPs (development branch only). Use subagents for broad codebase sweeps.
5. Write the findings to the output path. Cite sources (file paths, URLs, doc versions).
6. Summarize the key findings in chat.

Rules: documentation only. No source code changes, no branches, no commits.
