import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const output = process.env.BLOG_TEST_PUBLIC_DIR || path.resolve('public');

const labels = {
  'zh-TW': { title: '流程圖', buttons: ['放大', '縮小', '重置'] },
  'zh-CN': { title: '流程图', buttons: ['放大', '缩小', '重置'] },
  en: { title: 'Diagram', buttons: ['Zoom in', 'Zoom out', 'Reset'] },
};
const buttonParts = [
  { className: 'btn-zoom-in', icon: '＋' },
  { className: 'btn-zoom-out', icon: '－' },
  { className: 'btn-reset', icon: '↺' },
];

const posts = [
  ['zh-TW', '2026/12/10/Muse-Grok-Bot-Dots-比較/index.html'],
  ['zh-CN', 'zh-cn/2026/12/10/muse-vs-grok-bot-vs-dots-ai-agent-comparison/index.html'],
  ['en', 'en/2026/12/10/muse-vs-grok-bot-vs-dots-ai-agent-comparison/index.html'],
  ['zh-TW', '2026/11/12/Rust-為什麼越來越紅？Discord、Linux、GitHub-都改用-Rust-的原因與反例/index.html'],
  ['zh-CN', 'zh-cn/2026/11/12/why-rust-is-popular-2026/index.html'],
  ['en', 'en/2026/11/12/why-rust-is-popular-2026/index.html'],
];

function toolbarScript(html) {
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(match => match[1]);
  return scripts.find(script => script.includes('function initMermaid('));
}

test('diagram toolbar title, buttons and tooltips follow the page language', () => {
  for (const [locale, rel] of posts) {
    const html = fs.readFileSync(path.join(output, rel), 'utf8');
    assert.match(html, /<pre class="mermaid">/, `${rel} should contain a diagram`);

    const script = toolbarScript(html);
    assert.ok(script, `${rel} should include the diagram toolbar script`);
    assert.doesNotThrow(() => new vm.Script(script), `${rel} toolbar script should be valid JavaScript`);

    const { title, buttons } = labels[locale];
    assert.equal(script.match(/<span class="mermaid-title">([^<]*)<\/span>/)?.[1], title, rel);
    assert.deepEqual(
      [...script.matchAll(/<button class="mermaid-btn ([\w-]+)" title="([^"]*)">([^<]*)<\/button>/g)]
        .map(([, className, tooltip, text]) => ({ className, tooltip, text })),
      buttonParts.map(({ className, icon }, index) => ({
        className,
        tooltip: buttons[index],
        text: `${icon} ${buttons[index]}`,
      })),
      rel,
    );
  }
});

test('diagram toolbar labels stay on one line and the toolbar wraps on narrow screens', () => {
  const css = fs.readFileSync(path.join(output, 'css/style.css'), 'utf8');
  const rule = selector => css.match(new RegExp(`${selector.replaceAll('.', '\\.')}\\s*\\{([^}]*)\\}`))?.[1] || '';

  assert.match(rule('.mermaid-header .mermaid-tools .mermaid-btn'), /white-space:\s*nowrap/);
  assert.match(rule('.mermaid-box .mermaid-header'), /flex-wrap:\s*wrap/);
  assert.match(rule('.mermaid-header .mermaid-tools'), /flex-wrap:\s*wrap/);
});
