# APEX CLI

A Bun-powered TypeScript CLI for the Apex build assistant.

## Requirements

- [Bun](https://bun.sh/)

## Install

```bash
bun install
```

## Run

```bash
bun run index.ts wakeup
```

If the package is linked or installed as a CLI, you can also run:

```bash
apex-build wakeup
```

## Commands

### `wakeup`

Shows the Apex banner and opens the mode picker.

Available modes:

- `CLI Mode`
- `Telegram Mode`
- `Exit`

CLI Mode currently includes:

- `Agent Mode`
- `Plan Mode`
- `Ask Mode`
- Back to the main menu

## Project Structure

```text
index.ts        CLI entry point
tui/wakeup.ts   Wakeup banner and main mode picker
modes/cli.ts    CLI sub-mode picker
```
