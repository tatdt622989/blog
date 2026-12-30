'use strict';

const data = require('./japan-limited-express-data');

const LOCALES = ['zh-TW', 'zh-CN', 'en'];
const VERDICTS = ['free', 'mixed', 'paid', 'none'];
const BOARDING_TYPES = ['onboard', 'restricted', 'advance', 'unknown', 'na'];

const UI = {
  'zh-TW': {
    verdict: { free: '不用加錢', mixed: '看車名或車廂', paid: '特急都要另買券', none: '不適用，沒有自己的特急' },
    boarding: { onboard: '車內可以買，會比較貴', restricted: '限制車內購票', advance: '規定事前購票', unknown: '未知', na: '不用補票' },
    extra: { yes: '要', no: '不用', na: '不適用（沒有特急）' },
    derived: '依票種規則判斷', from: day => `（${day} 起）`, allFrom: day => `以上 ${day} 起`,
    companyHead: ['鐵路公司', '刷卡就能搭特急嗎'], serviceHead: ['車名與車廂', '加錢嗎', '要買什麼'],
    boardingHead: ['鐵路公司與分類', '沒買券就上車會怎樣'],
    jrHead: ['營業距離', '事前買', '車內買'], within: km => `${km} 公里以內`, more: '多',
    termHead: ['車上寫的', '意思', '不能只憑它判斷'], routeHead: ['路線', '多付', '快多少'],
    planHead: ['比較', '一般走法', '付費特急'], rows: ['列車', '成人總價', '行車時間', '轉乘'], difference: '差別',
    baseFare: '車資', surcharge: '特急券等附加費', minutes: n => `${n} 分鐘`, sameTime: '一樣快', pay: '多付', save: n => `快 ${n} 分鐘`,
    noTicket: '沒買券就上車：', links: '官方頁面：', checked: '查證日期：', arrow: '到', yen: n => `${n} 日圓`, colon: '：', comma: '，', sep: '、', open: '（', close: '）',
  },
  'zh-CN': {
    verdict: { free: '不用加钱', mixed: '看车名或车厢', paid: '特急都要另买券', none: '不适用，没有自己的特急' },
    boarding: { onboard: '车上可以买，会贵一些', restricted: '限制车上购票', advance: '规定提前购票', unknown: '未知', na: '不用补票' },
    extra: { yes: '要', no: '不用', na: '不适用（没有特急）' },
    derived: '按票种规则判断', from: day => `（${day} 起）`, allFrom: day => `以上 ${day} 起`,
    companyHead: ['铁路公司', '刷卡就能坐特急吗'], serviceHead: ['车名与车厢', '加钱吗', '要买什么'],
    boardingHead: ['铁路公司与分类', '没买券就上车会怎样'],
    jrHead: ['营业里程', '提前买', '车上买'], within: km => `${km} 公里以内`, more: '贵',
    termHead: ['车上写的', '意思', '不能只凭它判断'], routeHead: ['路线', '多付', '快多少'],
    planHead: ['对比', '一般坐法', '付费特急'], rows: ['列车', '成人总价', '行车时间', '换乘'], difference: '差别',
    baseFare: '车费', surcharge: '特急券等附加费', minutes: n => `${n} 分钟`, sameTime: '一样快', pay: '多付', save: n => `快 ${n} 分钟`,
    noTicket: '没买券就上车：', links: '官方页面：', checked: '核对日期：', arrow: '到', yen: n => `${n} 日元`, colon: '：', comma: '，', sep: '、', open: '（', close: '）',
  },
  en: {
    verdict: { free: 'No extra charge', mixed: 'Depends on the train or car', paid: 'Every 特急 costs extra', none: 'Not applicable, no 特急 of its own' },
    boarding: { onboard: 'Sold on board, at a higher price', restricted: 'Onboard sales restricted', advance: 'Must buy before boarding', unknown: 'Unknown', na: 'Nothing to buy' },
    extra: { yes: 'Yes', no: 'No', na: 'Not applicable (no 特急)' },
    derived: 'inferred from ticket rules', from: day => ` (from ${day})`, allFrom: day => `All from ${day}`,
    companyHead: ['Company', 'Is the 特急 covered by an IC card?'], serviceHead: ['Train and car', 'Extra?', 'What to buy'],
    boardingHead: ['Company and type', 'If you board without a ticket'],
    jrHead: ['Distance', 'Before boarding', 'On board'], within: km => `Up to ${km} km`, more: '+',
    termHead: ['On the sign', 'Meaning', 'What it does not tell you'], routeHead: ['Route', 'Extra cost', 'Time saved'],
    planHead: ['Compare', 'Regular train', 'Paid limited express'], rows: ['Train', 'Adult total', 'Travel time', 'Transfers'], difference: 'Difference',
    baseFare: 'Base fare', surcharge: 'extra tickets', minutes: n => `${n} min`, sameTime: 'Same time', pay: 'Pay', save: n => `${n} min faster`,
    noTicket: 'If you board without a ticket: ', links: 'Official pages: ', checked: 'Checked: ', arrow: ' to ', yen: n => `¥${n}`, colon: ': ', comma: ', ', sep: ', ', open: ' (', close: ')',
  },
};

