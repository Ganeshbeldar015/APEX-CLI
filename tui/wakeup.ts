import { select, isCancel } from "@clack/prompts";
import chalk from "chalk";
import figlet from "figlet";
import process from "node:process";
import { runCLIMode } from "../modes/cli";
import { runLoginFlow } from "../modes/auth";

const BANNER_FONT = "ANSI Shadow";
const SHADOW = chalk.hex("#5b4d9e");
const FACE = chalk.hex("#ded9d9").bold;

function printBannerWithShadow(ascii: string) {
  const bannerLines = ascii.replace(/\s+$/, "").split("\n");
  const maxLen = Math.max(...bannerLines.map((line) => line.length), 0);
  const rowWidth = maxLen + 2;

  for (const line of bannerLines) {
    console.log(SHADOW(" " + line).padEnd(rowWidth));
  }

  process.stdout.write(`\x1b[${bannerLines.length}A`);

  for (const line of bannerLines) {
    console.log(FACE(line.padEnd(rowWidth)));
  }

  console.log();
}

export async function runwakeup() {
  let ascii: string;
  try {
    ascii = figlet.textSync("apex", {
      font: BANNER_FONT,
      horizontalLayout: "full",
    });
  } catch (error) {
    ascii = figlet.textSync("apex", {
      font: "Standard",
      horizontalLayout: "full",
    });
  }
  printBannerWithShadow(ascii);

  while (true) {
    const mode = await select({
      message: "Which mode would you like to proceed with?",
      options: [
        { value: "cli", label: "CLI Mode (Agent, Plan, Ask)" },
        { value: "auth", label: "🔑 Account / Model Setup (Gemini, OpenRouter)" },
        { value: "telegram", label: "Telegram Mode" },
        { value: "exit", label: "Exit" },
      ],
    });

    if (isCancel(mode) || mode === "exit") {
      console.log(chalk.dim("\n Exiting APEX CLI... \n"));
      break;
    }

    if (mode === "cli") {
      await runCLIMode();
    } else if (mode === "auth") {
      await runLoginFlow();
    } else if (mode === "telegram") {
      console.log(chalk.dim("Starting Telegram mode....."));
    }
  }
}
