#!/usr/bin/env node
/**
 * Markdown → HTML renderer with Kingdee brand style
 * Usage: node render.js --input <file.md> --output <file.html> [--title <title>] [--logo <logo.svg>] [--no-highlight]
 */

const fs = require('fs');
const path = require('path');

// Parse CLI args
const args = process.argv.slice(2);
const arg = (name) => {
  const idx = args.indexOf('--' + name);
  if (idx === -1) return null;
  return args[idx + 1];
};
const has = (name) => args.includes('--' + name);

const inputFile = arg('input');
const outputFile = arg('output');
const title = arg('title') || path.basename(inputFile || 'document', '.md');
const logoFile = arg('logo') || 'kingdee-logo-white.svg';
const noHighlight = has('no-highlight');

if (!inputFile || !outputFile) {
  console.error('Usage: node render.js --input <file.md> --output <file.html> [--title <title>] [--logo <logo.svg>]');
  process.exit(1);
}

// Resolve logo path
let logoPath = logoFile;
if (!path.isAbsolute(logoFile)) {
  const skillLogoPath = path.join(__dirname, '..', 'assets', logoFile);
  if (fs.existsSync(skillLogoPath)) {
    logoPath = skillLogoPath;
  }
}

// Load logo SVG
let logoSVG = '';
if (fs.existsSync(logoPath)) {
  logoSVG = fs.readFileSync(logoPath, 'utf-8');
} else {
  console.warn('Logo not found: ' + logoPath);
}

const markdown = fs.readFileSync(inputFile, 'utf-8');

// Setup markdown-it
const MarkdownIt = require('markdown-it');
const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
  breaks: false,
  langPrefix: 'language-',
});

// Enable GFM task lists
try {
  const taskLists = require('markdown-it-task-lists');
  md.use(taskLists, { enabled: true, label: true, labelAfter: true });
} catch {
  // Plugin not available, skip
}

// Code highlighting
let hljs = null;
if (!noHighlight) {
  try {
    hljs = require('highlight.js');
    const highlight = (str, lang) => {
      if (lang && hljs.getLanguage(lang)) {
        try {
          return hljs.highlight(str, { language: lang }).value;
        } catch {}
      }
      return md.utils.escapeHtml(str);
    };
    md.set({ highlight });
  } catch {
    // highlight.js not available, skip highlighting
  }
}

// Render HTML body
const bodyHTML = md.render(markdown);

