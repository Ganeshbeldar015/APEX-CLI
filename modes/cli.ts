import chalk from "chalk";
import { select, isCancel } from "@clack/prompts";
import { runAgentMode } from "./agent/orchestrator";
import { ensureAuthenticated } from "./auth";

export async function runCLIMode() {
  while (true) {
    const mode = await select({
      message: "Choose CLI sub-mode",
      options: [
        { value: "agent", label: "Agent Mode" },
        { value: "plan", label: "Plan Mode" },
        { value: "ask", label: "Ask Mode" },
        { value: "back", label: "<- Back to main menu" },
      ],
    });

    if (isCancel(mode) || mode === "back") return;

    if (mode === "agent") {
      const isAuth = await ensureAuthenticated();
      if (!isAuth) continue;

      console.log(chalk.green("\nAgent Mode selected"));
      await runAgentMode();
    } else if (mode === "plan" || mode === "ask") {
      const isAuth = await ensureAuthenticated();
      if (!isAuth) continue;

      console.log(chalk.yellow(`\n${mode.toUpperCase()} Mode is coming soon!\n`));
    }
  }
}