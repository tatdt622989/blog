import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const output = process.env.BLOG_TEST_PUBLIC_DIR || path.resolve('public');
const officialV51 = 'https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1';
const enSlug = 'artificial-analysis-definitive-guide-llm-selection';
const zhSlug = '選模型別再憑感覺！Artificial-Analysis-完整指南：從品質、速度到成本，情境化挑出最適合你的-AI';

const locales = [
  {
    lang: 'zh-TW',
    posts: 'source/_posts',
    slug: zhSlug,
    guide: `/2026/08/17/${zhSlug}/`,
    subscription: '/2026/09/14/ai-coding-tools-subscription-comparison/',
    notComparable: '不同版本的分數不能直接比',
    unchanged: '其餘 6 項不變',
    gaps: ['高 3 分', '高 4 分'],
    effortGap: 'max 比 low 高 6 分，每題成本約是 8 倍',
    rule: '先定可接受的分數，再從達標的設定裡挑每題成本最低的',
    answers: ['不一定，先看是不是換了版本。', '不能。', '不一定，要看用途與每題成本。'],
    note: '這是當時版本的分數，不能和 v5.1 直接比',
    sources: [
      '/2026/08/31/AI-模型排行榜怎麼看？LMArena、SWE-bench、LiveBench-與-12-個關鍵指標完整解析/',
      '/2026/09/23/Claude-Opus-5-5-上線：AA-登頂、價格降幅與完整評測解析/',
      '/2026/09/23/GPT-6-Sol、Luna-上線：Artificial-Analysis-評分、價格與選型/',
    ],
  },
  {
    lang: 'zh-CN',
    posts: 'source/zh-cn/_posts',
    slug: enSlug,
    guide: `/zh-cn/2026/08/17/${enSlug}/`,
    subscription: '/zh-cn/2026/09/14/ai-coding-tools-subscription-comparison/',
    notComparable: '不同版本的分数不能直接比较',
    unchanged: '其余 6 项不变',
    gaps: ['高 3 分', '高 4 分'],
    effortGap: 'max 比 low 高 6 分，单题成本约为 8 倍',
    rule: '先定下能接受的分数，再从达标的档位里挑单题成本最低的',
    answers: ['不一定，先看是不是换了版本。', '不能。', '不一定，要看用途和单题成本。'],
    note: '这是当时版本的分数，不能和 v5.1 直接比',
    sources: [
      '/zh-cn/2026/08/31/ai-model-leaderboards-benchmark-metrics/',
      '/zh-cn/2026/09/23/claude-opus-5-5-launch-benchmarks-pricing/',
      '/zh-cn/2026/09/23/gpt-6-sol-luna-pricing-aa-review/',
    ],
  },
  {
    lang: 'en',
    posts: 'source/en/_posts',
    slug: enSlug,
    guide: `/en/2026/08/17/${enSlug}/`,
    subscription: '/en/2026/09/14/ai-coding-tools-subscription-comparison/',
    notComparable: 'Scores from different versions cannot be compared directly',
    unchanged: 'the other 6 are unchanged',
    gaps: ['3 points higher', '4 points higher'],
    effortGap: 'Max scores 6 points higher than low and costs about 8 times as much per task',
    rule: 'Set the lowest score you can accept, then pick the cheapest setting per task that meets it',
    answers: [
      'Not necessarily; check whether the index version changed first.',
      'No.',
      'Not necessarily; it depends on your use case and the cost per task.',
    ],
    note: 'from the index version current at the time and cannot be compared directly with v5.1',
    sources: [
      '/en/2026/08/31/ai-model-leaderboards-benchmark-metrics/',
      '/en/2026/09/23/claude-opus-5-5-launch-benchmarks-pricing/',
      '/en/2026/09/23/gpt-6-sol-luna-pricing-aa-review/',
    ],
  },
];

