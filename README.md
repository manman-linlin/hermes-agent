<p align="center">
  <img src="assets/banner.png" alt="Hermes Agent" width="100%">
</p>

# Hermes Agent ☤ — Desktop Edition

<p align="center">
  <a href="https://github.com/manman-linlin/hermes-agent"><img src="https://img.shields.io/badge/GitHub-manman--linlin-181717?style=for-the-badge&logo=github" alt="GitHub"></a>
  <a href="https://github.com/NousResearch/hermes-agent"><img src="https://img.shields.io/badge/Original-Nous%20Research-blueviolet?style=for-the-badge" alt="Built by Nous Research"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License: MIT"></a>
</p>

**The self-improving AI agent built by [Nous Research](https://nousresearch.com), running on Windows with DeepSeek.** This is a fully self-contained course deployment of the Hermes Agent desktop application — Electron shell, React chat UI, Python backend, and model toolchain — all running locally with zero external dependencies beyond what's in the repo.

## 📸 Desktop Screenshot

<p align="center">
  <img src="assets/screenshot.png" alt="Hermes Desktop Window" width="100%">
</p>

## 🚀 Quick Start

### Prerequisites

- **Windows** (native, no WSL required)
- **Python 3.12** (Anaconda or system)
- **Node.js v24+** with npm
- **Git**

### Setup

```powershell
# 1. Clone the repository
git clone https://github.com/manman-linlin/hermes-agent.git
cd hermes-agent

# 2. Install Python dependencies
python -m venv .venv
.venv\Scripts\python -m pip install -e ".[all,dev]"

# 3. Install Node.js dependencies (at repo root)
npm ci

# 4. Configure API key
cd workspace
cp .env.example .env
# Edit .env and add your DEEPSEEK_API_KEY

# 5. Build the desktop app
cd ..\apps\desktop
npm run build
```

### Launch

```powershell
# From apps\desktop directory, clear VS Code env interference
$env:ELECTRON_RUN_AS_NODE = $null
$env:HERMES_HOME = "D:\path\to\hermes-agent\workspace"
$env:HERMES_DESKTOP_HERMES_ROOT = "D:\path\to\hermes-agent"
npx electron .
```

Or use the portable launcher:

```powershell
.\run.ps1          # Interactive CLI mode
.\run.ps1 gateway  # Start messaging gateway
.\run.ps1 doctor   # System diagnostic
```

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│              Hermes Desktop (4-process)              │
├─────────────────────────────────────────────────────┤
│  React Renderer  ←→  Preload Bridge  ←→  Electron  │
│  (@assistant-ui)     (contextBridge)     Main Proc  │
│        │                                     │      │
│        │  WebSocket (JSON-RPC 2.0)           │ REST │
│        ▼                                     ▼      │
│           Hermes Python Backend (hermes serve)       │
│           ├─ tui_gateway/server.py                   │
│           ├─ run_agent.py (AIAgent)                  │
│           ├─ tools/ (50+ tools)                      │
│           └─ agent/ (adapters, memory, cache)        │
│                  │                                   │
│                  ▼                                   │
│        DeepSeek API (deepseek-chat)                  │
└─────────────────────────────────────────────────────┘
```

## ✨ Features

| Category | Details |
|----------|---------|
| **Chat** | Streaming responses, live tool activity, structured output |
| **Tools** | Terminal, file ops, code execution, web search, delegation |
| **Skills** | Built-in 18 categories + optional 19 categories |
| **Memory** | Cross-session recall, FTS5 search, user profiling |
| **Cron** | Natural-language scheduled tasks with multi-platform delivery |
| **Gateway** | Telegram, Discord, Slack, WhatsApp, Signal, WeChat, QQ |
| **Profiles** | Multi-instance isolation with per-profile config/secrets |
| **Plugins** | Extensible via plugin system (honcho, mem0, kanban, …) |

## 📁 Project Structure

```
hermes-agent/
├── run_agent.py              # AIAgent core conversation loop
├── model_tools.py            # Tool orchestration
├── cli.py                    # Interactive CLI
├── agent/                    # Agent internals (118 files)
├── tools/                    # Tool implementations (80+ files)
├── gateway/                  # Messaging gateway + platform adapters
├── plugins/                  # Plugin system (memory, kanban, …)
├── skills/                   # Built-in skills (18 categories)
├── optional-skills/          # Optional skills (19 categories)
├── cron/                     # Scheduled job engine
├── apps/
│   ├── desktop/              # Electron desktop app
│   │   ├── src/              # React renderer
│   │   ├── electron/         # Main process (main.ts, preload.ts)
│   │   └── scripts/          # Build tooling
│   └── shared/               # JSON-RPC client library
├── workspace/                # HERMES_HOME (config, secrets, sessions)
├── assets/                   # Icons, banners, screenshots
└── tests/                    # Pytest suite (~900 files)
```

## 🔧 Environment

| Component | Version |
|-----------|---------|
| Python | 3.12.7 |
| Node.js | 24.18.0 |
| Electron | 40.10.2 |
| TypeScript | 6.0.3 |
| Vite | 8.1.0 |
| DeepSeek API | deepseek-chat → v4-flash |

## 📄 License

MIT — Built by [Nous Research](https://nousresearch.com). Forked and deployed by [@manman-linlin](https://github.com/manman-linlin).

---

<p align="center">
  <b>Hermes Agent — The self-improving AI agent that runs anywhere.</b>
</p>
