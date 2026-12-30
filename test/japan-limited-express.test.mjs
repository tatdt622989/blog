import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const data = require('../lib/japan-limited-express-data');
const {
  BOARDING_TYPES, LOCALES, VERDICTS, buildFeeIndex, comparePlans, formatDate, onboardDifference, renderJapanLimitedExpress, travelMinutes,
} = require('../lib/japan-limited-express');

const output = process.env.BLOG_TEST_PUBLIC_DIR || path.resolve('public');
const slug = '2026/12/30/japan-limited-express-extra-fee-lookup/';
const pages = {
  'zh-TW': { prefix: '/', source: 'source/_posts/2026-12-30-日本電車寫特急要另外加錢嗎.md', checked: '2026/12/30', notAutomatic: '不會自動幫你買特急券', icArea: '起站和終站都能用交通 IC 卡' },
  'zh-CN': { prefix: '/zh-cn/', source: 'source/zh-cn/_posts/2026-12-30-japan-limited-express-extra-fee-lookup.md', checked: '2026/12/30', notAutomatic: '不会自动帮你买特急券', icArea: '起点站和终点站都能用交通 IC 卡' },
  en: { prefix: '/en/', source: 'source/en/_posts/2026-12-30-japan-limited-express-extra-fee-lookup.md', checked: 'December 30, 2026', notAutomatic: 'does not buy a limited express ticket', icArea: 'first and last stations both accept IC cards' },
};
const company = id => data.COMPANIES.find(item => item.id === id);
const text = html => html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
const readPage = locale => fs.readFileSync(path.join(output, pages[locale].prefix, slug, 'index.html'), 'utf8');
const article = html => html.slice(html.indexOf('itemprop="articleBody"'), html.indexOf('class="related-posts"'));

// 頁面內容的數字清單，三種語言排序後要一模一樣。
const amounts = html => (text(html).match(/¥[\d,]+|[\d,]+ 日[圓元]/g) || []).map(value => value.replace(/[^\d]/g, '')).sort();

function everyText(value, visit, trail = '') {
  if (!value || typeof value !== 'object') return;
  if ('zh-TW' in value) { visit(value, trail); return; }
  for (const [key, child] of Object.entries(value)) everyText(child, visit, `${trail}.${key}`);
}

test('every train fee text exists in all three languages without emoji', () => {
  let count = 0;
  everyText(data, (value, trail) => {
    count += 1;
    for (const locale of LOCALES) {
      assert.ok(typeof value[locale] === 'string' && value[locale].trim(), `${trail} is missing ${locale}`);
      assert.doesNotMatch(value[locale], /\p{Extended_Pictographic}/u, trail);
    }
  });
  assert.ok(count > 150);
});

