#!/usr/bin/env node
/**
 * ============================================================================
 * Script Name: labeler-utils.js
 * Location: scripts/utility/labeler-utils.js
 * Description: Utility functions for parsing and applying labeler.yml rules.
 * Version: v1.0.0
 * Author: LightSpeed WP Team
 * License: GPL v3 or later
 * Usage: Import for labeler rule integration.
 * ============================================================================
 */
import jsYaml from 'js-yaml';

/**
 * Fetch labeler.yml from org repo and parse it.
 * Returns: Object mapping label → rule patterns (file globs, branch, etc.)
 */
async function fetchLabelerRules(
    octokit,
    owner = 'lightspeedwp',
    repo = '.github',
    path = '.github/labeler.yml'
) {
    const res = await octokit.rest.repos.getContent({ owner, repo, path });
    const yamlStr = Buffer.from(res.data.content, 'base64').toString();
    return jsYaml.load(yamlStr);
}

/**
 * Convert a minimatch-style glob into an anchored regular expression.
 * Supports `**` (any path segments, including none), `*` (within one
 * segment) and `?` (one character within a segment); everything else is
 * matched literally.
 * @param {string} glob - Glob pattern from labeler.yml.
 * @returns {RegExp} Anchored regular expression.
 */
function globToRegExp(glob) {
    let re = '';
    for (let i = 0; i < glob.length; i++) {
        const c = glob[i];
        if (c === '*') {
            if (glob[i + 1] === '*') {
                while (glob[i + 1] === '*') i++;
                if (glob[i + 1] === '/') {
                    re += '(?:.*/)?';
                    i++;
                } else {
                    re += '.*';
                }
            } else {
                re += '[^/]*';
            }
        } else if (c === '?') {
            re += '[^/]';
        } else if ('|\\{}()[]^$+?.'.includes(c)) {
            re += '\\' + c;
        } else {
            re += c;
        }
    }
    return new RegExp('^' + re + '$');
}

/**
 * Apply labeler rules based on file changes and branch.
 * Returns: Array of label names to apply.
 */
function applyLabelerRules(labelerRules, changedFiles, branch) {
    const labels = new Set();
    for (const [label, ruleObj] of Object.entries(labelerRules)) {
        if (
            ruleObj['changed-files'] &&
            ruleObj['changed-files']['any-glob-to-any-file']
        ) {
            for (const glob of ruleObj['changed-files'][
                'any-glob-to-any-file'
            ]) {
                const regex = globToRegExp(glob);
                if (changedFiles.some((path) => regex.test(path))) {
                    labels.add(label);
                }
            }
        }
        if (ruleObj['head-branch']) {
            for (const branchPattern of ruleObj['head-branch']) {
                const regex = new RegExp(
                    branchPattern.replace(/\^/g, '').replace(/\*/g, '.*')
                );
                if (branch && regex.test(branch)) {
                    labels.add(label);
                }
            }
        }
    }
    return Array.from(labels);
}

export { fetchLabelerRules, applyLabelerRules };
