import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const output = process.env.BLOG_TEST_PUBLIC_DIR || path.resolve('public');
const customJs = fs.readFileSync('themes/light/source/js/custom.js', 'utf8');

const locales = [
  {
    lang: 'zh-TW',
    guide: '/2026/06/15/aseprite-install-guide/',
    extensions: '/2026/08/18/Aseprite-繪圖效率翻倍！五款必裝神級擴充套件與實戰技巧/',
    entry: '還沒裝好？先看這裡',
    choices: ['還沒買', '在 Steam 買過', '在 itch.io／Humble／Gumroad 買過'],
    steam: ['不用再付錢', '3 小時', '14 天'],
    elsewhere: '購買時的 Email',
    limits: ['試用版不能存檔', '編譯出來的版本不能散布'],
    dates: ['更新日期：2026-12-25', '資料查證日期：2026-12-25'],
    deal: ['2027-01-05 02:00', '查證日期：2026-12-25'],
  },
  {
    lang: 'zh-CN',
    guide: '/zh-cn/2026/06/15/how-to-install-aseprite/',
    extensions: '/zh-cn/2026/08/18/aseprite-extensions-pixel-art-workflow/',
    entry: '还没装好？先看这里',
    choices: ['还没买', '在 Steam 买过', '在 itch.io／Humble／Gumroad 买过'],
    steam: ['不用再花钱', '3 小时', '14 天'],
    elsewhere: '购买时的邮箱',
    limits: ['试用版不能保存文件', '编译出来的版本不能分发'],
    dates: ['更新日期：2026-12-25', '资料核对日期：2026-12-25'],
    deal: ['2027-01-05 02:00', '核对日期：2026-12-25'],
  },
  {
    lang: 'en',
    guide: '/en/2026/06/15/how-to-install-aseprite/',
    extensions: '/en/2026/08/18/aseprite-extensions-pixel-art-workflow/',
    entry: "Haven't installed it yet? Start here",
    choices: ["I haven't bought it yet", 'I bought it on Steam', 'I bought it on itch.io, Humble, or Gumroad'],
    steam: ["don't need to pay again", '3 hours', '14 days'],
    elsewhere: 'the email you used for the purchase',
    limits: ['The trial cannot save files', "you can't share the build"],
    dates: ['Updated: December 25, 2026', 'Facts checked: December 25, 2026'],
    deal: ['January 4, 2027 at 10:00 a.m. Pacific (18:00 UTC)', 'Checked December 25, 2026'],
  },
];

const readArticle = url => {
  const html = fs.readFileSync(path.join(output, url, 'index.html'), 'utf8');
  return html.slice(html.indexOf('itemprop="articleBody"'), html.indexOf('class="related-posts"'));
};
const text = html => html.replace(/<[^>]+>/g, '').replace(/&#39;|&#x27;|’/g, "'").replace(/\s+/g, ' ').trim();
const hrefs = html => [...html.matchAll(/href="([^"]+)"/g)].map(match => decodeURI(match[1]));

for (const locale of locales) {
  test(`${locale.lang} Aseprite guide lets each kind of reader open their own steps before the first heading`, () => {
    const article = readArticle(locale.guide);
    const start = article.slice(0, article.search(/<h2[\s>]/));
    const options = [...start.matchAll(/<details id="([^"]+)" name="aseprite-choice">\s*<summary>([^<]+)<\/summary>([\s\S]*?)<\/details>/g)];

    assert.deepEqual(options.map(option => option[1]), ['not-bought-yet', 'bought-on-steam', 'bought-elsewhere']);
    assert.deepEqual(options.map(option => text(option[2])), locale.choices);
    for (const [, id, , body] of options) assert.match(body, /<ol>[\s\S]*aseprite\.org\/user\//, `${id} steps`);

    const steam = text(options[1][3]);
    assert.match(steam, /Sign in through Steam/);
    for (const phrase of locale.steam) assert.ok(steam.includes(phrase), phrase);
    assert.ok(!hrefs(options[1][3]).some(href => href.includes('/buy')), 'Steam buyers are not sent to a purchase page');
    assert.ok(text(options[2][3]).includes(locale.elsewhere));
    for (const date of locale.dates) assert.ok(text(start).includes(date), date);
    assert.ok(text(start).includes('1.3.18.7'));
  });

  test(`${locale.lang} Aseprite guide compares five stores without blanks and states the license limits`, () => {
    const article = readArticle(locale.guide);
    const rows = [...article.match(/<tbody>([\s\S]*?)<\/tbody>/)[1].matchAll(/<tr>([\s\S]*?)<\/tr>/g)]
      .map(row => [...row[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map(cell => text(cell[1])));

    assert.equal(rows.length, 5);
    ['Steam', 'aseprite.org', 'itch.io', 'Humble Bundle', 'Gumroad'].forEach((store, index) => {
      assert.ok(rows[index][0].includes(store), store);
      assert.equal(rows[index].length, 4);
      assert.ok(rows[index].every(Boolean), `${store} has no blank cell`);
    });
    assert.ok(!text(article).includes('**'), 'bold markers are rendered');
    for (const limit of locale.limits) assert.ok(text(article).includes(limit), limit);

    const deal = article.match(/<div class="deal-box" id="steam-deal" data-deal-ends="([^"]+)">([\s\S]*?)<\/div>/);
    assert.equal(new Date(deal[1]).toISOString(), '2027-01-04T18:00:00.000Z');
    for (const phrase of locale.deal) assert.ok(text(deal[2]).includes(phrase), phrase);
    assert.match(deal[2], /<p data-deal="ended" hidden>/);
  });

  test(`${locale.lang} Aseprite guide and extensions article link to each other`, () => {
    assert.ok(hrefs(readArticle(locale.guide)).includes(locale.extensions));
    const extensions = readArticle(locale.extensions);
    const opening = extensions.slice(0, extensions.search(/<h2[\s>]/));
    assert.ok(text(opening).includes(locale.entry));
    assert.ok(hrefs(opening).includes(locale.guide));
  });
}

test('a deal switches to its ended line exactly at the end time', () => {
  const source = customJs.match(/function isDealEnded[\s\S]*?\n}\n\nfunction initDealBoxes[\s\S]*?\n}\n/)[0];
  const end = Date.parse('2027-01-05T02:00:00+08:00');

  for (const [now, ended] of [[end - 1, false], [end, true], [end + 1, true]]) {
    const lines = { live: { hidden: false }, ended: { hidden: true } };
    const box = {
      dataset: { dealEnds: '2027-01-05T02:00:00+08:00' },
      querySelector: selector => (selector.includes('live') ? lines.live : lines.ended),
    };
    vm.runInNewContext(`${source}\ninitDealBoxes();`, {
      document: { querySelectorAll: () => [box] },
      Date: { parse: Date.parse, now: () => now },
    });
    assert.deepEqual([lines.live.hidden, lines.ended.hidden], [ended, !ended]);
  }
  assert.equal(vm.runInNewContext(`${source}\nisDealEnded('not a date', 1)`), false);
});
