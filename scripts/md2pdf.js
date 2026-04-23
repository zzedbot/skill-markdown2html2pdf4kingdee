#!/usr/bin/env node
/**
 * One-step: Markdown → PDF with Kingdee brand style
 * Usage: node md2pdf.js --input <file.md> --output <file.pdf> [--title <title>] [--logo <logo.svg>] [--page-size A4] [--margin 20] [--keep-html]
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Parse CLI args
const args = process.argv.slice(2);
const arg = (name, defaultValue = null) => {
  const idx = args.indexOf('--' + name);
  if (idx === -1) return defaultValue;
  return args[idx + 1];
};
const has = (name) => args.includes('--' + name);

const inputFile = arg('input');
const outputFile = arg('output');
const title = arg('title', path.basename(inputFile || 'document', '.md'));
const logoFile = arg('logo', 'kingdee-logo-white.svg');
const pageSize = arg('page-size', 'A4');
const margin = arg('margin', '20');
const keepHtml = has('keep-html');

if (!inputFile || !outputFile) {
  console.error('Usage: node md2pdf.js --input <file.md> --output <file.pdf> [--title <title>] [--logo <logo.svg>]');
  process.exit(1);
}

const scriptDir = __dirname;
const tempHtml = path.join(path.dirname(outputFile), 'temp_' + path.basename(outputFile, '.pdf') + '.html');

try {
  // Step 1: Render Markdown to HTML
  console.log('Step 1: Rendering markdown to HTML...');
  const renderCmd = `node "${path.join(scriptDir, 'render.js')}" --input "${inputFile}" --output "${tempHtml}" --title "${title}" --logo "${logoFile}"`;
  execSync(renderCmd, { stdio: 'inherit' });
  
  // Step 2: Convert HTML to PDF
  console.log('Step 2: Converting HTML to PDF...');
  const pdfCmd = `wkhtmltopdf --page-size ${pageSize} --margin-top ${margin}mm --margin-bottom ${margin}mm --margin-left ${margin}mm --margin-right ${margin}mm --enable-local-file-access "${tempHtml}" "${outputFile}"`;
  execSync(pdfCmd, { stdio: 'inherit' });
  
  // Step 3: Cleanup
  if (!keepHtml && fs.existsSync(tempHtml)) {
    console.log('Cleaning up temporary HTML file...');
    fs.unlinkSync(tempHtml);
  }
  
  console.log('');
  console.log('Done! PDF saved to: ' + outputFile);
  
} catch (error) {
  console.error('Error:', error.message);
  process.exit(1);
}
