#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import YAML from 'yaml';
import prettier from 'prettier';

const srcDir = path.join('.github', 'automation', 'canonical');
const outDir = path.join('.github', 'automation', 'canonical', 'json');

fs.mkdirSync(outDir, { recursive: true });

for (const file of [
    'repository-categories.yml',
    'repository-names.yml',
    'labels.yml',
]) {
    try {
        const y = fs.readFileSync(path.join(srcDir, file), 'utf8');
        const j = YAML.parse(y);
        const outFile = path.join(outDir, file.replace(/\.yml$/, '.json'));
        const config = (await prettier.resolveConfig(outFile)) || {};
        const formatted = await prettier.format(JSON.stringify(j), {
            ...config,
            parser: 'json',
        });
        fs.writeFileSync(outFile, formatted);
    } catch (err) {
        console.error(`Failed to process ${file}:`, err.message);
        process.exit(1);
    }
}
console.log('Canonical JSON generated.');
