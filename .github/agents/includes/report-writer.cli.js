#!/usr/bin/env node
/**
 * CLI entry point for report-writer: prints the labeling report to stdout.
 * Kept separate so report-writer.js stays importable without side effects.
 */
import { generateReport } from './report-writer.js';

process.stdout.write(generateReport());
