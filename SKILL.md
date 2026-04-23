---
name: markdown2html2pdf4kingdee
description: 金蝶品牌风格 Markdown 转 PDF 工具。将 Markdown 文件渲染为金蝶品牌风格的 HTML 并导出为 PDF。支持金蝶品牌色、Logo、字体规范，自动生成品牌页眉和页脚。适用于创建符合金蝶 2025 VI 规范的技术文档、整改报告、方案文档等。
---

# markdown2html2pdf4kingdee - 金蝶品牌风格 Markdown 转 PDF

## 概述

本技能将 Markdown 文件转换为金蝶品牌风格的 HTML 文档和 PDF 文件。

**流程：** Markdown → HTML (markdown-it + highlight.js + 金蝶品牌模板) → PDF (wkhtmltopdf)

**支持特性：**
- GFM 表格、删除线、任务列表、脚注
- 代码语法高亮（200+ 语言，基于 highlight.js）
- 金蝶 2025 品牌 VI 规范（品牌色、Logo、字体）
- 自动页眉（金蝶 Logo + 标题 + 日期）
- 自动页脚（品牌信息 + 页码）
- PDF 选项：页面大小、边距、页眉页脚

## 快速开始

### 一步转换：Markdown → PDF

```bash
node <skill>/scripts/md2pdf.js --input report.md --output report.pdf
```

### 两步转换：Markdown → HTML → PDF

```bash
# 步骤 1：渲染为 HTML
node <skill>/scripts/render.js --input report.md --output report.html

# 步骤 2：转换为 PDF
node <skill>/scripts/to-pdf.js --input report.html --output report.pdf
```

## 脚本说明

### md2pdf.js（推荐）

一步从 Markdown 转换为 PDF。

```bash
node <skill>/scripts/md2pdf.js --input <file.md> --output <file.pdf> [options]
```

| 选项 | 默认值 | 说明 |
|------|--------|------|
| `--input` | (必需) | 输入 Markdown 文件 |
| `--output` | (必需) | 输出 PDF 文件 |
| `--title` | 文件名 | PDF 标题 |
| `--logo` | kingdee-logo-white.svg | Logo 文件路径 |
| `--page-size` | `A4` | PDF 页面大小：`A4`, `Letter`, `Legal` |
| `--margin` | `20` | 页面边距（毫米） |
| `--keep-html` | 关闭 | 转换后保留中间 HTML 文件 |

### render.js

将 Markdown 渲染为金蝶品牌风格的 HTML。

```bash
node <skill>/scripts/render.js --input <file.md> --output <file.html> [options]
```

| 选项 | 默认值 | 说明 |
|------|--------|------|
| `--input` | (必需) | 输入 Markdown 文件 |
| `--output` | (必需) | 输出 HTML 文件 |
| `--title` | 文件名 | 文档标题 |
| `--logo` | kingdee-logo-white.svg | Logo 文件路径 |
| `--no-highlight` | 关闭 | 禁用代码语法高亮 |

### to-pdf.js

将 HTML 文件转换为 PDF。

```bash
node <skill>/scripts/to-pdf.js --input <file.html> --output <file.pdf> [options]
```

| 选项 | 默认值 | 说明 |
|------|--------|------|
| `--input` | (必需) | 输入 HTML 文件 |
| `--output` | (必需) | 输出 PDF 文件 |
| `--page-size` | `A4` | 页面大小：`A4`, `Letter`, `Legal` |
| `--margin` | `20` | 页面边距（毫米） |
| `--landscape` | 关闭 | 横向布局 |
| `--header` | 无 | 页眉文字 |
| `--footer` | 无 | 页脚文字 |
| `--toc` | 关闭 | 添加目录 |

## 金蝶品牌规范

### 品牌色彩

| 颜色名称 | HEX | 使用场景 |
|----------|-----|----------|
| **品牌蓝** | `#006DFA` | 主色调、页眉背景、标题强调 |
| **中蓝** | `#2386EE` | 次级强调、hover 状态 |
| **浅蓝** | `#00CCFE` | 背景渐变、轻量强调 |
| **绿/青** | `#00D0D0` | 成功状态、辅助图形 |
| **紫** | `#A077FF` | 特殊强调、渐变搭配 |
| **深蓝** | `#28235F` | 深色背景、文字强调 |
| **白色** | `#FFFFFF` | Logo、文字（反白） |

### Logo 使用

