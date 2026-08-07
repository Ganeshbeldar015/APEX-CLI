#!/usr/bin/env bun
import { Command } from 'commander';
import { runwakeup } from './tui/wakeup';

const program = new Command();

program
  .name('apex')
  .description('APEX CLI - AI-powered agent and task assistant')
  .version('0.0.1')
  .action(async () => {
    await runwakeup();
  });

program
  .command('wakeup')
  .description('Shows the banner and launcher menu')
  .action(async () => {
    await runwakeup();
  });

await program.parseAsync(process.argv);
