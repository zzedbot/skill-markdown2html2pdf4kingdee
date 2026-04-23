#!/usr/bin/env node
/**
 * HTML → PDF converter using wkhtmltopdf
 * Usage: node to-pdf.js --input <file.html> --output <file.pdf> [--page-size A4] [--margin 20] [--landscape] [--header <text>] [--footer <text>] [--toc]
 */

const { execSync } = require('child_process');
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
const pageSize = arg('page-size', 'A4');
const margin = arg('margin', '20');
const landscape = has('landscape');
const header = arg('header');
const footer = arg('footer');
const toc = has('toc');

if (!inputFile || !outputFile) {
  console.error('Usage: node to-pdf.js --input <file.html> --output <file.pdf> [--page-size A4] [--margin 20]');
  process.exit(1);
}

// Build wkhtmltopdf command
let cmd = `wkhtmltopdf --page-size ${pageSize} --margin-top ${margin}mm --margin-bottom ${margin}mm --margin-left ${margin}mm --margin-right ${margin}mm --enable-local-file-access`;

if (landscape) {
  cmd += ' --orientation Landscape';
}

if (header) {
  cmd += ` --header-center "${header}"`;
}

if (footer) {
  cmd += ` --footer-center "${footer}"`;
}

if (toc) {
  cmd += ' --toc';
}

cmd += ` "${inputFile}" "${outputFile}"`;

try {
  console.log('Converting HTML to PDF...');
  execSync(cmd, { stdio: 'inherit' });
  console.log('PDF saved to: ' + outputFile);
} catch (error) {
  console.error('Error:', error.message);
  process.exit(1);
}