| Logo 文件 | 类型 | 使用场景 |
|----------|------|----------|
| `kingdee-logo-white.svg` | SVG | 蓝色背景页眉（默认） |
| `kingdee-logo-cn.png` | PNG | 中文文档、白色背景 |
| `kingdee-logo.svg` | SVG | 英文文档、白色背景 |
| `kingdee-dots.svg` | SVG | 简洁场景、应用图标 |

### 字体系统

| 类型 | 字体家族 | 使用场景 |
|------|----------|----------|
| **中文** | Microsoft YaHei, PingFang SC | 正文、标题 |
| **英文** | Helvetica Neue, Arial | 代码、数字 |
| **代码** | JetBrains Mono, Consolas | 代码块 |

### 页眉设计（方案 C）

```
┌─────────────────────────────────────────────────────────────────────┐
│  [kingdee-logo-white.svg]  89x30px 白色 Logo                        │
│  靠左对齐                                                            │
│  ═══════════════════════════════════════════════════════════════   │
│  (双线分隔：2px + 1px / 白色 80%)                                   │
│                                                                     │
│                    文档标题（居中）                                 │
│                    金蝶云星瀚系统 · 副标题                          │
│                                                                     │
│  ─────────────────────────────────────────────────────────────────  │
│  (1px / 白色 20%)                                                   │
│                                                                     │
│                              📅 2026-04-22                          │
│                              (靠右对齐)                             │
└─────────────────────────────────────────────────────────────────────┘
```

## 使用示例

### 基本转换

```bash
node <skill>/scripts/md2pdf.js --input 整改报告.md --output 整改报告.pdf
```

### 自定义标题和 Logo

```bash
node <skill>/scripts/md2pdf.js \
  --input 方案.md \
  --output 方案.pdf \
  --title "金蝶云星瀚系统整改方案" \
  --logo kingdee-logo-cn.png
```

### 保留 HTML 文件

```bash
node <skill>/scripts/md2pdf.js \
  --input 文档.md \
  --output 文档.pdf \
  --keep-html
```

### 仅渲染 HTML（用于预览）

```bash
node <skill>/scripts/render.js \
  --input 草稿.md \
  --output 预览.html \
  --title "预览文档"
```

## 依赖项

- `markdown-it`（技能目录中本地安装）
- `highlight.js`（技能目录中本地安装）
- `markdown-it-task-lists`（技能目录中本地安装）
- `wkhtmltopdf`（系统级，必须在 PATH 中）

如果依赖项缺失，请安装：

```bash
cd <skill> && npm install
```

## 注意事项

- 中间 HTML 是自包含的（所有 CSS 内联/嵌入），即使直接在浏览器中打开也能正确渲染
- 对于使用相对路径的图片，请从 Markdown 文件所在目录运行脚本，或使用绝对路径
- Logo 文件默认从技能目录的 `assets/` 目录加载，也可通过 `--logo` 参数指定自定义路径
- 生成的 PDF 符合金蝶 2025 品牌 VI 规范

## 文件结构

```
markdown2html2pdf4kingdee/
├── SKILL.md              # 技能说明文档
├── package.json          # NPM 依赖配置
├── scripts/
│   ├── md2pdf.js         # 一步转换脚本
│   ├── render.js         # Markdown → HTML
│   └── to-pdf.js         # HTML → PDF
├── assets/
│   ├── kingdee-logo-white.svg   # 白色 Logo
│   ├── kingdee-logo-cn.png      # 中文 Logo
│   ├── kingdee-logo.svg         # 英文 Logo
│   └── kingdee-dots.svg         # 圆点 Logo
└── evals/              # 评估测试
```

## 与 markdown2html2pdf 的区别

| 特性 | markdown2html2pdf | markdown2html2pdf4kingdee |
|------|------------------|--------------------------|
| 主题 | GitHub/clean 风格 | 金蝶品牌风格 |
| Logo | 无 | 金蝶 Logo（自动页眉） |
| 色彩 | 通用配色 | 金蝶品牌色（#006DFA 等） |
| 页眉 | 可选 | 自动（Logo + 标题 + 日期） |
| 页脚 | 可选 | 自动（品牌信息） |
| 字体 | 系统默认 | Microsoft YaHei 等 |
| 适用场景 | 通用文档 | 金蝶品牌文档 |

---

*基于 markdown2html2pdf 技能定制，符合金蝶 2025 品牌 VI 规范*
