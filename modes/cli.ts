import chalk from 'chalk';
import {select, isCancel} from "@clack/prompts";
import figlet from 'figlet';


import { runAgentMode } from './agent/orchestrator';

export async function runCLIMode() {
    while (true) {
        const mode = await select({
            message: 'choose CLI sub-mode',
            options: [
                { value: 'agent', label: 'Agent Mode' },
                { value: 'plan', label: 'Plan Mode' },
                { value: 'ask', label: 'Ask Mode' },
                { value: 'back', label: '<- Back to main menu ' },
            ],
        });
        
        if (isCancel(mode) || mode === 'back') return;

        if(mode === 'agent') {
            console.log(chalk.green('Agent Mode selected'));
            await runAgentMode();
        }
        if(mode === 'plan') {
            console.log(chalk.green('Plan Mode selected'));
            
        }
        if(mode === 'ask') {
            console.log(chalk.green('Ask Mode selected'));
            
        }
        if(mode !== 'agent' && mode !== 'plan' && mode !== 'ask') {
            console.log(chalk.yellow('\n That mode is not implemented yet.\n'));
        }

    }
}