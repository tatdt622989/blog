import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const Hexo = require('hexo');
const { parse } = require('parse5');
const root = fileURLToPath(new URL('..', import.meta.url));
const output = process.env.BLOG_TEST_PUBLIC_DIR || path.join(root, 'public');

// Render with the site's real config, plugins and scripts, so an unregistered filter fails too.
const stateDir = fs.mkdtempSync(path.join(os.tmpdir(), 'blog-emphasis-'));
const hexo = new Hexo(root, { silent: true, output: stateDir });
await hexo.init();
test.after(async () => {
  await hexo.exit();
  fs.rmSync(stateDir, { recursive: true, force: true });
});

const inline = text => hexo.render.renderSync({ text, engine: 'markdown' }).trim().replace(/^<p>|<\/p>$/g, '');

function assertRenders(cases) {
  for (const [markdown, html] of cases) assert.equal(inline(markdown), html, markdown);
}

test('bold that ends in a half-width mark closes before full-width marks and CJK text', () => {
  assertRenders([
    ['整月額度的 **20%**，從第一次', '整月額度的 <strong>20%</strong>，從第一次'],
    ['**Claude Opus 5.5 (max)**：58 分', '<strong>Claude Opus 5.5 (max)</strong>：58 分'],
    ['使用 **(括號)**。', '使用 <strong>(括號)</strong>。'],
    ['下降 **17%**但記憶體', '下降 <strong>17%</strong>但記憶體'],
    ['**50%**の割引と**30%**コスト減', '<strong>50%</strong>の割引と<strong>30%</strong>コスト減'],
    ['roughly **17%**—memory', 'roughly <strong>17%</strong>—memory'],
    ['約 **5%**～6%', '約 <strong>5%</strong>～6%'],
    ['**Unlimited Traffic\\***（合理使用）', '<strong>Unlimited Traffic*</strong>（合理使用）'],
  ]);
});

test('bold that starts with a half-width mark opens after full-width marks and CJK text', () => {
  assertRenders([
    ['一般輸入（Input）：**$1.00 / 百萬 Token**', '一般輸入（Input）：<strong>$1.00 &#x2F; 百萬 Token</strong>'],
    ['後，**/copy** 可以複製', '後，<strong>&#x2F;copy</strong> 可以複製'],
    ['官方公布**-o 後綴**與', '官方公布<strong>-o 後綴</strong>與'],
    ['價格是**$25**です', '價格是<strong>$25</strong>です'],
  ]);
});

test('bold links and code keep their target and the mark that follows', () => {
  const link = '<a href="https://example.com/a">Perplexity</a>';
  assertRenders([
    ['**[Perplexity](https://example.com/a)**：專門', `<strong>${link}</strong>：專門`],
    ['**ChatGPT 與 [Perplexity](https://example.com/a)**：', `<strong>ChatGPT 與 ${link}</strong>：`],
    ['：**`a` 顧脈絡、`b` 顧分工**。', '：<strong><code>a</code> 顧脈絡、<code>b</code> 顧分工</strong>。'],
    ['* **`aider`**：工具', '<ul>\n<li><strong><code>aider</code></strong>：工具</li>\n</ul>'],
  ]);
});

test('bold commands touching CJK text turn bold and keep their ASCII hyphens and quotes', () => {
  assertRenders([
    ['加上**--all**，再看 **20%**。', '加上<strong>--all</strong>，再看 <strong>20%</strong>。'],
    ['參數：**--limit 20%**，即可', '參數：<strong>--limit 20%</strong>，即可'],
    ['輸入**@"release notes"**與**$1**。', '輸入<strong>@&quot;release notes&quot;</strong>與<strong>$1</strong>。'],
    ['選（**claude --resume (舊)**）', '選（<strong>claude --resume (舊)</strong>）'],
  ]);
});

test('two bold parts in one sentence are paired with their own asterisks', () => {
  assertRenders([
    ['通用版的 **81.8%**，領先 **Opus 4.7（73.1%）**，', '通用版的 <strong>81.8%</strong>，領先 <strong>Opus 4.7（73.1%）</strong>，'],
    ['**Pro+**、**Ultra**', '<strong>Pro+</strong>、<strong>Ultra</strong>'],
  ]);
});

