import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const output = process.env.BLOG_TEST_PUBLIC_DIR || path.resolve('public');
const enSlug = 'command-code-go-goat-moat-pricing-analysis';
const comparison = '2026-09-14-ai-coding-tools-subscription-comparison.md';

const locales = [
  {
    lang: 'zh-TW',
    posts: 'source/_posts',
    file: '2026-11-26-Command-Code-方案性價比分析.md',
    url: '/2026/11/26/Command-Code-方案性價比分析/',
    openCode: '2026-12-11-OpenCode-Go-方案性價比分析.md',
    summary: '**12 月更新（查證日期：2026-12-23）**',
    updateUseless: '更新無效',
    notKey: '不一定是金鑰',
    keepPlan: '不用換方案',
    oldAnchors: ['先用生活比喻看懂三個方案', '懶人直接看結論', '拆解平均-Token-成本', 'MOAT-回本門檻怎麼算', 'MOAT-年繳-vs-月繳', '荷包真實有感', '30-秒決策流程圖', '下手前必看的-7-個注意事項', '參考資料'],
  },
  {
    lang: 'zh-CN',
    posts: 'source/zh-cn/_posts',
    file: `2026-11-26-${enSlug}.md`,
    url: `/zh-cn/2026/11/26/${enSlug}/`,
    openCode: '2026-12-11-opencode-go-plus-pricing-analysis.md',
    summary: '**12 月更新（核实日期：2026-12-23）**',
    updateUseless: '升级无效',
    notKey: '不一定是密钥',
    keepPlan: '不用换套餐',
    oldAnchors: ['先用生活类比看懂三个套餐', '省流版结论', '拆解平均-Token-成本', 'MOAT-回本门槛怎么算', 'MOAT-年付-vs-月付', '账单真实对比', '30-秒决策流程图', '下单前必读的-7-个注意事项', '参考资料'],
  },
  {
    lang: 'en',
    posts: 'source/en/_posts',
    file: `2026-11-26-${enSlug}.md`,
    url: `/en/2026/11/26/${enSlug}/`,
    openCode: '2026-12-11-opencode-go-plus-pricing-analysis.md',
    summary: '**December update (verified 2026-12-23)**',
    updateUseless: "Updating won't help",
    notKey: 'not necessarily your key',
    keepPlan: 'Keep your plan',
    oldAnchors: ['The-Simple-Analogy', 'The-Shortcut-Answer', 'Effective-Token-Cost-Curve', 'MOAT-Breakeven-Math', 'Annual-vs-Monthly-MOAT', 'Real-World-Dollar-Savings', '30-Second-Decision-Flowchart', '7-Important-Caveats', 'References'],
  },
];

const read = (locale, file = locale.file) => fs.readFileSync(path.join(locale.posts, file), 'utf8');
const count = (text, needle) => text.split(needle).length - 1;
const dollars = text => [...text.matchAll(/\$([\d,]+(?:\.\d+)?)/g)].map(match => Number(match[1].replace(/,/g, '')));
const percents = text => [...text.matchAll(/([+−-]?\d+)%/g)].map(match => Number(match[1].replace('−', '-')));
const round2 = value => Math.round(value * 100) / 100;

// Tables in document order; each is a list of rows, each row a list of cells (header first).
function tablesOf(markdown) {
  return markdown.split(/\n\s*\n/)
    .filter(block => /^\|.*\|\n\|[\s:|-]+\|\n/.test(block))
    .map(block => block.trim().split('\n').filter((_, index) => index !== 1)
      .map(line => line.slice(1, -1).split(' | ').map(cell => cell.trim())));
}

const changeOf = (before, now) => ({
  difference: now - before,
  percent: Math.round(((now - before) / before) * 100),
  left: Math.round((now / before) * 100),
});

// Usage above the reachable allowance is topped up at list price.
const billWithoutMoat = (fee, reachable, usage) => fee + Math.max(0, usage - reachable);
const billWithMoat = (fee, moatFee, reachable, usage, discount) => (
  fee + moatFee + Math.max(0, usage - reachable) * (1 - discount)
);

