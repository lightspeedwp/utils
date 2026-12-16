#!/usr/bin/env node
/**
 * CLI entry point for the labeling agent.
 * Kept separate from labeling.agent.js so the agent module can be imported
 * as a library (e.g. from Jest) without an `import.meta` main check.
 */
import * as core from '@actions/core';
import { runLabelingAgent } from './labeling.agent.js';

runLabelingAgent().catch((e) => {
    core.setFailed(e.message);
});
