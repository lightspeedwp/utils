#!/usr/bin/env node
/**
 * CLI entry point for the reviewer agent.
 * Kept separate from reviewer.agent.js so the agent module stays importable
 * from Jest without an `import.meta` main check.
 */
import { run } from "./reviewer.agent.js";

run();
