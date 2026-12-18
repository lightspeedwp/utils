#!/usr/bin/env node
/**
 * CLI entry point for the planner agent.
 * Kept separate from planner.agent.js so the agent module stays importable
 * from Jest without an `import.meta` main check.
 */
import { run } from './planner.agent.js';

run();
