import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Hexo = require('hexo');
const { parse } = require('parse5');
const output = process.env.BLOG_TEST_PUBLIC_DIR || path.resolve('public');

const hexo = new Hexo(path.resolve('.'), { silent: true });
await hexo.init();
const render = text => hexo.render.renderSync({ text, engine: 'md' }).trim();

const textOf = node => (node.nodeName === '#text' ? node.value : (node.childNodes || []).map(textOf).join(''));

function findAll(node, matches, found = []) {
  if (matches(node)) found.push(node);
  for (const child of node.childNodes || []) findAll(child, matches, found);
  return found;
}

function readArticle(publicPath) {
  const document = parse(fs.readFileSync(path.join(output, publicPath, 'index.html'), 'utf8'));
  const [entry] = findAll(document, node => (
    node.attrs?.some(attr => attr.name === 'class' && attr.value.split(/\s+/).includes('entry'))
  ));
  assert.ok(entry, `${publicPath} should contain the article body`);
  return entry;
}

test('bold commands keep ASCII hyphens and quotes', () => {
  assert.equal(render('**claude --resume**'), '<p><strong>claude --resume</strong></p>');
  assert.equal(render('加 **--all** 也列出'), '<p>加 <strong>--all</strong> 也列出</p>');
  assert.equal(render('**tool --dry-run --json**'), '<p><strong>tool --dry-run --json</strong></p>');
  assert.equal(render('**@"release notes"**'), '<p><strong>@&quot;release notes&quot;</strong></p>');
  assert.match(render('| A |\n| --- |\n| **claude agents --json** |'), /<td><strong>claude agents --json<\/strong><\/td>/);
});

test('a bold quoted name stays bold when full-width punctuation follows it', () => {
  assert.equal(
    render('例如 **@"release notes"**。再看 **下一段**。'),
    '<p>例如 <strong>@&quot;release notes&quot;</strong>。再看 <strong>下一段</strong>。</p>',
  );
});

test('smart punctuation still applies to everything that is not a bold command', () => {
  assert.equal(render('It\'s "fine" -- really---yes...'), '<p>It’s “fine” – really—yes…</p>');
  assert.equal(render('**It\'s "fine" -- a--b---c**'), '<p><strong>It’s “fine” – a–b—c</strong></p>');
  assert.equal(render('**Don\'t use --all with "old" names**'), '<p><strong>Don’t use --all with “old” names</strong></p>');
  assert.equal(render('*It\'s "fine"*'), '<p><em>It’s “fine”</em></p>');
});

test('links and code inside a bold command keep working', () => {
  assert.equal(
    render('**use --all, `a --b "c"` or [don\'t](https://example.com/a--b)**'),
    '<p><strong>use --all, <code>a --b &quot;c&quot;</code> or <a href="https://example.com/a--b">don’t</a></strong></p>',
  );
});

const messaging = {
  commands: { 'claude agents --json': 1, '--all': 1, 'claude --resume': 3, '@"release notes"': 1 },
  tableCommands: 5,
};
const node = { commands: { '--permission': 1 }, tableCommands: 0 };
const codeMode = { commands: { 'claude --settings': 1 }, tableCommands: 0 };

const articles = [
  ['2026/08/09/Claude-Code-跨工作階段訊息：讓不同-Session-互相傳話的完整用法', messaging],
  ['zh-cn/2026/08/09/claude-code-cross-session-messaging', messaging],
  ['en/2026/08/09/claude-code-cross-session-messaging', messaging],
  ['2026/10/21/Nodejs十月安全更新深度解析', node],
  ['zh-cn/2026/10/21/nodejs-october-2026-security-analysis', node],
  ['en/2026/10/21/nodejs-october-2026-security-analysis', node],
  ['2026/11/15/Claude-Code-的-Code-Mode-是什麼？用生活例子看懂-AI-如何靠寫程式少走冤枉路', codeMode],
  ['zh-cn/2026/11/15/claude-code-mode-explained', codeMode],
  ['en/2026/11/15/claude-code-mode-explained', codeMode],
];

for (const [publicPath, { commands, tableCommands }] of articles) {
  test(`published commands match the source: ${publicPath}`, () => {
    const entry = readArticle(publicPath);
    const isCommand = element => element.tagName === 'strong' && textOf(element) in commands;
    const counts = {};
    for (const element of findAll(entry, isCommand)) {
      counts[textOf(element)] = (counts[textOf(element)] || 0) + 1;
    }
    assert.deepEqual(counts, commands);

    const cells = findAll(entry, element => element.tagName === 'td');
    assert.equal(cells.flatMap(cell => findAll(cell, isCommand)).length, tableCommands);
    assert.doesNotMatch(textOf(entry), /(^|\s)–[a-z]|@[“”]|\*\*@/);
  });
}

test('published English prose keeps its curly quotes, apostrophes and dashes', () => {
  assert.match(textOf(readArticle('en/2026/08/09/claude-code-cross-session-messaging')), /can’t receive cross-session messages/);
  assert.match(textOf(readArticle('en/2026/08/24/agentic-sdlc-architecture-guide')), /“code generation velocity”/);
  assert.match(textOf(readArticle('en/2026/11/15/claude-code-mode-explained')), /actual code—rather than/);
});
