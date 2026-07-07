import { isCancel, text} from "@clack/prompts";
import chalk from "chalk";
import { defaultAgentConfig } from "./types";
import { ActionTracker } from "./action-tracker";
import { ToolExecutor } from "./tool-executor";
import { createAgentTools } from "./agent-tools"; 
import { stepCountIs, ToolLoopAgent } from "ai";
import { getAgentModel } from "../../ai";


export async function runAgentMode() {
console.log(chalk.bold("\nAgent Mode\n"));
const goal = await text({
  message: "What would you like the agent to do?",
  placeholder: "Concreate task for this codebase....",
});


    if(isCancel(goal) || !goal.trim()) return; 

    const config = defaultAgentConfig();
    const tracker = new ActionTracker();
    const executor = new ToolExecutor(tracker, config);
    const tools = createAgentTools(executor);

    const agent = new ToolLoopAgent({
        model: getAgentModel(),
        stopWhen: stepCountIs(40),
        instructions:
          `workspace root: ${config.codebasePath}\n` +
          `All mutations are staged until approved`,
        tools,
    });
}
