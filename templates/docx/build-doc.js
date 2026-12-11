#!/usr/bin/env node
// Build a house-style .docx from a JSON spec.
// Usage: node templates/docx/build-doc.js <spec.json> <output.docx>
const path = require('path');
const fs = require('fs');
const { writeDocx } = require('./house-style');

const [specPath, outPath] = process.argv.slice(2);
if (!specPath || !outPath) {
  console.error('Usage: node templates/docx/build-doc.js <spec.json> <output.docx>');
  process.exit(1);
}
const spec = JSON.parse(fs.readFileSync(path.resolve(specPath), 'utf8'));
writeDocx(spec, path.resolve(outPath)).then((p) => console.log('Written', p)).catch((e) => { console.error(e.message); process.exit(1); });