test('every company can be looked up with its trains, rules, sources and check date', () => {
  const ids = data.COMPANIES.map(item => item.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ['jr-east', 'jr-west', 'keisei', 'tobu', 'seibu', 'keio', 'odakyu', 'tokyu', 'keikyu', 'tokyo-metro', 'sotetsu', 'meitetsu', 'kintetsu', 'nankai', 'keihan', 'hankyu', 'hanshin', 'nishitetsu']) assert.ok(ids.includes(id), id);
  assert.ok(ids.filter(id => !id.startsWith('jr-')).length >= 15);
  for (const item of data.COMPANIES) {
    assert.ok(VERDICTS.includes(item.verdict), item.id);
    assert.ok(BOARDING_TYPES.includes(item.boarding.type), item.id);
    assert.match(item.checked, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(item.links.length > 0 && item.links.every(([label, url]) => label && url.startsWith('https://')), item.id);
    for (const service of item.services) {
      assert.ok(['yes', 'no', 'na'].includes(service.extra), service.train);
      if (service.extra !== 'yes') assert.equal(service.fees.length, 0, `${service.train} should have no charge`);
      if (service.extra === 'no' && !item.id.startsWith('jr-')) assert.ok(['official', 'derived'].includes(service.rule), service.train);
      for (const fee of service.fees) assert.ok(Number.isInteger(fee.yen) && fee.yen > 0, fee.key);
    }
  }
});

test('the same word 特急 is free, paid or split by car as each company publishes it', () => {
  const extras = (id, train) => company(id).services.filter(item => item.train.includes(train)).map(item => item.extra);
  assert.deepEqual(extras('hankyu', '京都線の特急'), ['no']);
  assert.deepEqual(extras('hankyu', 'PRiVACE'), ['yes']);
  assert.deepEqual(extras('keio', '特急'), ['no']);
  assert.deepEqual(extras('keio', '京王ライナー'), ['yes']);
  assert.deepEqual(extras('keisei', 'アクセス特急'), ['no']);
  assert.deepEqual(extras('keisei', 'スカイライナー'), ['yes']);
  assert.deepEqual(extras('kintetsu', '特急（普通の座席）'), ['yes']);
  assert.deepEqual(extras('odakyu', 'ロマンスカー'), ['yes']);
  assert.deepEqual(extras('meitetsu', 'ミュースカイ'), ['yes']);
  assert.deepEqual(extras('meitetsu', '一部特別車'), ['yes', 'no']);
  assert.deepEqual(extras('nankai', 'ラピート'), ['yes']);
  assert.deepEqual(extras('nankai', 'サザン'), ['yes', 'no']);
  assert.deepEqual(extras('hanshin', '特急・直通特急'), ['no']);
  assert.deepEqual(extras('jr-west', 'はるか'), ['yes', 'yes'], 'JR non-reserved seats still need a ticket');
  assert.deepEqual(extras('jr-west', '新快速・関空快速'), ['no']);
  assert.deepEqual(extras('jr-west', 'うれしート'), ['yes'], 'some rapid trains have paid seats');
  assert.deepEqual(extras('jr-west', 'Aシート'), ['yes']);
  assert.equal(company('tokyo-metro').verdict, 'none');
  assert.equal(company('tokyo-metro').services[0].extra, 'na');
  assert.deepEqual(['hankyu', 'keio', 'meitetsu', 'nankai', 'keisei'].map(id => company(id).verdict), Array(5).fill('mixed'));
  assert.deepEqual(['jr-east', 'jr-west', 'kintetsu', 'odakyu'].map(id => company(id).verdict), Array(4).fill('paid'));
});

test('published charges keep their amounts and effective dates', () => {
  const all = Object.fromEntries(data.COMPANIES.flatMap(item => item.services.flatMap(service => service.fees)).map(fee => [fee.key, fee]));
  for (const [key, yen, from] of [
    ['nankai-online', 550, '2026-04-01'], ['nankai-advance', 700, '2026-04-01'], ['nankai-onboard', 1000, '2026-04-01'],
    ['nankai-super', 210, '2026-04-01'], ['skyliner-airport', 1300, undefined], ['skyliner-airport-2027', 1500, '2027-03-13'],
    ['skyliner-aoto', 1050, undefined], ['skyliner-aoto-2027', 1250, '2027-03-13'], ['skyliner-shinkamagaya', 800, undefined], ['skyliner-shinkamagaya-2027', 1000, '2027-03-13'],
    ['shimakaze-room', 1050, undefined], ['shimakaze-room-2027', 5000, '2027-03-13'], ['shimakaze-car', 1050, undefined], ['shimakaze-car-2027', 1900, '2027-03-13'],
    ['hinotori-premium', 900, undefined], ['hinotori-premium-2027', 1500, '2027-03-13'], ['kintetsu-deluxe-nara', 210, undefined], ['kintetsu-deluxe-nara-2027', 250, '2027-03-13'],
    ['aoniyoshi-solo-nara', 370, undefined], ['aoniyoshi-solo-nara-2027', 390, '2027-03-13'],
    ['qseat', 500, undefined], ['tokyu-strain', 350, undefined], ['nishitetsu-nliner', 400, undefined],
    ['keio-weekday-online', 500, '2026-10-01'], ['keio-weekday-machine', 600, '2026-10-01'], ['keio-weekend-online', 400, '2026-10-01'], ['keio-weekend-machine', 500, '2026-10-01'],
    ['keio-standing', 400, '2026-10-01'], ['ureseat-online', 300, undefined], ['ureseat-machine', 530, undefined], ['aseat-online', 600, undefined], ['aseat-machine', 840, undefined],
    ['meitetsu-mu', 450, undefined], ['meitetsu-mu-off', 300, undefined], ['hankyu-privace', 500, undefined], ['kintetsu-kyoto-nara', 520, undefined],
    ['romancecar-hakone', 1200, undefined], ['romancecar-hakone-online', 1150, undefined], ['haruka-tennoji', 1290, undefined], ['haruka-tennoji-free', 760, undefined],
  ]) {
    assert.equal(all[key].yen, yen, key);
    assert.equal(all[key].from, from, key);
  }
  // 一個人坐あをによし，多付的是兒童特急券加兒童特別車兩券，各自半價後進位到 10 日圓
  const child = key => Math.ceil(all[key].yen / 20) * 10;
  assert.equal(all['aoniyoshi-solo-nara'].yen, child('kintetsu-kyoto-nara') + child('kintetsu-deluxe-nara'));
  assert.equal(all['aoniyoshi-solo-nara-2027'].yen, child('kintetsu-kyoto-nara') + child('kintetsu-deluxe-nara-2027'));
  assert.deepEqual(data.JR_EAST_FARES.map(row => [row.maxKm, row.advance, row.onboard]), [
    [50, 760, 1020], [100, 1020, 1280], [150, 1580, 1840], [200, 2240, 2500], [300, 2550, 2810], [400, 2900, 3160],
  ]);
  assert.deepEqual(data.JR_EAST_FARES.map(onboardDifference), Array(6).fill(260));
});

test('paid cars and ticket names match what is written on the train and the ticket machine', () => {
  const row = (id, train, extra = 'yes') => company(id).services.find(item => item.train.includes(train) && item.extra === extra);
  for (const locale of LOCALES) {
    // 京阪 3000 系有兩節付費車廂，8000 系只有一節，結論與兩列車廂都要分開寫
    for (const value of [company('keihan').answer, row('keihan', '特急', 'no').car, row('keihan', 'プレミアムカー').car]) {
      assert.match(value[locale], /3000 (系|series).*8000 (系|series)|5 and 6 .*3000 series.*car 6 .*8000 series/, locale);
      assert.match(value[locale], /5、6 [號号]車|5、6 号车|cars 5 and 6/i, locale);
    }
    assert.match(row('nankai', 'サザン').ticket[locale], /座席指定券/);
    assert.doesNotMatch(row('nankai', 'サザン').ticket[locale], /特急券|Limited express ticket/);
    assert.match(row('nishitetsu', 'Nライナー').ticket[locale], /座席料金券/);
    assert.match(company('tokyu').answer[locale], /Q SEAT.*S-TRAIN/);
    assert.match(company('tokyu').boarding.text[locale], /S-TRAIN.*200/);
    assert.match(company('nankai').tip[locale], /350/);
    // JR 西日本的快速車不能只寫不用加錢；付費區在哪、車內不賣都要講到
    assert.match(company('jr-west').answer[locale], /うれしート.*Aシート/);
    assert.match(row('jr-west', '新快速・関空快速', 'no').car[locale], /うれしート.*Aシート/);
    assert.match(row('jr-west', 'うれしート').car[locale], /のれん/);
    assert.match(row('jr-west', 'Aシート').car[locale], /9 號車|9 号车|Car 9/);
    assert.match(company('jr-west').boarding.text[locale], /うれしート.*Aシート.*(車內不賣|车上不卖|not sold on board)/);
    // 京王ライナー的立席比座位便宜，但只在平日部分班次、只在網路賣，也不能坐
    const standing = row('keio', '京王ライナー').fees.find(fee => fee.key === 'keio-standing').label[locale];
    assert.match(standing, /立席/);
    assert.match(standing, /平日.*(網路|网上)|weekday.*online/);
    assert.match(row('keio', '京王ライナー').note[locale], /不能坐|must stand/);
    // あをによし沒有單人座，獨自搭車要多買一份兒童票券
    assert.match(row('kintetsu', 'あをによし').note[locale], /あをによし(沒有單人座|没有单人座| has no single seats).*(兒童特急券|儿童特急券|child limited express ticket).*(兒童特別車兩券|儿童特别车两券|child special car ticket)/);
    // 府中、京王永山以後免券只適用京王ライナー，Mt.TAKAO 號全程要券
    assert.match(row('keio', '京王ライナー').note[locale], /京王ライナー(下行| trains leaving).*(永山|Nagayama).*Mt\.TAKAO.*(全程都要券|whole trip)/);
  }
});

test('unknown onboard rules stay unknown instead of being guessed', () => {
  assert.deepEqual(Object.fromEntries(data.COMPANIES.map(item => [item.id, item.boarding.type])), {
    'jr-east': 'onboard', 'jr-west': 'unknown', keisei: 'onboard', tobu: 'onboard', seibu: 'onboard', keio: 'onboard', odakyu: 'restricted', tokyu: 'restricted', keikyu: 'restricted',
    'tokyo-metro': 'restricted', sotetsu: 'na', meitetsu: 'onboard', kintetsu: 'advance', nankai: 'onboard', keihan: 'unknown', hankyu: 'restricted', hanshin: 'na', nishitetsu: 'advance',
  });
  assert.match(company('kintetsu').boarding.text['zh-TW'], /未知/);
});

test('route differences are calculated from the two trips', () => {
  const plan = (depart, arrive, base, surcharge) => ({ train: 'x', depart, arrive, base, surcharge });
  const result = comparePlans({ ordinary: plan('09:50', '11:10', 800), express: plan('10:00', '10:45', 800, 'a') }, new Map([['a', 650]]));
  assert.deepEqual(result, {
    ordinary: { base: 800, extra: 0, total: 800, minutes: 80 }, express: { base: 800, extra: 650, total: 1450, minutes: 45 }, extraCost: 650, savedMinutes: 35,
  });
  assert.throws(() => comparePlans({ ordinary: plan('09:00', '10:00', 1), express: plan('09:00', '09:30', 1, 'missing') }, new Map()), /Unknown fee key/);
  assert.throws(() => travelMinutes(plan('10:00', '09:00', 1)), /Arrival/);
  assert.throws(() => travelMinutes(plan('9:00', '10:00', 1)), /Invalid time/);
});

test('the ten routes keep their totals, time and transfers', () => {
  const fees = buildFeeIndex();
  assert.deepEqual(data.EXAMPLES.map(item => {
    const { ordinary, express, extraCost, savedMinutes } = comparePlans(item, fees);
    return [item.id, ordinary.total, ordinary.minutes, express.total, express.minutes, extraCost, savedMinutes];
  }), [
    ['example-narita-nippori', 1280, 61, 2580, 36, 1300, 25],
    ['example-narita-tokyo', 1410, 94, 3140, 60, 1730, 34],
    ['example-kansai-namba', 970, 45, 1670, 38, 700, 7],
    ['example-kansai-tennoji', 1060, 55, 2150, 34, 1090, 21],
    ['example-centrair-nagoya', 980, 38, 1430, 29, 450, 9],
    ['example-kyoto-nara', 760, 46, 1280, 33, 520, 13],
    ['example-shinjuku-hakone', 1270, 118, 2470, 85, 1200, 33],
    ['example-namba-wakayama', 970, 59, 1670, 59, 700, 0],
    ['example-ikebukuro-chichibu', 800, 101, 1700, 77, 900, 24],
    ['example-shinjuku-kofu', 2420, 154, 4000, 85, 1580, 69],
  ]);
  for (const item of data.EXAMPLES) assert.ok(item.sources.length && item.checked && item.ordinary.transfer && item.express.transfer, item.id);
});

test('effective dates are shown once when shared and per price when they differ', () => {
  const html = renderJapanLimitedExpress('companies', 'zh-TW');
  const section = id => html.slice(html.indexOf(`id="${id}"`)).split('</section>')[0];
  assert.equal(section('keio').split('</table>')[0].split('2026/10/1').length - 1, 1);
  assert.match(text(section('nankai')), /以上 2026\/4\/1 起/);
  assert.match(text(section('kintetsu')), /包廂每間再加： 1,050 日圓.*包廂新價： 5,000 日圓 （2027\/3\/13 起）/);
  assert.match(text(section('keisei')), /1,500 日圓 （2027\/3\/13 起）/);
});

test('dates follow the language and unknown views fail the build', () => {
  assert.equal(formatDate('2026-04-01', 'zh-TW'), '2026/4/1');
  assert.equal(formatDate('2026-04-01', 'en'), 'April 1, 2026');
  assert.throws(() => renderJapanLimitedExpress('typo', 'en'), /Unknown japan_express view/);
});

for (const [locale, page] of Object.entries(pages)) {
  test(`${locale}: the built guide shows every company, table and route with working anchors`, () => {
    const html = readPage(locale);
    const body = article(html);
    const intro = text(body.slice(0, body.indexOf('<h2')));
    assert.ok(intro.includes(page.notAutomatic));
    assert.ok(text(body).includes(page.icArea));
    const ids = [...body.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(ids).size, ids.length, 'ids must be unique');
    for (const id of [...data.COMPANIES.flatMap(item => [item.id, `${item.id}-answer`]), ...data.EXAMPLES.map(item => item.id), 'company-index', 'boarding-rules', 'jr-east-charges', 'sign-words', 'route-summary']) assert.ok(ids.includes(id), id);
    for (const [, target] of body.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(decodeURIComponent(target)), `broken anchor ${target}`);
    for (const item of data.COMPANIES) {
      const section = body.slice(body.indexOf(`<h3 id="${item.id}"`));
      const own = section.slice(0, section.indexOf('</section>'));
      assert.ok(own.includes(`<time datetime="${item.checked}">${page.checked}</time>`), item.id);
      for (const service of item.services) assert.ok(own.includes(service.train), service.train);
      for (const [, url] of item.links) assert.ok(own.includes(url.replaceAll('&', '&amp;')), url);
    }
    // 「已經公布的變更」要列出近鐵的新價與公告連結
    const changes = body.slice(body.lastIndexOf('<h2'));
    assert.match(text(changes), /1,050.*5,000.*1,050.*1,900.*900.*1,500/);
    assert.ok(changes.includes('20261116rw.pdf'));
    for (const [term] of data.TERMS) assert.ok(body.includes(`<strong><span lang="ja">${term}</span></strong>`), term);
    // 表格最多三欄，手機上不用左右捲就看得完
    for (const [, head] of body.matchAll(/<thead>([\s\S]*?)<\/thead>/g)) assert.ok((head.match(/<th[\s>]/g) || []).length <= 3);
    assert.doesNotMatch(body, /japan_express|\*\*|undefined|NaN/);
    for (const [other, target] of Object.entries(pages)) assert.ok(html.includes(`hreflang="${other}"`) && html.includes(`${target.prefix}${slug}`), other);
    assert.equal((fs.readFileSync(page.source, 'utf8').match(/<!--more-->/g) || []).length, 1);
  });
}

test('all three languages show the same amounts', () => {
  const expected = amounts(article(readPage('zh-TW')));
  assert.ok(expected.length > 150);
  assert.deepEqual(amounts(article(readPage('zh-CN'))), expected);
  assert.deepEqual(amounts(article(readPage('en'))), expected);
});

test('travel articles link to the guide in their own language', () => {
  for (const [locale, page] of Object.entries(pages)) {
    const folder = path.dirname(page.source);
    for (const key of ['japan-tax-free-refund-method-guide-2026', 'taiwan-2027-holidays-leave-guide', 'japan-anime-pilgrimage-guide-2026']) {
      const file = fs.readdirSync(folder).filter(name => name.endsWith('.md')).find(name => fs.readFileSync(path.join(folder, name), 'utf8').includes(`translation_key: ${key}`));
      assert.ok(fs.readFileSync(path.join(folder, file), 'utf8').includes(`](${page.prefix}${slug})`), `${locale} ${key}`);
    }
  }
});
