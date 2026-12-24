import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const output = process.env.BLOG_TEST_PUBLIC_DIR || path.resolve('public');
const postPath = '2026/09/14/ai-coding-tools-subscription-comparison';
const locales = [
  {
    prefix: '',
    posts: 'source/_posts',
    linkedFrom: [
      '2026-05-06-AI-coding-工具比較：Claude-Code、Codex、Cursor-怎麼選？.md',
      '2026-12-10-Cursor-改名-Grok-Build.md',
    ],
  },
  ...['zh-cn', 'en'].map(locale => ({
    prefix: `${locale}/`,
    posts: `source/${locale}/_posts`,
    linkedFrom: [
      '2026-05-06-claude-code-vs-codex-vs-cursor.md',
      '2026-12-10-cursor-renamed-grok-build-plans-pricing.md',
    ],
  })),
];

const dollars = text => [...text.matchAll(/\$([\d,]+)/g)].map(match => Number(match[1].replace(/,/g, '')));
const sum = values => values.reduce((total, value) => total + value, 0);

function readPost({ posts }) {
  return fs.readFileSync(path.join(posts, '2026-09-14-ai-coding-tools-subscription-comparison.md'), 'utf8');
}

// The budget table is the first section after the excerpt marker.
function budgetRows(markdown) {
  const section = markdown.split('<!--more-->')[1].trim().split(/\n## /)[0];
  return section.split('\n').filter(line => line.startsWith('| **$')).map(line => {
    const [budget, pick, options] = line.split('|').slice(1, -1).map(cell => cell.trim());
    return {
      budget: dollars(budget)[0],
      pick: pick.split('<br>')[0].replace(/\*\*/g, ''),
      plans: options.split('<br>').filter(item => !item.startsWith('**')),
      notes: options.split('<br>').filter(item => item.startsWith('**')),
    };
  });
}

// "A $20 + B $8 (total $28)" -> 28; also checks that the stated total adds up.
function planTotal(plan) {
  const prices = dollars(plan.replace(/[（(].*$/, ''));
  const stated = dollars(plan.match(/[（(].*$/)?.[0] || '');
  const total = sum(prices);
  assert.ok(prices.length > 0, `plan needs a price: ${plan}`);
  if (prices.length > 1) assert.deepEqual(stated, [total], `stated total is wrong: ${plan}`);
  return total;
}

test('subscription budget table lists four budgets and never exceeds them', () => {
  for (const locale of locales) {
    const rows = budgetRows(readPost(locale));
    assert.deepEqual(rows.map(row => row.budget), [20, 30, 100, 200]);
    for (const row of rows) {
      assert.ok(row.plans.length >= 3, `$${row.budget} should offer a real choice`);
      assert.equal(row.notes.length, 2, `$${row.budget} should state the 5-hour limit and chat sharing`);
      for (const plan of [row.pick, ...row.plans]) {
        assert.ok(planTotal(plan) <= row.budget, `${plan} exceeds $${row.budget}`);
      }
      assert.ok(row.plans.includes(row.pick), `the pick must be one of the listed plans: ${row.pick}`);
    }
  }
});

test('subscription budget table gives the same plans and picks in every language', () => {
  const normalize = plan => plan.replace(/[（(].*$/, '').trim();
  const [reference, ...others] = locales.map(locale => budgetRows(readPost(locale)).map(row => ({
    budget: row.budget,
    pick: normalize(row.pick),
    plans: row.plans.map(normalize),
  })));
  for (const rows of others) assert.deepEqual(rows, reference);
});

test('Copilot credits add up and match in every language', () => {
  for (const locale of locales) {
    const section = readPost(locale).split(/\n## /).at(-1);
    const rows = [...section.matchAll(/^\| \*\*(Pro\+?|Max)\*\* \| (\$\d+) \| ([^|]+) \|$/gm)].map(([, plan, price, credits]) => {
      const [total, base, flex] = credits.match(/\d[\d,]*/g).map(value => Number(value.replace(/,/g, '')));
      assert.equal(base + flex, total, `${plan} credits do not add up`);
      return [plan, price, total];
    });
    assert.deepEqual(rows, [['Pro', '$10', 1500], ['Pro+', '$39', 7000], ['Max', '$100', 20000]]);
  }
});

test('subscription comparison keeps its URLs and is linked once from both related posts', () => {
  for (const { prefix, posts, linkedFrom } of locales) {
    assert.ok(fs.existsSync(path.join(output, prefix, postPath, 'index.html')), `/${prefix}${postPath}/ must exist`);
    for (const source of linkedFrom) {
      const markdown = fs.readFileSync(path.join(posts, source), 'utf8');
      const links = [...markdown.matchAll(/\]\(([^)\s]+)\)/g)]
        .map(match => match[1])
        .filter(href => href.includes(postPath));
      assert.deepEqual(links, [`/${prefix}${postPath}/`], `${source} should link once to the same-language comparison`);
    }
  }
});
