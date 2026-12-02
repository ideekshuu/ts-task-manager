# Markdown to HTML Converter (JavaScript)

![JavaScript](https://img.shields.io/badge/JavaScript-ES2020-F7DF1E?logo=javascript&logoColor=black)
![Node](https://img.shields.io/badge/Node.js-18+-339933?logo=nodedotjs&logoColor=white)
![Tests](https://img.shields.io/badge/tests-node:test-brightgreen)
![License](https://img.shields.io/badge/license-MIT-green)

A small, dependency-free Markdown parser written in plain JavaScript. It works as a Node.js module and as a command-line tool.

## Supported syntax
| Markdown | Output |
|---|---|
| `# Heading` to `###### Heading` | `<h1>` to `<h6>` |
| `**bold**`, `*italic*`, `~~strike~~` | `<strong>`, `<em>`, `<del>` |
| `` `code` `` and fenced code blocks | `<code>`, `<pre><code>` |
| `[text](url)`, `![alt](src)` | `<a>`, `<img>` |
| `- item`, `1. item` | `<ul>`, `<ol>` |
| `> quote` (nested too) | `<blockquote>` |
| `---` | `<hr>` |

## Security
All text is HTML-escaped before formatting is applied, and `javascript:` links are removed, so raw HTML such as `<script>` cannot be injected into the output.

## Getting started
Requires Node.js 18 or newer. No dependencies.
```bash
git clone https://github.com/<your-username>/js-markdown-converter.git
cd js-markdown-converter
node cli.js sample.md demo.html    # writes a styled demo.html
npm test                           # runs the unit tests
```

### Use as a module
```js
const { convert, toPage } = require('./md2html');

convert('# Hello **world**');
// <h1>Hello <strong>world</strong></h1>

toPage('# My Page', 'Title');   // full HTML document
```

## JavaScript concepts demonstrated
Regular expressions, a line-by-line block parser, recursion (nested blockquotes), string escaping, CommonJS modules, file I/O with `fs`, a CLI with exit codes, and unit testing with Node's built-in test runner.

## Project structure
```
├── md2html.js        # parser (convert, inline, toPage)
├── cli.js            # command-line interface
├── md2html.test.js   # unit tests
├── sample.md         # demo input
└── .github/workflows/ci.yml
```

## Future improvements
- Nested lists and tables
- Live-preview web page using `convert()` in the browser
- Publish to npm

## License
MIT. See [LICENSE](LICENSE).
