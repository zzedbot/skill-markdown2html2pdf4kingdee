# markdown2html2pdf4kingdee

金蝶品牌风格 Markdown 转 PDF 工具

## 安装

依赖项会自动安装，如果需要手动安装：

```bash
cd ~/.openclaw/skills/markdown2html2pdf4kingdee
npm install
```

## 快速开始

### 一步转换

```bash
node ~/.openclaw/skills/markdown2html2pdf4kingdee/scripts/md2pdf.js \
  --input 文档.md \
  --output 文档.pdf
```

### 自定义标题

```bash
node ~/.openclaw/skills/markdown2html2pdf4kingdee/scripts/md2pdf.js \
  --input 报告.md \
  --output 报告.pdf \
  --title "金蝶云星瀚系统整改报告"
```

### 使用不同 Logo

```bash
node ~/.openclaw/skills/markdown2html2pdf4kingdee/scripts/md2pdf.js \
  --input 文档.md \
  --output 文档.pdf \
  --logo kingdee-logo-cn.png
```

可用 Logo：
- `kingdee-logo-white.svg` - 白色 Logo（蓝色背景，默认）
- `kingdee-logo-cn.png` - 中文 Logo
- `kingdee-logo.svg` - 英文 Logo
- `kingdee-dots.svg` - 圆点 Logo

## 脚本说明

| 脚本 | 用途 |
|------|------|
| `md2pdf.js` | 一步转换：Markdown → PDF |
| `render.js` | 渲染 HTML：Markdown → HTML |
| `to-pdf.js` | 转换 PDF：HTML → PDF |

## 示例

```bash
# 渲染 HTML 预览
node ~/.openclaw/skills/markdown2html2pdf4kingdee/scripts/render.js \
  --input 草稿.md \
  --output 预览.html

# 转换为 PDF
node ~/.openclaw/skills/markdown2html2pdf4kingdee/scripts/md2pdf.js \
  --input 草稿.md \
  --output 草稿.pdf \
  --keep-html  # 保留 HTML 文件
```

## 符合金蝶 2025 品牌 VI 规范

- ✅ 品牌蓝色（#006DFA）页眉
- ✅ 金蝶 Logo 自动插入
- ✅ 品牌字体（Microsoft YaHei）
- ✅ 自动页眉页脚
- ✅ 代码语法高亮

## 系统要求

- Node.js 14+
- wkhtmltopdf（系统级安装）

安装 wkhtmltopdf：

```bash
# Ubuntu/Debian
sudo apt-get install wkhtmltopdf

# CentOS/RHEL
sudo yum install wkhtmltopdf
```
