#!/usr/bin/env node
// sync-version.cjs: Set package.json version from VERSION file
const fs = require("fs");
const path = require("path");

const DEFAULT_ROOT = path.resolve(__dirname, "../../..");

/**
 * Sync the `version` field of <root>/package.json with <root>/VERSION.
 * @param {string} [root] - Repository root (injectable for tests).
 * @returns {string} The version found in the VERSION file.
 */
function main(root = DEFAULT_ROOT) {
  const versionFile = path.join(root, "VERSION");
  const pkgFile = path.join(root, "package.json");

  if (!fs.existsSync(versionFile)) {
    throw new Error(`VERSION file not found in ${root}`);
  }

  const version = fs.readFileSync(versionFile, "utf8").trim();
  const pkg = JSON.parse(fs.readFileSync(pkgFile, "utf8"));

  if (pkg.version !== version) {
    pkg.version = version;
    fs.writeFileSync(pkgFile, JSON.stringify(pkg, null, 2) + "\n");
    console.log(`package.json version updated to ${version}`);
  } else {
    console.log("package.json version already matches VERSION file.");
  }

  return version;
}

if (require.main === module) {
  main();
}

module.exports = { main };
