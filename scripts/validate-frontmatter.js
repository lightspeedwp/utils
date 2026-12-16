#!/usr/bin/env node
import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import fs from 'fs';

const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);

const schema = JSON.parse(
    fs.readFileSync('schemas/frontmatter.schema.json', 'utf8')
);
// TODO: implement front-matter extraction (YAML header) for .md files
const files = fs.globSync('**/*.md', { exclude: ['node_modules/**'] });

let errors = 0;
// TODO: For each file in `files`, extract and validate front-matter here.
if (errors > 0) process.exit(1);