test('code, escaped and lone asterisks, and bold that already worked stay as they were', () => {
  assertRenders([
    ['寫成 `**20%**，` 即可', '寫成 <code>**20%**，</code> 即可'],
    ['寫成 \\*\\*20%\\*\\*，即可', '寫成 **20%**，即可'],
    ['價格：\\*\\*$1\\*\\*。', '價格：**$1**。'],
    ['檔案：*.js 與 2 * 3，還有 a ** b', '檔案：*.js 與 2 * 3，還有 a ** b'],
    ['檔案：*.js、*.css。', '檔案：*.js、*.css。'],
    ['*斜體 (**粗體**) 斜體*', '<em>斜體 (<strong>粗體</strong>) 斜體</em>'],
    ['只有開頭：**$1.00，沒有結尾', '只有開頭：**$1.00，沒有結尾'],
    ['這是**重點**，也是 *斜體*。', '這是<strong>重點</strong>，也是 <em>斜體</em>。'],
    ['See **[docs](https://example.com/)** now', 'See <strong><a href="https://example.com/">docs</a></strong> now'],
    ['**a (b)** and __c__', '<strong>a (b)</strong> and <strong>c</strong>'],
  ]);
});

test('fenced code blocks in a post keep their asterisks', async () => {
  const post = await hexo.post.render(null, {
    content: '```text\n額度：**20%**，**$1**。\n```\n\n額度：**20%**，\n',
    engine: 'markdown',
  });
  const [code, prose] = post.content.split('</figure>');
  assert.ok(code.includes('額度：**20%**，**$1**。'), code);
  assert.equal(prose.trim(), '<p>額度：<strong>20%</strong>，</p>');
});

const className = node => node.attrs?.find(attr => attr.name === 'class')?.value || '';

function find(node, matches, found = []) {
  if (matches(node)) found.push(node);
  else for (const child of node.childNodes || []) find(child, matches, found);
  return found;
}

// Text of one paragraph, cell or list item without code, so a pair split by a link is still seen.
function proseText(node) {
  if (node.nodeName === '#text') return node.value;
  if (['pre', 'code', 'script', 'style'].includes(node.tagName)) return '`';
  return (node.childNodes || []).map(proseText).join('');
}

const blocks = new Set(['p', 'li', 'td', 'th', 'dt', 'dd', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6']);

function leftoverBold(html) {
  const entries = find(parse(html), node => className(node).split(/\s+/).includes('entry'));
  const leftovers = entries.flatMap(entry => find(entry, node => (
    blocks.has(node.tagName) && !find({ childNodes: node.childNodes }, child => blocks.has(child.tagName)).length
  ))).map(proseText).filter(text => /\*\*[\s\S]+?\*\*/.test(text));
  return { entries: entries.length, leftovers };
}

function postPages(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) return postPages(file);
    return entry.name === 'index.html' ? [file] : [];
  });
}

test('no built article in any language shows ** around its key points', () => {
  assert.equal(leftoverBold('<div class="entry"><ul><li>a **<a>b</a>**：c</li></ul></div>').leftovers.length, 1);
  for (const locale of ['', 'zh-cn', 'en']) {
    const localeRoot = path.join(output, locale);
    const pages = fs.readdirSync(localeRoot).filter(name => /^\d{4}$/.test(name))
      .flatMap(year => postPages(path.join(localeRoot, year)));
    assert.ok(pages.length > 50, `${locale || 'zh-TW'} should have article pages`);
    for (const page of pages) {
      const { entries, leftovers } = leftoverBold(fs.readFileSync(page, 'utf8'));
      assert.ok(entries > 0, `${page} should have an article body`);
      assert.deepEqual(leftovers, [], path.relative(output, page));
    }
  }
});

test('the reported articles show their limits, links and prices in bold', () => {
  const expected = {
    '2026/12/11/OpenCode-Go-方案性價比分析': ['最多用掉整月額度的 <strong>20%</strong>，從第一次', '最多 <strong>50%</strong>，每週一'],
    '2026/12/15/iOS-27-3-繁體中文-Siri-值不值得換機': [/<strong><a [^>]*href="https:\/\/[^"]*perplexity[^"]*"[^>]*>Perplexity<\/a><\/strong>：/],
    '2026/12/02/Amazon-Ergo-深入淺出解析': ['：<strong>$1.00 &#x2F; 百萬 Token</strong>', '：<strong>$0.03 &#x2F; 百萬 Token</strong>', '：<strong>$3.00 &#x2F; 百萬 Token</strong>'],
  };
  for (const [slug, parts] of Object.entries(expected)) {
    const html = fs.readFileSync(path.join(output, slug, 'index.html'), 'utf8');
    for (const part of parts) assert.ok(part instanceof RegExp ? part.test(html) : html.includes(part), `${slug}: ${part}`);
  }
});
