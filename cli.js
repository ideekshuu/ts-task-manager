#!/usr/bin/env node
'use strict';
const fs = require('fs');
const path = require('path');
const { toPage } = require('./md2html');

const [input, output] = process.argv.slice(2);
if (!input) {
  console.error('Usage: node cli.js <input.md> [output.html]');
  process.exit(1);
}
try {
  const md = fs.readFileSync(input, 'utf8');
  const out = output || input.replace(/\.md$/i, '') + '.html';
  fs.writeFileSync(out, toPage(md, path.basename(input)));
  console.log(`Wrote ${out}`);
} catch (err) {
  console.error(`Error: ${err.message}`);
  process.exit(1);
}
