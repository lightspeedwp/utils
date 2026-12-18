/**
 * @fileoverview Utilities for loading and resolving canonical issue types and their aliases.
 * @module type-lookup
 */

import fs from 'fs';
import yaml from 'js-yaml';

/**
 * Loads and parses issue types from a YAML file.
 * @param {string} [issueTypesYmlPath='.github/issue-types.yml'] - Path to issue-types YAML.
 * @returns {Array<Object>} Array of issue type definitions.
 */
function loadIssueTypes(issueTypesYmlPath = '.github/issue-types.yml') {
    const yml = fs.readFileSync(issueTypesYmlPath, 'utf8');
    return yaml.load(yml).issue_types || [];
}

/**
 * Build type alias map from types config.
 * Maps each type's name, label and aliases (lower-cased) to its canonical label.
 * @param {Array<object>} types
 * @returns {Object}
 */
function buildTypeAliasMap(types) {
    const aliasMap = {};
    if (!types) return aliasMap;
    for (const type of types) {
        if (!type) continue;
        const canonical = type.label || type.name;
        if (type.name) aliasMap[type.name.toLowerCase()] = canonical;
        if (type.label) aliasMap[type.label.toLowerCase()] = canonical;
        if (type.aliases) {
            for (const alias of type.aliases) {
                aliasMap[alias.toLowerCase()] = canonical;
            }
        }
    }
    return aliasMap;
}

/**
 * Finds the canonical type for a given type name or alias.
 * @param {string} type - The type name or alias to look up.
 * @param {Object} aliasMap - Alias mapping object.
 * @returns {string|null} Canonical type label or null if not found.
 */
function findStandardType(type, aliasMap) {
    if (!type || !aliasMap) return null;
    return aliasMap[String(type).toLowerCase()] || null;
}

export { loadIssueTypes, buildTypeAliasMap, findStandardType };