for (const locale of locales) {
  const { lang } = locale;

  test(`${lang}: Command Code update opens with a dated summary and keeps its URL`, () => {
    const post = read(locale);
    const intro = post.slice(post.indexOf('](cover.jpg)'), post.indexOf('<!--more-->'));
    const title = post.match(/^title: "(.+)"$/m)[1];
    const description = post.match(/^description: "(.+)"$/m)[1];

    assert.equal(count(post, '<!--more-->'), 1);
    assert.ok(intro.replace(/^\]\(cover\.jpg\)\s*/, '').startsWith(locale.summary));
    for (const fact of ['12/15', '403', '1.96.0', '0.2.4', '0.2.7', '$3', '$6', '$10', 'API', 'MOAT']) {
      assert.ok(intro.includes(fact), `summary should mention ${fact}`);
    }
    for (const text of [title, description]) {
      assert.match(text, /12\/15/);
      assert.match(text, /403/);
      assert.match(text, /Go (额度|額度|limits|plan limits)/i);
    }
    assert.match(post, /^date: 2026-11-26 11:34:00$/m);
    assert.ok(fs.existsSync(path.join(output, locale.url, 'index.html')), `${locale.url} should be built`);
  });

  test(`${lang}: the error table separates old versions, unsupported plans, false 401s, and bad keys`, () => {
    const [errors] = tablesOf(read(locale));
    const rows = errors.slice(1);

    assert.ok(rows.length >= 3);
    assert.match(rows[0].join(' '), /HTTP 403.*1\.96\.0.*0\.2\.4.*0\.2\.7.*dsh-commandcode-provider\/issues\/157/);
    assert.match(rows[1][0], /HTTP 403/);
    assert.ok(rows[1][1].includes(locale.updateUseless));
    assert.match(rows[1][1], /GOAT.*MOAT/);
    // A 401 in a third-party tool means a plan change on Go, but a key change on plans with API access.
    assert.match(rows[2][0], /401.*\*\*Go\*\*/);
    assert.match(rows[2][1], /GOAT.*MOAT/);
    assert.ok(rows[2][2].includes(locale.notKey));
    assert.match(rows[2][3], /commandcode-proxy\/issues\/76/);
    assert.match(rows[3][0], /401.*GOAT.*MOAT/);
    assert.ok(rows[3][1].includes(locale.keepPlan));
    assert.match(rows[3][3], /docs\/provider.*command-code\/issues\/1084/);
  });

  test(`${lang}: limit and model credit changes match their before and after values`, () => {
    const [, limits, , credits] = tablesOf(read(locale));

    assert.deepEqual(limits.slice(1).map(row => dollars(row[1])[0]), [3, 6, 10]);
    assert.deepEqual(limits.slice(1).map(row => dollars(row[2])[0]), [2, 5, 10]);
    for (const row of limits.slice(1, 3)) {
      const change = changeOf(dollars(row[2])[0], dollars(row[1])[0]);
      assert.equal(dollars(row[3])[0], change.difference);
      assert.equal(percents(row[3])[0], change.percent);
    }

    assert.deepEqual(credits.slice(1).map(row => [row[0], dollars(row[1])[0], dollars(row[2])[0]]), [
      ['Qwen 3.8 27B', 70, 15],
      ['DeepSeek V4.1 Flash Fast', 60, 45],
      ['DeepSeek V4.1 Flash Ultrafast', 20, 10],
      ['GLM-5.3', 70, 60],
      ['Kimi K3.1 Pro', 20, 60],
    ]);
    for (const row of credits.slice(1)) {
      const change = changeOf(dollars(row[1])[0], dollars(row[2])[0]);
      assert.equal(dollars(row[3])[0], Math.abs(change.difference));
      assert.equal(row[3].startsWith('−'), change.difference < 0);
      assert.equal(percents(row[3])[0], change.percent);
      assert.equal(percents(row[4])[0], change.left);
    }

    // The summary names every model whose credits fell, with its current value, and no other model.
    const summary = read(locale).split('\n').find(line => line.startsWith('- **') && line.includes('Qwen 3.8 27B'));
    const reduced = credits.slice(1).filter(row => dollars(row[2])[0] < dollars(row[1])[0]);
    assert.equal(dollars(summary).length, reduced.length);
    for (const row of reduced) {
      assert.match(summary, new RegExp(`${row[0].replaceAll('.', '\\.')}[^$A-Z]*\\$${dollars(row[2])[0]}(?!\\d)`));
    }
  });

  test(`${lang}: breakeven points follow from the plan prices and caps in the article`, () => {
    const [, , plans, , , spread] = tablesOf(read(locale));
    const [, price, fiveHour, weekly, monthly] = plans.map(row => row.slice(1).map(cell => dollars(cell)));
    const goFee = price[0][0];
    const goatFee = price[1][0];
    const moatFee = price[2][1];
    const discount = 0.6;

    assert.deepEqual([goFee, goatFee, price[2]], [1, 10, [60, 5, 10]]);
    [monthly, weekly, fiveHour].forEach((caps, index) => {
      const [, reachable, goVsGoat, moat] = spread[index + 1];
      const go = caps[0][0];
      const goat = caps[1][0];
      const first = dollars(goVsGoat)[0];
      const second = dollars(moat)[0];

      assert.deepEqual(dollars(reachable), [go, goat]);
      assert.equal(billWithoutMoat(goFee, go, first), billWithoutMoat(goatFee, goat, first));
      assert.equal(second, round2(goat + moatFee / discount));
      assert.ok(Math.abs(
        billWithoutMoat(goatFee, goat, second) - billWithMoat(goatFee, moatFee, goat, second, discount),
      ) < 0.01);
    });
    // API only: annual MOAT alone ties with GOAT at $12.50 of usage.
    assert.equal(billWithMoat(0, moatFee, 0, 12.5, discount), goatFee);
    // Qwen 3.8 27B ($6 on Go, $15 on GOAT) and V4.1 Flash Fast ($6, $45) both tie at $15.
    assert.equal(billWithoutMoat(goFee, 6, 15), goatFee);
    assert.equal(billWithoutMoat(goatFee, 15, 15), goatFee);
  });

  test(`${lang}: existing section anchors survive and related posts link here once`, () => {
    const html = fs.readFileSync(path.join(output, locale.url, 'index.html'), 'utf8');
    const ids = [...html.matchAll(/<h[23] id="([^"]+)"/g)].map(match => match[1]);

    for (const anchor of locale.oldAnchors) {
      assert.ok(ids.some(id => id.startsWith(anchor)), `missing anchor ${anchor}`);
    }
    assert.equal(count(read(locale, comparison), `](${locale.url})`), 1);
    assert.equal(count(read(locale, locale.openCode), `](${locale.url})`), 1);
  });
}

test('the three Command Code versions state the same figures in the same order', () => {
  // Table cells only: prose word order differs between languages.
  const figures = locales.map(locale => tablesOf(read(locale)).map(table => table.map(row => (
    row.map(cell => [...dollars(cell), ...percents(cell)].sort((a, b) => a - b))
  ))));

  assert.deepEqual(figures[1], figures[0]);
  // The original discount columns use 四折 in Chinese and "60% off" in English, so compare the new tables.
  assert.deepEqual(figures[2].slice(0, 6), figures[0].slice(0, 6));
});