function escapeHtml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function toMinutes(time) {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time);
  if (!match) throw new Error(`Invalid time: ${time}`);
  return Number(match[1]) * 60 + Number(match[2]);
}

function travelMinutes(plan) {
  const minutes = toMinutes(plan.arrive) - toMinutes(plan.depart);
  if (minutes <= 0) throw new Error(`Arrival must be after departure: ${plan.train}`);
  return minutes;
}

// 所有附加費放進同一張對照表，實例只寫 key，金額就不會和公司表格對不起來。
function buildFeeIndex(source = data) {
  const index = new Map();
  const add = (key, yen) => {
    if (index.has(key)) throw new Error(`Duplicate fee key: ${key}`);
    index.set(key, yen);
  };
  for (const row of source.JR_EAST_FARES) add(`jr-east-${row.maxKm}`, row.advance);
  for (const company of source.COMPANIES) {
    for (const service of company.services) for (const fee of service.fees) add(fee.key, fee.yen);
  }
  for (const fee of source.OTHER_FEES) add(fee.key, fee.yen);
  return index;
}

// 總價、價差與節省分鐘都由兩種走法算出來。
function comparePlans(example, fees = buildFeeIndex()) {
  const total = plan => {
    if (!plan.surcharge) return { base: plan.base, extra: 0, total: plan.base, minutes: travelMinutes(plan) };
    if (!fees.has(plan.surcharge)) throw new Error(`Unknown fee key: ${plan.surcharge}`);
    const extra = fees.get(plan.surcharge);
    return { base: plan.base, extra, total: plan.base + extra, minutes: travelMinutes(plan) };
  };
  const ordinary = total(example.ordinary);
  const express = total(example.express);
  return {
    ordinary, express,
    extraCost: express.total - ordinary.total,
    savedMinutes: ordinary.minutes - express.minutes,
  };
}

function onboardDifference(row) {
  return row.onboard - row.advance;
}

const number = value => String(value).replace(/\B(?=(\d{3})+$)/g, ',');

