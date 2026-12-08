# Instructions for AI agents and contributors

## Project boundary and external actions
- Work only inside this project directory: `Real-time collaboration` (the repository root).
- Do not inspect, create, modify, move, or delete files outside this directory. Do not follow a task into a parent or sibling directory.
- Never push to GitHub or any other Git remote. Do not run `git push`, publish releases, deploy, or send project contents to external services.
- Do not run GitHub CLI or remote Git operations unless the user explicitly asks for a specific read-only operation. Local Git inspection is allowed only when relevant.
- Do not commit, reset, clean, or rewrite Git history unless explicitly requested.
- Do not claim that these instructions technically constrain other tools or agents; follow them as project rules. If a request appears to conflict, keep work within the folder and explain the constraint.

## Project overview
- This is a real-time collaboration platform scaffold.
- `frontend/` is a React + TypeScript app built with Vite.
- `backend/` is a TypeScript Node.js service using Express and Socket.IO.
- Root scripts coordinate development and builds using npm workspaces.

## Implementation guidelines
- Keep frontend and backend code in their respective directories; shared contracts can later go in a dedicated root `shared/` package.
- Use TypeScript, small focused modules, and clear names. Keep client-facing configuration separate from server secrets.
- Never put credentials or secrets in source control. Use `.env` locally and update `.env.example` when configuration changes.
- Validate and authorize incoming server actions before adding persistence or collaboration features.
- Preserve existing user work. Inspect files before changing them and make focused edits.
- Do not install dependencies or run tests/builds unless asked or needed to fulfill the current task. If a command is needed, explain what it does and keep its file effects inside this directory.
- Report files changed and checks actually performed. Do not claim checks passed if they were not run.

## Getting started
1. Install Node.js (LTS) and npm.
2. From the project root run `npm install`.
3. Run both apps with `npm run dev`.
4. Frontend: `http://localhost:5173`; backend health endpoint: `http://localhost:3001/health`.

Use `npm run build` for the workspace build and `npm run typecheck` for TypeScript checks.
