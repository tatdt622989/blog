import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const output = process.env.BLOG_TEST_PUBLIC_DIR || path.resolve('public');
const slug = '2026/12/26/command-code-provider-api-client-guide/';
const api = 'https://api.commandcode.ai/provider';

const locales = [
  {
    lang: 'zh-TW',
    prefix: '/',
    source: 'source/_posts',
    checked: '資料查證日期：2026-12-26',
    untested: '沒有用付費金鑰連過 Command Code',
    denied: '不能用',
    eligible: '有資格',
    evidence: '證據：',
    unknown: '未知',
    advice: '現在不建議只為了 Claude Code 買 GOAT',
    cause: ['原因', '下一步'],
    fixes: '錯誤碼排除',
    system: '400-system-角色遭拒',
    links: [
      '/2026/11/26/Command-Code-方案性價比分析/',
      '/2026/12/11/OpenCode-Go-方案性價比分析/',
      '/2026/05/06/AI-coding-工具比較：Claude-Code、Codex、Cursor-怎麼選？/',
    ],
  },
  {
    lang: 'zh-CN',
    prefix: '/zh-cn/',
    source: 'source/zh-cn/_posts',
    checked: '资料核对日期：2026-12-26',
    untested: '没有用付费密钥连过 Command Code',
    denied: '不能用',
    eligible: '有资格',
    evidence: '依据：',
    unknown: '未知',
    advice: '现在不建议只为了 Claude Code 买 GOAT',
    cause: ['原因', '下一步'],
    fixes: '报错排查',
    system: '400-system-角色被拒',
    links: [
      '/zh-cn/2026/11/26/command-code-go-goat-moat-pricing-analysis/',
      '/zh-cn/2026/12/11/opencode-go-plus-pricing-analysis/',
      '/zh-cn/2026/05/06/claude-code-vs-codex-vs-cursor/',
    ],
  },
  {
    lang: 'en',
    prefix: '/en/',
    source: 'source/en/_posts',
    checked: 'Facts checked: December 26, 2026',
    untested: 'have not connected to Command Code with a paid key',
    denied: 'No',
    eligible: 'Eligible',
    evidence: 'Evidence:',
    unknown: 'unknown',
    advice: "I don't recommend buying GOAT just for Claude Code right now",
    cause: ['Cause', 'Next step'],
    fixes: 'Fix-it-by-error-code',
    system: '400-system-role-rejected',
    links: [
      '/en/2026/11/26/command-code-go-goat-moat-pricing-analysis/',
      '/en/2026/12/11/opencode-go-plus-pricing-analysis/',
      '/en/2026/05/06/claude-code-vs-codex-vs-cursor/',
    ],
  },
];

