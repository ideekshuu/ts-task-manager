'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { convert, inline } = require('./md2html');

test('headings', () => assert.equal(convert('## Hi'), '<h2>Hi</h2>'));

test('inline styles', () => {
  assert.equal(inline('**b** and *i* and ~~x~~'), '<strong>b</strong> and <em>i</em> and <del>x</del>');
  assert.equal(inline('[a](http://x.com)'), '<a href="http://x.com">a</a>');
});

test('code spans are not formatted further', () => {
  assert.equal(inline('`**no**`'), '<code>**no**</code>');
});

test('escapes HTML to prevent injection', () => {
  assert.equal(convert('<script>alert(1)</script>'), '<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>');
  assert.equal(inline('[x](javascript:alert(1))'), 'x');
});

test('lists', () => {
  assert.equal(convert('- a\n- b'), '<ul><li>a</li><li>b</li></ul>');
  assert.equal(convert('1. a\n2. b'), '<ol><li>a</li><li>b</li></ol>');
});

test('fenced code block', () => {
  assert.equal(convert('```js\nlet a = 1 < 2;\n```'),
    '<pre><code class="language-js">let a = 1 &lt; 2;</code></pre>');
});

test('blockquote and paragraphs', () => {
  assert.equal(convert('> quote'), '<blockquote><p>quote</p></blockquote>');
  assert.equal(convert('one\ntwo\n\nthree'), '<p>one two</p>\n<p>three</p>');
});