function formatDate(date, locale) {
  const [year, month, day] = date.split('-').map(Number);
  if (locale !== 'en') return `${year}/${month}/${day}`;
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${months[month - 1]} ${day}, ${year}`;
}

function createRenderer(locale) {
  const key = LOCALES.includes(locale) ? locale : 'zh-TW';
  const ui = UI[key];
  const e = escapeHtml;
  const t = value => e(value[key]);
  const ja = value => `<span lang="ja">${e(value)}</span>`;
  const nowrap = value => `<span class="train-fee-value">${value}</span>`;
  const yen = value => nowrap(ui.yen(number(value)));
  const minutes = value => nowrap(ui.minutes(value));
  const table = (head, rows, attributes = '') => [
    `<table${attributes}><thead><tr>`, head.map(cell => `<th scope="col">${e(cell)}</th>`).join(''), '</tr></thead><tbody>',
    rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join(''), '</tbody></table>',
  ].join('');
  const linkList = links => links.map(([label, url]) => `<a href="${e(url)}" target="_blank" rel="noopener">${ja(label)}</a>`).join(ui.sep);
  const source = item => `<p class="train-fee-source">${ui.links}${linkList(item.links || item.sources)}<br>${ui.checked}<time datetime="${item.checked}">${formatDate(item.checked, key)}</time></p>`;
  const feeLine = fee => `${t(fee.label)}${ui.colon}<strong>${yen(fee.yen)}</strong>${fee.from ? ui.from(formatDate(fee.from, key)) : ''}`;

  // 同一格的費用都在同一天生效時，生效日只寫一次
  const feeLines = fees => {
    const shared = fees.length > 1 && fees[0].from && fees.every(fee => fee.from === fees[0].from) ? fees[0].from : '';
    return [...fees.map(fee => feeLine(shared ? { ...fee, from: '' } : fee)), ...(shared ? [ui.allFrom(formatDate(shared, key))] : [])];
  };
  const serviceRow = service => [
    `<strong>${ja(service.train)}</strong><br>${t(service.car)}`,
    `<span class="train-fee-mark train-fee-mark--${service.extra}">${ui.extra[service.extra]}</span>${service.rule === 'derived' ? `<br><small>${ui.derived}</small>` : ''}`,
    [t(service.ticket), ...feeLines(service.fees), ...(service.note ? [t(service.note)] : [])].join('<br>'),
  ];
  const boardingText = company => `<strong>${ui.boarding[company.boarding.type]}</strong>${key === 'en' ? '. ' : '。'}${t(company.boarding.text)}`;

  const views = {
    index: () => table(ui.companyHead, data.COMPANIES.map(company => [
      `<a href="#${company.id}">${t(company.name)}</a>`, ui.verdict[company.verdict],
    ]), ' id="company-index"'),
    companies: () => data.COMPANIES.map(company => [
      `<section class="train-fee-company" data-verdict="${company.verdict}">`,
      `<h3 id="${company.id}">${t(company.name)}</h3>`,
      `<p id="${company.id}-answer"><strong>${t(company.answer)}</strong></p>`,
      table(ui.serviceHead, company.services.map(serviceRow)),
      `<p>${ui.noTicket}${boardingText(company)}</p>`,
      company.tip ? `<p>${t(company.tip)}</p>` : '',
      source(company),
      '</section>',
    ].join('')).join('\n'),
    boarding: () => table(ui.boardingHead, data.COMPANIES.map(company => [
      `<a href="#${company.id}">${t(company.name)}</a><br><strong>${ui.boarding[company.boarding.type]}</strong>`, t(company.boarding.text),
    ]), ' id="boarding-rules"'),
    jreast: () => table(ui.jrHead, data.JR_EAST_FARES.map(row => [
      e(ui.within(row.maxKm)), yen(row.advance),
      `${yen(row.onboard)}${ui.open}${key === 'en' ? `+${yen(onboardDifference(row))}` : `${ui.more} ${yen(onboardDifference(row))}`}${ui.close}`,
    ]), ' id="jr-east-charges"'),
    terms: () => table(ui.termHead, data.TERMS.map(([term, meaning, limit]) => [`<strong>${ja(term)}</strong>`, t(meaning), t(limit)]), ' id="sign-words"'),
    routes: () => {
      const fees = buildFeeIndex();
      return table(ui.routeHead, data.EXAMPLES.map(example => {
        const result = comparePlans(example, fees);
        return [
          `<a href="#${example.id}">${t(example.from)}${ui.arrow}${t(example.to)}</a>`, yen(result.extraCost),
          result.savedMinutes === 0 ? ui.sameTime : minutes(result.savedMinutes),
        ];
      }), ' id="route-summary"');
    },
    examples: () => {
      const fees = buildFeeIndex();
      return data.EXAMPLES.map(example => {
        const { ordinary, express } = example;
        const result = comparePlans(example, fees);
        const time = (plan, cost) => `${plan.depart}–${plan.arrive}<br><strong>${minutes(cost.minutes)}</strong>`;
        const price = cost => `<strong>${yen(cost.total)}</strong><br>${ui.baseFare} ${yen(cost.base)}${cost.extra ? `${key === 'en' ? ' + ' : '＋'}${ui.surcharge} ${yen(cost.extra)}` : ''}`;
        const rows = [
          [ui.rows[0], ja(ordinary.train), ja(express.train)],
          [ui.rows[1], price(result.ordinary), price(result.express)],
          [ui.rows[2], time(ordinary, result.ordinary), time(express, result.express)],
          [ui.rows[3], t(ordinary.transfer), t(express.transfer)],
        ].map(([head, ...cells]) => `<tr><th scope="row">${head}</th>${cells.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('');
        const saved = result.savedMinutes === 0 ? ui.sameTime : ui.save(result.savedMinutes);
        return [
          '<section class="train-fee-example">',
          `<h4 id="${example.id}">${t(example.from)}${ui.arrow}${t(example.to)}</h4>`,
          `<table><thead><tr>${ui.planHead.map(cell => `<th scope="col">${cell}</th>`).join('')}</tr></thead><tbody>${rows}`,
          `<tr class="train-fee-difference"><th scope="row">${ui.difference}</th><td colspan="2"><strong>${ui.pay} ${yen(result.extraCost)}${ui.comma}${saved}</strong></td></tr></tbody></table>`,
          example.note ? `<p>${t(example.note)}</p>` : '',
          source(example),
          '</section>',
        ].join('');
      }).join('\n');
    },
  };
  return views;
}

function renderJapanLimitedExpress(view, locale) {
  const views = createRenderer(locale);
  if (!Object.hasOwn(views, view)) throw new Error(`Unknown japan_express view: ${view}`);
  return views[view]();
}

module.exports = {
  BOARDING_TYPES, LOCALES, VERDICTS,
  buildFeeIndex, comparePlans, formatDate, onboardDifference, renderJapanLimitedExpress, travelMinutes,
};