const readPage = url => fs.readFileSync(path.join(output, url, 'index.html'), 'utf8');
const readArticle = url => {
  const html = readPage(url);
  return html.slice(html.indexOf('itemprop="articleBody"'), html.indexOf('class="related-posts"'));
};
const text = html => html.replace(/<[^>]+>/g, '').replace(/&#39;|&#x27;|’/g, "'").replace(/\s+/g, ' ').trim();
const hrefs = html => [...html.matchAll(/href="([^"]+)"/g)].map(match => decodeURI(match[1]));
const readSource = dir => {
  const file = fs.readdirSync(dir).find(name => name.startsWith('2026-12-26-') && name.endsWith('.md')
    && fs.readFileSync(path.join(dir, name), 'utf8').includes('translation_key: command-code-provider-api-client-guide'));
  return fs.readFileSync(path.join(dir, file), 'utf8');
};
const blocks = (source, language) => [...source.matchAll(new RegExp(`^\`\`\`${language}\\n([\\s\\S]*?)^\`\`\``, 'gm'))].map(match => match[1]);

for (const locale of locales) {
  const url = `${locale.prefix}${slug}`;

  test(`${locale.lang} Command Code guide links to its other languages and states what was checked`, () => {
    const links = hrefs(readPage(url)).map(href => href.replace(/^https?:\/\/[^/]+/, ''));
    for (const other of locales) assert.ok(links.includes(`${other.prefix}${slug}`), other.lang);

    const article = readArticle(url);
    const start = text(article.slice(0, article.search(/<h2[\s>]/)));
    assert.ok(start.includes(locale.checked));
    assert.ok(start.includes(locale.untested));
    assert.ok(text(article).includes(locale.advice));
    assert.ok(!text(article.replace(/<figure[\s\S]*?<\/figure>/g, '')).includes('**'), 'bold markers are rendered');
  });

  test(`${locale.lang} Command Code guide opens with four plans by three tools`, () => {
    const rows = [...readArticle(url).match(/<tbody>([\s\S]*?)<\/tbody>/)[1].matchAll(/<tr>([\s\S]*?)<\/tr>/g)]
      .map(row => [...row[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map(cell => text(cell[1])));

    assert.equal(rows.length, 4);
    assert.deepEqual(rows.slice(0, 3).map(row => row[0]), ['Go', 'GOAT', 'Pro']);
    for (const [index, row] of rows.entries()) {
      assert.equal(row.length, 4);
      for (const cell of row.slice(1)) {
        assert.ok(cell.startsWith(index === 0 ? locale.denied : locale.eligible), cell);
        assert.ok(cell.includes(locale.evidence), cell);
      }
      if (index > 0) assert.ok(row[3].includes(locale.unknown), row[3]);
    }
  });

  test(`${locale.lang} Command Code guide configs parse, use the right base URLs and contain no real key`, () => {
    const source = readSource(locale.source);
    const [v2, v1] = blocks(source, 'json').filter(block => block.includes('$schema')).map(block => JSON.parse(block));
    const id = 'deepseek/deepseek-v4.1-flash';

    assert.equal(v2.providers.commandcode.settings.baseURL, `${api}/v1`);
    assert.deepEqual(v2.providers.commandcode.env, ['CMD_API_KEY']);
    assert.equal(v1.provider.commandcode.options.baseURL, `${api}/v1`);
    assert.equal(v1.provider.commandcode.options.apiKey, '{env:CMD_API_KEY}');
    for (const [config, provider] of [[v2, v2.providers.commandcode], [v1, v1.provider.commandcode]]) {
      assert.equal(config.model, `commandcode/${id}`);
      assert.ok(provider.models[id]);
    }

    const models = blocks(source, 'json').find(block => block.startsWith('{"id"')).trim().split('\n').map(line => JSON.parse(line));
    assert.deepEqual(models.map(model => model.supported_endpoints.includes('/responses')), [true, false]);

    const [toml] = blocks(source, 'toml');
    assert.ok(toml.includes(`base_url = "${api}/v1"`));
    assert.ok(toml.includes('env_key = "CMD_API_KEY"'));
    assert.ok(toml.includes('wire_api = "responses"'));

    assert.equal(source.match(/^export ANTHROPIC_BASE_URL="([^"]+)"$/m)[1], api);
    const keys = [...source.matchAll(/^export (?:CMD_API_KEY|ANTHROPIC_AUTH_TOKEN)="([^"]+)"$/gm)].map(match => match[1]);
    assert.ok(keys.length >= 3);
    for (const key of keys) assert.match(key, /^<.+>$/);
    assert.doesNotMatch(source, /\b(?:sk|user|cmd)[-_][A-Za-z0-9_-]{16,}/);
  });

  test(`${locale.lang} Command Code guide gives every error a linkable heading, a cause and a next step`, () => {
    const article = readArticle(url);
    const ids = [...article.matchAll(/<h[23] id="([^"]+)"/g)].map(match => decodeURIComponent(match[1]));
    const errors = ['401-UNAUTHORIZED', '403-upgrade-required', '403-MODEL-NOT-IN-PLAN', '400-session-id-required', locale.system, '404-Not-found'];

    assert.ok(hrefs(article).includes(`${url}#${locale.fixes}`));
    assert.ok(ids.includes(locale.fixes), locale.fixes);
    assert.deepEqual(ids.filter(id => /^40\d/.test(id)), errors);
    for (const id of errors) {
      const section = article.split(/<h[23] id="/).find(part => decodeURIComponent(part.slice(0, part.indexOf('"'))) === id);
      for (const label of locale.cause) assert.ok(section.includes(`<strong>${label}</strong>`), `${id} ${label}`);
    }
    for (const header of ['CommandCode-Session-Id', 'x-session-id', 'X-Claude-Code-Session-Id', 'session-id', 'session_id']) {
      assert.ok(article.includes(`<code>${header}</code>`), header);
    }
    assert.ok(text(article).includes('2026') && text(article).includes('23:59 UTC'));
  });

  test(`${locale.lang} Command Code guide sends outdated clients to the update steps in the pricing article`, () => {
    const section = readArticle(url).split(/<h[23] id="/).find(part => part.startsWith('403-upgrade-required'));
    assert.ok(section.includes('This version of Command Code is no longer supported'));

    const [page, anchor] = hrefs(section).find(href => href.startsWith(`${locale.links[0]}#`)).split('#');
    assert.ok(readArticle(page).includes(`<h2 id="${anchor}"`), anchor);
  });

  test(`${locale.lang} related articles link to the Command Code guide in the same language`, () => {
    for (const link of locale.links) assert.ok(hrefs(readArticle(link)).includes(url), link);
  });
}
