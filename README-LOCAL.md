# Kompl Frontend Demo Guide

This file documents the minimal frontend-only demo setup for this repository.

## What this demo covers

- The Next.js frontend located in `app/`
- Local development of the UI without the full Kompl backend stack
- The `dev:local` script that runs the app in demo mode using a local SQLite file and no external API keys

## Not required for this demo

- Docker and Docker Compose
- `kompl` CLI installation
- `.env` configuration or API keys
- `mcp-server`

## Requirements

### Quick install (recommended)

**macOS / Linux / WSL / Git Bash:**

```bash
curl -fsSL https://raw.githubusercontent.com/tuirk/Kompl/main/install.sh | bash
```

**Windows (PowerShell):**

```powershell
irm https://raw.githubusercontent.com/tuirk/Kompl/main/install.ps1 | iex
```

The installer pre-flights Docker, Node 24, disk, and RAM, clones the repo, and hands off to `setup.js` for the API-key prompts. If anything's missing it fails fast with a copy-paste fix.

Prefer to inspect the script before running it? Download with `curl -fsSLO` (or `iwr -OutFile` on PowerShell), open it in your editor, then run with `bash install.sh` (or `.\install.ps1`).

### Manual install

```bash
git clone ...
cd kompl
node setup.js
```

- Node.js >= 24
- `npm`
- `python3` (used by the `dev:local` script to initialize the local SQLite DB)

## Run the frontend demo (USING ONLY this after setup)

```bash
cd @/Kompl/app
npm install
npm run dev:local
```

This starts the Next.js app in local demo mode with the following behavior:

- creates `./data/db/kompl.db`
- runs `python3 ../scripts/migrate.py`
- starts the frontend with `CHAT_DEMO_NO_BACKEND=1`

Then open the app in your browser at:

```bash
http://localhost:3000
```

## If the demo fails to start

Check these points:

- `node --version` shows `v24.x.x` or newer
- `npm install` completed successfully in `app/`
- `python3` is installed and available in your shell
- the path contains spaces and parentheses, so use proper quoting when changing directories

## Useful commands

From `app/`:

```bash
npm install
npm run dev:local
npm run build
npm test
```

## Key frontend dependencies

The frontend demo depends on the packages in `app/package.json`:

- `next`
- `react`
- `react-dom`
- `better-sqlite3`
- `jszip`
- `lucide-react`
- `marked`
- `react-force-graph-2d`
- `undici`

## Notes

- This guide is intentionally limited to the frontend demo only.
- If you later want the full Kompl stack, the root README explains the Docker and CLI-based setup.
