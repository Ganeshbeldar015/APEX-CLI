#!/usr/bin/env bun
import { Command } from 'commander';
import { runwakeup } from './tui/wakeup';

const program = new Command();
program
    .name('apex-build')
    .description('apex cli yt')
    .version('0.0.1');

program
.command("wakeup")
.description("shows the banner and pick cli or telegram mode")
.action(
    async()=>{
       await runwakeup();
    }
);

await program.parseAsync(process.argv);