function builtFile(pathname) {
  return path.join(output, pathname.replace(/^\//, ''), 'index.html');
}

function readBuilt(pathname) {
  return fs.readFileSync(builtFile(pathname), 'utf8');
}

function readSource({ posts, slug }) {
  return fs.readFileSync(path.join(posts, `2026-08-17-${slug}.md`), 'utf8');
}

function hrefs(html) {
  return [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(([, href]) => decodeURI(href));
}

// Each Markdown table becomes an array of rows; the separator row is dropped.
function tables(markdown) {
  return [...markdown.matchAll(/(?:^\|.*\|\n)+/gm)].map(([block]) => block
    .trim()
    .split('\n')
    .filter(line => !/^\|[-|: ]+\|$/.test(line))
    .map(line => line.slice(1, -1).split('|').map(cell => cell.replace(/\*\*/g, '').trim())));
}

const dollars = cell => Number(cell.replace('US$', ''));

test('the guide keeps its URL and answers the version question before the first heading', () => {
  for (const locale of locales) {
    const html = readBuilt(locale.guide);
    const intro = html.slice(html.indexOf('itemprop="articleBody"'), html.indexOf('id="more"'));

    for (const text of ['v5.1', '2026-12-18', '2026-12-22', locale.notComparable]) {
      assert.ok(intro.includes(text), `${locale.lang} intro includes ${text}`);
    }
    assert.ok(hrefs(intro).includes(officialV51), `${locale.lang} intro links the official announcement`);
    assert.match(html.match(/<title>([^<]+)<\/title>/)[1], /v5\.1/, `${locale.lang} title`);
    assert.match(html.match(/<meta name="description" content="([^"]+)">/)[1], /v5\.1/, `${locale.lang} description`);

    const source = readSource(locale);
    assert.match(source, /^date: 2026-08-17 14:13:06$/m, `${locale.lang} original date`);
    const description = source.match(/^description: "(.+)"$/m)[1];
    assert.ok([...description].length >= 80 && [...description].length <= 150, `${locale.lang} description length`);
  }
});

test('the version table covers v4.3 to v5.1 with dates, changes and official links', () => {
  for (const locale of locales) {
    const [versions] = tables(readSource(locale));
    const row = version => versions.find(([name]) => name.split(/[（ ]/)[0] === version);

    assert.ok(versions.every(cells => cells.length === 5), `${locale.lang} five columns`);
    assert.match(versions[0][0], /2026-12-22/, `${locale.lang} checked date`);
    for (const version of ['v5.1', 'v5.0.2', 'v5.0.1', 'v5', 'v4.3']) {
      assert.ok(row(version), `${locale.lang} ${version} row`);
      assert.match(row(version)[4], /\(https:\/\/artificialanalysis\.ai\//, `${locale.lang} ${version} link`);
    }
    assert.equal(row('v5.1')[1], '2026-12-18');
    assert.match(row('v5.1')[2], /FrontierPhysics.+CritPt v2/);
    assert.ok(row('v5.1')[2].includes(locale.unchanged), `${locale.lang} unchanged count`);
    assert.match(row('v5.1')[3], /v5\.0\.2/, `${locale.lang} average drop is relative to v5.0.2`);
    assert.equal(row('v5')[1], '2026-10-27');
    assert.equal(row('v4.3')[1], '2026-09-07');
  }
});

test('v4.3.1 and v4.3.2 have separate rows with their own release windows', () => {
  for (const locale of locales) {
    const [versions] = tables(readSource(locale));
    const released = version => versions.find(([name]) => name === version)?.[1] ?? '';

    assert.match(released('v4.3.2'), /9 月至 10 月|September to October/, `${locale.lang} v4.3.2`);
    assert.match(released('v4.3.1'), /9 月，|September 2026/, `${locale.lang} v4.3.1`);
  }
});

test('the Gemini 4 Carbon history lists its v5.1 score with the official model page', () => {
  for (const locale of locales) {
    const line = readSource(locale).split('\n').find(text => text.startsWith('- **Gemini 4 Carbon (high)')) ?? '';

    assert.match(
      line,
      /\[(?:v5\.1 [為为] 55 分|55 on v5\.1)\]\(https:\/\/artificialanalysis\.ai\/models\/gemini-4-carbon\)/,
      `${locale.lang} Gemini 4 Carbon`,
    );
  }
});

test('the score table holds only v5.1 scores and the text states matching gaps', () => {
  for (const locale of locales) {
    const source = readSource(locale);
    const [header, ...rows] = tables(source)[1];

    assert.match(header[2], /v5\.1.*2026-12-22/, `${locale.lang} header names version and date`);
    assert.deepEqual(
      rows.map(([model, effort, score]) => [model, effort, Number(score)]),
      [['Claude Opus 5.6', 'max', 65], ['Claude Fable 5.2', 'max', 62], ['GPT-6.3 Astra', 'max', 61]],
    );
    for (const gap of locale.gaps) assert.ok(source.includes(gap), `${locale.lang} ${gap}`);
  }
});

test('the effort example uses one version and its gap and cost ratio match the table', () => {
  for (const locale of locales) {
    const source = readSource(locale);
    const [header, ...rows] = tables(source)[2];
    const find = effort => rows.find(([name]) => name === effort);
    const [max, low] = [find('max'), find('low')];

    assert.match(header[1], /v5\.1/);
    assert.match(header[2], /v5\.1/);
    assert.equal(Number(max[1]) - Number(low[1]), 6);
    assert.equal(Math.round(dollars(max[2]) / dollars(low[2])), 8);
    assert.ok(source.includes(locale.effortGap), `${locale.lang} effort gap`);
    assert.ok(source.includes(locale.rule), `${locale.lang} selection rule`);
  }
});

test('the current evaluation weights add up to 100 and leave out retired evaluations', () => {
  for (const locale of locales) {
    const [, ...rows] = tables(readSource(locale))[3];
    const text = rows.map(cells => cells[1]).join(' ').replace(/[（(][^）)]*[）)]/g, '');
    const weights = [...text.matchAll(/(\d+)%/g)].map(([, value]) => Number(value));

    assert.equal(weights.length, 9, `${locale.lang} evaluation count`);
    assert.equal(weights.reduce((sum, value) => sum + value, 0), 100, `${locale.lang} total weight`);
    assert.doesNotMatch(text, /CritPt|SciCode|GDPval|AA-LCR/, `${locale.lang} retired evaluations`);
  }
});

test('the guide ends with three direct answers and a same-language subscription link', () => {
  for (const locale of locales) {
    const faq = readSource(locale).split(/^## /m).at(-1);
    const answers = faq.split(/^### .+$/m).slice(1).map(text => text.trim());

    assert.equal(answers.length, 3, `${locale.lang} question count`);
    answers.forEach((answer, index) => {
      assert.ok(answer.startsWith(locale.answers[index]), `${locale.lang} answer ${index + 1}`);
    });
    assert.ok(answers[2].includes(`](${locale.subscription})`), `${locale.lang} subscription link`);
    assert.ok(hrefs(readBuilt(locale.guide)).includes(locale.subscription), `${locale.lang} rendered link`);
    assert.ok(fs.existsSync(builtFile(locale.subscription)), `${locale.lang} subscription page exists`);
  }
});

test('older score articles warn about versions and link to the guide in the same language', () => {
  for (const locale of locales) {
    assert.ok(fs.existsSync(builtFile(locale.guide)), `${locale.lang} guide exists`);
    for (const source of locale.sources) {
      const paragraphs = [...readBuilt(source).matchAll(/<p>[\s\S]*?<\/p>/g)]
        .map(([paragraph]) => paragraph)
        .filter(paragraph => paragraph.includes(locale.note));

      assert.equal(paragraphs.length, 1, `${source} has one version note`);
      const afterNote = paragraphs[0].slice(paragraphs[0].indexOf(locale.note));
      assert.equal(hrefs(afterNote)[0], locale.guide, `${source} links to the guide`);
    }
  }
});
