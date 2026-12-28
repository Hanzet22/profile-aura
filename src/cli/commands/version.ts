import { Command } from 'commander';

export function registerVersionCommand(program: Command): void {
  program
    .command('version')
    .description('Print Profile Aura framework version')
    .action(() => {
      console.log('Profile Aura v5.0.1 (SVG-First GitHub Profile Generator)');
    });
}
