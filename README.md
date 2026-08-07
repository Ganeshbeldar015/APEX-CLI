# APEX CLI

A Bun-powered TypeScript CLI for the Apex build assistant.

## Requirements

- [Bun](https://bun.sh/) (v1.0.0 or higher)

## Installation & Setup

1. **Install dependencies:**
   ```bash
   bun install
   ```

2. **Link the CLI globally (Optional but recommended):**
   To register the `apex-build` command globally on your machine:
   ```bash
   bun link
   ```

## Usage

### Running via Bun
```bash
bun run index.ts wakeup
```

### Running via linked CLI command
If you executed `bun link`:
```bash
apex-build wakeup
```

> **Note:** If `apex-build` throws a `Module not found` error, run `bun link` inside the project directory to update the global link path.

## Commands & Modes

### `wakeup`
Displays the APEX ASCII banner and launches the interactive mode selection menu.

Available Modes:
- **CLI Mode**: Interactive sub-modes for AI agent tasks:
  - `Agent Mode`: Execute agent workflows with live tool logging and action tracking.
  - `Plan Mode`: Generate detailed technical plans.
  - `Ask Mode`: Q&A and general assistance.
- **Telegram Mode**: Telegram bot integration mode.
- **Exit**: Quit the CLI application.

## Project Structure

```text
.
├── index.ts                # CLI entry point (Commander setup)
├── ai/                     # AI provider & model configurations
│   ├── ai.config.ts        # OpenRouter / LLM configuration
│   └── index.ts            # AI exports
├── modes/                  # Mode handlers
│   ├── cli.ts              # CLI sub-mode picker menu
│   └── agent/              # Agent Mode implementation
│       ├── action-tracker.ts # Action execution tracker
│       ├── agent-tools.ts    # Agent tool definitions
│       ├── orchestrator.ts   # Agent loop orchestrator & execution
│       ├── tool-executor.ts  # Tool execution engine
│       └── types.ts          # Agent TypeScript definitions
└── tui/                    # Terminal UI components
    └── wakeup.ts           # Wakeup ASCII banner and main mode picker
```