// Kingdee brand CSS
const kingdeeCSS = `
:root {
  /* 金蝶品牌色 - 2025 VI 规范 */
  --kd-brand-blue: #006DFA;
  --kd-medium-blue: #2386EE;
  --kd-light-blue: #00CCFE;
  --kd-teal: #00D0D0;
  --kd-purple: #A077FF;
  --kd-deep-blue: #28235F;
  --kd-gold: #DBB07D;
  --kd-white: #FFFFFF;
  
  /* 字体系统 */
  --kd-font-chinese: "Microsoft YaHei", "PingFang SC", sans-serif;
  --kd-font-english: "Helvetica Neue", Arial, sans-serif;
  --kd-font-mono: "JetBrains Mono", "Consolas", monospace;
  
  /* 间距系统 */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
  --space-2xl: 48px;
  
  /* 字号系统 */
  --text-xs: 12px;
  --text-sm: 14px;
  --text-base: 16px;
  --text-lg: 18px;
  --text-xl: 20px;
  --text-2xl: 24px;
  --text-3xl: 30px;
  --text-4xl: 36px;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: var(--kd-font-chinese);
  font-size: var(--text-base);
  line-height: 1.6;
  color: #333;
  background: #fff;
  -webkit-font-smoothing: antialiased;
}

/* 页眉 - 金蝶品牌风格（方案 C：Logo 靠左） */
.kd-header {
  background: var(--kd-brand-blue);
  padding: 0;
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 12px rgba(0, 109, 250, 0.25);
}

.kd-header-brand {
  padding: 24px 40px 16px 40px;
  text-align: left;
}

.kd-header-logo {
  height: 40px;
  width: auto;
  display: inline-block;
}

.kd-header-brand-divider {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 12px;
}

.kd-header-brand-divider::before {
  content: '';
  display: block;
  height: 2px;
  background: rgba(255, 255, 255, 0.8);
}

.kd-header-brand-divider::after {
  content: '';
  display: block;
  height: 1px;
  background: rgba(255, 255, 255, 0.8);
}

.kd-header-title-section {
  padding: 32px 40px 24px 40px;
  text-align: center;
}

.kd-header-main-title {
  color: var(--kd-white);
  font-size: 36px;
  font-weight: 700;
  line-height: 1.3;
  margin-bottom: 8px;
  letter-spacing: 0.5px;
}

.kd-header-sub-title {
  color: rgba(255, 255, 255, 0.85);
  font-size: 16px;
  font-weight: 400;
  line-height: 1.5;
}

.kd-header-bottom-divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.2);
  margin: 0 40px;
}

.kd-header-footer {
  padding: 16px 40px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

.kd-header-date {
  color: rgba(255, 255, 255, 0.6);
  font-size: 12px;
  font-weight: 500;
}

/* 内容区 */
.kd-content {
  max-width: 900px;
  margin: var(--space-xl) auto;
  padding: var(--space-2xl);
  background: #fff;
}

/* 标题 */
h1 {
  font-size: var(--text-4xl);
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: var(--space-lg);
  padding-bottom: var(--space-md);
  border-bottom: 3px solid var(--kd-brand-blue);
}

h2 {
  font-size: var(--text-3xl);
  font-weight: 600;
  color: var(--kd-deep-blue);
  margin-top: var(--space-2xl);
  margin-bottom: var(--space-lg);
  padding-left: var(--space-md);
  border-left: 4px solid var(--kd-brand-blue);
}

h3 {
  font-size: var(--text-2xl);
  font-weight: 600;
  color: #333;
  margin-top: var(--space-xl);
  margin-bottom: var(--space-md);
}

/* 表格 */
table {
  width: 100%;
  border-collapse: collapse;
  margin: var(--space-lg) 0;
  font-size: var(--text-sm);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  border-radius: 8px;
  overflow: hidden;
}

th {
  background: var(--kd-brand-blue);
  color: var(--kd-white);
  font-weight: 600;
  padding: var(--space-md);
  text-align: left;
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

td {
  padding: var(--space-md);
  border-bottom: 1px solid #e8ecf1;
}

tr:nth-child(even) {
  background-color: #f8f9ff;
}

tr:hover {
  background-color: #f0f4ff;
}

/* 代码块 */
pre {
  background: #f5f7fa;
  border: 1px solid #d1d9e6;
  border-radius: 8px;
  padding: var(--space-lg);
  overflow-x: auto;
  font-size: var(--text-sm);
  line-height: 1.6;
  margin: var(--space-lg) 0;
}

code {
  font-family: var(--kd-font-mono);
  background-color: #f0f2f5;
  color: #e83e8c;
  padding: 3px 8px;
  border-radius: 4px;
  font-size: var(--text-sm);
}

pre code {
  background: transparent;
  padding: 0;
  color: inherit;
}

/* 引用块 */
blockquote {
  border-left: 5px solid var(--kd-brand-blue);
  padding: var(--space-md) var(--space-lg);
  margin: var(--space-lg) 0;
  color: #5a6c7d;
  background: #f8f9ff;
  border-radius: 0 8px 8px 0;
}

/* 链接 */
a {
  color: var(--kd-brand-blue);
  text-decoration: none;
  transition: color 0.3s ease;
}

a:hover {
  color: var(--kd-medium-blue);
  text-decoration: underline;
}

/* 列表 */
ul, ol {
  padding-left: var(--space-xl);
  margin: var(--space-md) 0;
}

li {
  margin: var(--space-xs) 0;
  line-height: 1.8;
}

/* 页脚 */
.kd-footer {
  text-align: center;
  padding: var(--space-xl);
  color: #8a9ba8;
  font-size: var(--text-xs);
  border-top: 1px solid #e8ecf1;
  margin-top: var(--space-2xl);
}

/* 打印优化 */
@page {
  size: A4;
  margin: 20mm;
}

@media print {
  body {
    background: white;
  }
  
  .kd-content {
    box-shadow: none;
    margin: 0;
    padding: var(--space-lg);
  }
  
  .kd-header {
    background: var(--kd-brand-blue) !important;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  
  th {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
`;

// Load highlight.js CSS
let hljsCSS = '';
if (hljs) {
  const hljsStyleFile = 'github.min.css';
  const hljsCSSPath = path.join(__dirname, '..', 'node_modules', 'highlight.js', 'styles', hljsStyleFile);
  if (fs.existsSync(hljsCSSPath)) {
    hljsCSS = fs.readFileSync(hljsCSSPath, 'utf-8');
  }
}

// Build full HTML with Kingdee brand header
const now = new Date();
const dateNow = now.toISOString().slice(0, 16).replace('T', ' ');
const currentYear = now.getFullYear();
const fullHTML = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<style>
${hljsCSS}
${kingdeeCSS}
</style>
</head>
<body>
  <!-- 页眉 - 金蝶品牌风格 -->
  <div class="kd-header">
    <!-- 品牌区 - Logo 靠左 -->
    <div class="kd-header-brand">
      ${logoSVG ? '<img src="' + logoPath + '" alt="Kingdee Logo" class="kd-header-logo">' : ''}
      <div class="kd-header-brand-divider"></div>
    </div>
    
    <!-- 标题区 -->
    <div class="kd-header-title-section">
      <div class="kd-header-main-title">${title}</div>
      <div class="kd-header-sub-title">金蝶云星瀚系统</div>
    </div>
    
    <!-- 底部分隔线 -->
    <div class="kd-header-bottom-divider"></div>
    
    <!-- 底部信息区 - 日期靠右 -->
    <div class="kd-header-footer">
      <div class="kd-header-date">
        📅 ${dateNow}
      </div>
    </div>
  </div>
  
  <!-- 内容区 -->
  <div class="kd-content">
${bodyHTML}
  </div>
  
  <!-- 页脚 -->
  <div class="kd-footer">
    <p>金蝶云星瀚系统 | 生成时间：${dateNow} | 符合金蝶 ${currentYear} 品牌 VI 规范</p>
  </div>
</body>
</html>`;

fs.writeFileSync(outputFile, fullHTML, 'utf-8');
console.log('HTML rendered to: ' + outputFile);
