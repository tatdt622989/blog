'use strict';

// 日本「特急」加價查詢文章的唯一資料來源，繁中、簡中、英文三份文章都從這裡產生表格。
// 金額只在這裡改一次；改完把 CHECKED 或該公司的 checked 換成查證當天。
// 票價一律是成人、日圓。費用的 from 是官方寫明的生效日，官方沒寫就不填，不要自己推算。
// 每筆數字的官方來源網址在各公司的 links 與各實例的 sources。

const CHECKED = '2026-12-30';
const L = (tw, cn, en) => ({ 'zh-TW': tw, 'zh-CN': cn, en });
const same = value => L(value, value, value);

// JR 東日本部分特急的料金。來源：JR 東海「ひたち・ときわ等の特急料金」
// https://railway.jr-central.co.jp/ticket-rule/rule54.html（2026-12-30 查證）
const JR_EAST_FARES = [
  { maxKm: 50, advance: 760, onboard: 1020 },
  { maxKm: 100, advance: 1020, onboard: 1280 },
  { maxKm: 150, advance: 1580, onboard: 1840 },
  { maxKm: 200, advance: 2240, onboard: 2500 },
  { maxKm: 300, advance: 2550, onboard: 2810 },
  { maxKm: 400, advance: 2900, onboard: 3160 },
];

const LABEL = {
  advance: L('車站事前買', '车站提前买', 'Bought before boarding'),
  online: L('チケットレス（網路買，免紙本票）', 'チケットレス（网上买，不用纸质票）', 'チケットレス (bought online, no paper ticket)'),
  onboard: L('車內買', '车上买', 'Bought on board'),
};
const TICKET = {
  tokkyu: L('特急券', '特急券', 'Limited express ticket (特急券)'),
  seat: L('座席指定券', '座席指定券', 'Reserved-seat ticket (座席指定券)'),
  none: L('只要車票或交通 IC 卡', '只要车票或交通 IC 卡', 'Just a regular ticket or IC card'),
};
const CAR = {
  all: L('全部車廂', '全部车厢', 'Every car'),
  ordinary: L('一般車廂', '普通车厢', 'Ordinary cars'),
};

// extra：yes＝要另外買券；no＝只要基本車資；na＝這家沒有自己的特急
// rule：official＝官方明文寫不用加價；derived＝官方沒有明文，依票券只賣給特定車廂判斷
const COMPANIES = [
  {
    id: 'jr-east', jp: 'JR東日本', name: L('JR 東日本', 'JR 东日本', 'JR East'), verdict: 'paid',
    answer: L(
      'JR 東日本的特急全部要另買特急券。刷 Suica 進站只付了基本車資。',
      'JR 东日本的特急全部要另买特急券。刷 Suica（西瓜卡）进站只付了基本车费。',
      'Every JR East limited express needs a separate ticket. Tapping in with Suica only covers the base fare.',
    ),
    services: [
      {
        train: 'ひたち・ときわ・あずさ・かいじ・踊り子・湘南・あかぎ・成田エクスプレス ほか', car: CAR.all, extra: 'yes', ticket: TICKET.tokkyu,
        note: L('金額看距離，列在下面的 JR 東日本料金表。', '金额看距离，列在下面的 JR 东日本价格表。', 'The charge depends on distance. See the JR East table below.'),
        fees: [],
      },
      { train: '快速・中央特快・普通', car: L('普通車', '普通车', 'Ordinary cars'), extra: 'no', ticket: TICKET.none, fees: [], note: L('「特快」不是特急。綠色車廂（グリーン車）要另買綠券。', '“特快”不是特急。绿色车厢（グリーン車）要另买绿券。', '特快 is not a 特急. The Green Car needs its own ticket.') },
    ],
    boarding: { type: 'onboard', text: L('適用下表的列車，車內買每段都比事前多 260 日圓。', '适用下表的列车，车上买每一档都比提前买贵 260 日元。', 'On the trains in the table below, buying on board costs ¥260 more at every distance.') },
    tip: L('沒選座位時買「座席未指定券」，價錢一樣，可以坐空位。持有該座位指定券的人來了就要讓位。', '没选座位时买“座席未指定券”，价钱一样，可以坐空位。持有该座位指定券的人来了就要让座。', 'If you have no seat assignment, the 座席未指定券 costs the same and lets you use an empty seat until its ticket holder shows up.'),
    links: [
      ['特急券（JR東日本）', 'https://www.jreast.co.jp/en/kippu/1206.html'],
      ['ひたち・ときわ等の特急料金（JR東海）', 'https://railway.jr-central.co.jp/ticket-rule/rule54.html'],
    ],
  },
  {
    id: 'jr-west', jp: 'JR西日本', name: L('JR 西日本', 'JR 西日本', 'JR West'), verdict: 'paid',
    answer: L(
      'JR 西日本的在來線特急都要特急券，坐自由席也要。新快速、関空快速這類快速車的一般座位不用，但部分班次有要加錢的うれしート或 Aシート。',
      'JR 西日本的在来线特急都要特急券，坐自由席也要。新快速、関空快速这类快速车的普通座位不用，但部分班次有要加钱的うれしート或 Aシート。',
      'Every JR West limited express on conventional lines needs a limited express ticket, even in a non-reserved seat. Ordinary seats on rapid trains such as the 新快速 and 関空快速 do not, but some of these trains have paid seats called うれしート or Aシート.',
    ),
    services: [
      {
        train: 'はるか', car: L('指定席', '指定席', 'Reserved seats'), extra: 'yes', ticket: L('指定席特急券', '指定席特急券', 'Reserved limited express ticket'),
        fees: [
          { key: 'haruka-tennoji', label: L('關西機場－天王寺，通常期', '关西机场－天王寺，平常日', 'Kansai Airport–Tennoji, regular season'), yen: 1290 },
          { key: 'haruka-tennoji-off', label: L('同區間，閑散期', '同区间，淡季（閑散期）', 'Same section, off-peak season (閑散期)'), yen: 1090 },
          { key: 'haruka-kyoto', label: L('關西機場－京都，通常期', '关西机场－京都，平常日', 'Kansai Airport–Kyoto, regular season'), yen: 1730 },
          { key: 'haruka-kyoto-online', kind: 'discount', label: L('關西機場－京都，J-WEST チケットレス', '关西机场－京都，J-WEST チケットレス', 'Kansai Airport–Kyoto, J-WEST チケットレス fare'), yen: 850 },
        ],
      },
      {
        train: 'はるか', car: L('自由席', '自由席', 'Non-reserved seats'), extra: 'yes', ticket: L('自由席特急券', '自由席特急券', 'Non-reserved limited express ticket'),
        fees: [
          { key: 'haruka-tennoji-free', label: L('關西機場－天王寺', '关西机场－天王寺', 'Kansai Airport–Tennoji'), yen: 760 },
          { key: 'haruka-kyoto-free', label: L('關西機場－京都', '关西机场－京都', 'Kansai Airport–Kyoto'), yen: 1200 },
        ],
        note: L(
          '官方兩頁不一致：時刻查詢列出 2027/1/13 的はるか有自由席，車輛頁的座位圖把 2 到 9 號車都標成指定席，並註明部分列車不同。上車前看月台標示。',
          '官方两页不一致：时刻查询列出 2027/1/13 的はるか有自由席，车辆页的座位图把 2 到 9 号车都标成指定席，并注明部分列车不同。上车前看站台标示。',
          'Two official pages disagree. The timetable search lists non-reserved seats on the はるか for January 13, 2027, while the seat map marks cars 2–9 as reserved and says some trains differ. Check the platform signs before you board.',
        ),
      },
      { train: 'くろしお', car: L('全車指定席', '全车指定席', 'All seats reserved'), extra: 'yes', ticket: L('指定席特急券', '指定席特急券', 'Reserved limited express ticket'), fees: [] },
      { train: 'サンダーバード・スーパーはくと・やくも・こうのとり ほか', car: CAR.all, extra: 'yes', ticket: TICKET.tokkyu, fees: [] },
      { train: '新快速・関空快速・快速・普通', car: L('うれしート、Aシート以外的座位', 'うれしート、Aシート以外的座位', 'All seats except うれしート and Aシート'), extra: 'no', ticket: TICKET.none, fees: [] },
      // 料金、位置與「車内では発売しておりません」見 links 的 SUWALOCA 頁；班次增加見兩份 PDF。
      {
        train: 'うれしート（快速・新快速の一部）', car: L('掛著布簾（のれん）的那一區，多半在最後一節車廂的後段', '挂着布帘（のれん）的那一区，多半在最后一节车厢的后段', 'The section marked with a fabric curtain (のれん), usually at the rear of the last car'), extra: 'yes', ticket: L('指定席券', '指定席券', 'Reserved-seat ticket (指定席券)'),
        fees: [
          { key: 'ureseat-online', kind: 'discount', label: LABEL.online, yen: 300 },
          { key: 'ureseat-machine', label: L('車站售票機，通常期', '车站售票机，平常日', 'Station machine, regular season'), yen: 530 },
        ],
        note: L(
          '2026/10/3 起，JR 京都線、JR 神戶線、大和路線的快速全天都有設。不想加錢，就坐布簾以外的座位。',
          '2026/10/3 起，JR 京都线、JR 神户线、大和路线的快速全天都有设。不想加钱，就坐布帘以外的座位。',
          'Since October 3, 2026, rapid trains on the JR Kyoto, JR Kobe and Yamatoji lines have offered these seats throughout the day. To avoid the charge, sit outside the curtained section.',
        ),
      },
      {
        train: 'Aシート（新快速の一部）', car: L('12 節編成的 9 號車，車身有藍線', '12 节编组的 9 号车，车身有蓝线', 'Car 9 of 12-car trains, marked with a blue stripe'), extra: 'yes', ticket: L('指定席券', '指定席券', 'Reserved-seat ticket (指定席券)'),
        fees: [
          { key: 'aseat-online', kind: 'discount', label: LABEL.online, yen: 600 },
          { key: 'aseat-machine', label: L('車站售票機', '车站售票机', 'Station machine'), yen: 840 },
        ],
        note: L(
          '沒有券也不能站在這節的車門旁。2027/3/13 起，新快速的 Aシート和うれしート班次都會增加。',
          '没有券也不能站在这节的车门旁。2027/3/13 起，新快速的 Aシート和うれしート班次都会增加。',
          'Without a ticket you cannot stand by the doors of this car either. From March 13, 2027, more 新快速 trains will have Aシート and うれしート.',
        ),
      },
    ],
    boarding: { type: 'unknown', text: L('特急能不能在車內買、會不會加價，官方頁沒查到，先在車站或網路買好。うれしート和 Aシート車內不賣，一定要上車前買。', '特急能不能在车上买、会不会加价，官方页没查到，先在车站或网上买好。うれしート和 Aシート车上不卖，一定要上车前买。', 'For limited expresses, we found no official page saying whether you can buy on board or what it costs, so buy at the station or online first. うれしート and Aシート tickets are not sold on board. Buy them before you get on.') },
    tip: L('指定席價錢會跟著日期變：最繁忙期比通常期多 400 日圓，繁忙期多 200 日圓，閑散期少 200 日圓。自由席全年同價。', '指定席价钱会跟着日期变：最繁忙期比平常日贵 400 日元，繁忙期贵 200 日元，淡季便宜 200 日元。自由席全年同价。', 'Reserved seats change with the calendar: ¥400 more in the busiest season, ¥200 more in busy season and ¥200 less off-peak. Non-reserved prices stay the same all year.'),
    links: [
      ['特急列車一覧', 'https://www.jr-odekake.net/railroad/express-train/'],
      ['はるか', 'https://www.jr-odekake.net/railroad/train/haruka/'],
      ['きっぷのルール', 'https://www.jr-odekake.net/ticket/guide/ebook/pages/pageindices/index54.html'],
      ['J-WEST チケットレス', 'https://tickets.jr-odekake.net/shohindb/view/consumer/tokutoku/detail.html?staticShnId=100012101'],
      ['うれしート・Aシート（SUWALOCA）', 'https://www.jr-odekake.net/railroad/service/suwaloca/'],
      ['2026/10/3 うれしート拡大（PDF）', 'https://www.westjr.co.jp/press/article/2026/08/21/items/260821_00_press_ureseat.pdf'],
      ['2027/3/13 Aシート・うれしート増（PDF）', 'https://www.westjr.co.jp/press/article/2026/12/11/items/261211_00_press_kinkiarea.pdf'],
    ],
  },
  {
    id: 'keisei', jp: '京成電鉄', name: L('京成電鐵', '京成电铁', 'Keisei'), verdict: 'mixed',
    answer: L(
      'アクセス特急、快速特急、特急刷卡就能搭。名字裡有「ライナー」的要另外買券。',
      'アクセス特急、快速特急、特急刷卡就能坐。名字里有“ライナー”的要另外买券。',
      'The アクセス特急, 快速特急 and 特急 cost only the base fare. Anything with ライナー (Liner) in its name needs a second ticket.',
    ),
    services: [
      { train: 'アクセス特急・快速特急・特急', car: CAR.all, extra: 'no', rule: 'official', ticket: TICKET.none, fees: [] },
      {
        train: 'スカイライナー', car: L('全車指定席', '全车指定席', 'All seats reserved'), extra: 'yes', ticket: L('ライナー券（特急券）', 'ライナー券（特急券）', 'Liner ticket (ライナー券)'),
        fees: [
          { key: 'skyliner-airport', label: L('上野、日暮里－成田機場', '上野、日暮里－成田机场', 'Ueno or Nippori–Narita Airport'), yen: 1300 },
          { key: 'skyliner-airport-2027', kind: 'future', label: L('同區間新價', '同区间新价', 'Same section, new price'), yen: 1500, from: '2027-03-13' },
          { key: 'skyliner-aoto', label: L('青砥－成田機場', '青砥－成田机场', 'Aoto–Narita Airport'), yen: 1050 },
          { key: 'skyliner-aoto-2027', kind: 'future', label: L('同區間新價', '同区间新价', 'Same section, new price'), yen: 1250, from: '2027-03-13' },
          { key: 'skyliner-shinkamagaya', label: L('新鎌ヶ谷－成田機場', '新鎌ヶ谷－成田机场', 'Shin-Kamagaya–Narita Airport'), yen: 800 },
          { key: 'skyliner-shinkamagaya-2027', kind: 'future', label: L('同區間新價', '同区间新价', 'Same section, new price'), yen: 1000, from: '2027-03-13' },
        ],
        // 公告寫「一律大人200円、小児100円を引き上げ」，並寫明イブニング・モーニングライナー不變。見 links 的改定 PDF。
        note: L('2027/3/13 起，スカイライナー每個區間的大人票都漲 200 日圓。', '2027/3/13 起，スカイライナー每个区间的成人票都涨 200 日元。', 'From March 13, 2027, the adult Skyliner charge goes up by ¥200 on every section.'),
      },
      { train: 'モーニングライナー・イブニングライナー', car: L('全車指定席', '全车指定席', 'All seats reserved'), extra: 'yes', ticket: L('ライナー券', 'ライナー券', 'Liner ticket (ライナー券)'), fees: [], note: L('2027/3/13 不漲價。', '2027/3/13 不涨价。', 'No price change on March 13, 2027.') },
    ],
    boarding: { type: 'onboard', text: L('沒買券就上スカイライナー，大人要在ライナー料金之外多付 300 日圓。', '没买券就上スカイライナー，大人要在ライナー料金之外多付 300 日元。', 'Board the Skyliner without a Liner ticket and an adult pays ¥300 on top of the normal Liner charge.') },
    tip: L('發車前可以退，手續費 100 日圓。還有空位時可以改一次。', '发车前可以退，手续费 100 日元。还有空位时可以改签一次。', 'Refunds are available before departure for a ¥100 fee. You can change trains once if seats are left.'),
    links: [
      ['スカイライナー きっぷ・料金', 'https://www.keisei.co.jp/keisei/tetudou/skyliner/jp/skyliner/ticket.php'],
      ['よくあるご質問', 'https://www.keisei.co.jp/keisei/faq/faq_list_top.htm'],
      ['2027/3/13 改定（PDF）', 'https://www.keisei.co.jp/cms/files/keisei/MASTER/0110/Npoajb6M.pdf'],
    ],
  },
  {
    id: 'tobu', jp: '東武鉄道', name: L('東武鐵道', '东武铁道', 'Tobu'), verdict: 'paid',
    answer: L(
      '東武的特急全車指定席，都要車票加特急券。',
      '东武的特急全车指定席，都要车票加特急券。',
      'Every Tobu limited express is fully reserved. You need the base fare plus a limited express ticket.',
    ),
    services: [
      {
        train: 'けごん・リバティ', car: L('全車指定席', '全车指定席', 'All seats reserved'), extra: 'yes', ticket: TICKET.tokkyu,
        fees: [{ key: 'tobu-nikko', label: L('淺草－東武日光，通常期', '浅草－东武日光，平常日', 'Asakusa–Tobu-Nikko, regular season'), yen: 1650 }],
      },
      { train: 'スペーシア X', car: L('全車指定席', '全车指定席', 'All seats reserved'), extra: 'yes', ticket: L('特急券（金額另成一表，看座位種類）', '特急券（价格另成一表，看座位种类）', 'Limited express ticket (separate price list by seat type)'), fees: [] },
      { train: 'TJライナー・THライナー', car: L('全車指定席', '全车指定席', 'All seats reserved'), extra: 'yes', ticket: TICKET.seat, fees: [], note: L('不叫特急，也要加價。離開池袋的 TJライナー，從ふじみ野以後上車就不用券。', '不叫特急，也要加价。离开池袋的 TJライナー，从ふじみ野以后上车就不用券。', 'Not called 特急, but still extra. On TJライナー trains leaving Ikebukuro, no seat ticket is needed if you board at Fujimino or later.') },
    ],
    boarding: { type: 'onboard', text: L('在車內或向月台站務員買特急券，要多付 200 日圓。與 JR 直通的特急不適用。', '在车上或向站台工作人员买特急券，要多付 200 日元。与 JR 直通的特急不适用。', 'Buying from staff on the train or platform adds ¥200. This does not apply to trains that run through to JR lines.') },
    tip: L('與 JR 直通的スペーシア日光、きぬがわ等列車，不能拿交通 IC 卡當車票。', '与 JR 直通的スペーシア日光、きぬがわ等列车，不能拿交通 IC 卡当车票。', 'IC cards do not work as the base ticket on JR through trains such as the スペーシア日光 and きぬがわ.'),
    links: [
      ['特急券の購入方法', 'https://www.tobu.co.jp/railway/special_express/purchase/'],
      ['日光・鬼怒川方面 特急料金（PDF）', 'https://www.tobu.co.jp/pdf/transit_fare/spacia_nikko.pdf?20260326'],
      ['車内購入の加算（2026年12月のお知らせ、PDF）', 'https://www.tobu.co.jp/file.jsp?id=128550'],
      ['TJライナー', 'https://www.tobu.co.jp/railway/tj/transit_fare/'],
    ],
  },
  {
    id: 'seibu', jp: '西武鉄道', name: L('西武鐵道', '西武铁道', 'Seibu'), verdict: 'paid',
    answer: L(
      '西武的特急ちちぶ、むさし、小江戸都要特急券。快速急行、急行不用。',
      '西武的特急ちちぶ、むさし、小江戸都要特急券。快速急行、急行不用。',
      'Seibu’s ちちぶ, むさし and 小江戸 all need a limited express ticket. The 快速急行 and 急行 do not.',
    ),
    services: [
      {
        train: 'ちちぶ・むさし（ラビュー）', car: L('全車指定席', '全车指定席', 'All seats reserved'), extra: 'yes', ticket: TICKET.tokkyu,
        fees: [
          { key: 'seibu-chichibu', label: L('池袋－西武秩父', '池袋－西武秩父', 'Ikebukuro–Seibu-Chichibu'), yen: 900 },
          { key: 'seibu-hanno', label: L('池袋－飯能', '池袋－饭能', 'Ikebukuro–Hanno'), yen: 600 },
          { key: 'seibu-tokorozawa', label: L('池袋－所澤', '池袋－所泽', 'Ikebukuro–Tokorozawa'), yen: 500 },
        ],
      },
      { train: '小江戸（レッドアロー）', car: L('全車指定席', '全车指定席', 'All seats reserved'), extra: 'yes', ticket: TICKET.tokkyu, fees: [] },
      { train: 'S-TRAIN・拝島ライナー', car: L('全車指定席', '全车指定席', 'All seats reserved'), extra: 'yes', ticket: L('指定券', '指定券', 'Reserved-seat ticket (指定券)'), fees: [] },
      { train: '快速急行・急行・準急・各停', car: CAR.all, extra: 'no', rule: 'derived', ticket: TICKET.none, fees: [] },
    ],
    boarding: { type: 'onboard', text: L('沒買券就上特急，要在特急料金之外多付 200 日圓。', '没买券就上特急，要在特急料金之外多付 200 日元。', 'Boarding a limited express without a ticket adds ¥200 to the normal charge.') },
    tip: L('發車前有空位可以改一次，不收手續費。特急晚到 60 分鐘以上會退特急券的錢。', '发车前有空位可以改签一次，不收手续费。特急晚到 60 分钟以上会退特急券的钱。', 'You can change once for free before departure if seats are left. The charge is refunded if the train arrives 60 minutes late or more.'),
    links: [
      ['ラビュー 特急料金', 'https://www.seiburailway.jp/railway/reservedtrain/laview/'],
      ['有料列車のよくあるご質問', 'https://www.seiburailway.jp/cs/faq/reservedtrain/'],
    ],
  },
  {
    id: 'keio', jp: '京王電鉄', name: L('京王電鐵', '京王电铁', 'Keio'), verdict: 'mixed',
    answer: L(
      '京王的特急不用加錢，去高尾山刷卡就好。京王ライナー和 Mt.TAKAO 號才要座席指定券。',
      '京王的特急不用加钱，去高尾山刷卡就好。京王ライナー和 Mt.TAKAO 号才要座席指定券。',
      'Keio’s 特急 has no extra charge, so you can tap in and ride to Mt. Takao. Only the 京王ライナー and Mt.TAKAO trains need a seat ticket.',
    ),
    services: [
      { train: '特急・急行・区間急行 ほか', car: CAR.ordinary, extra: 'no', rule: 'official', ticket: TICKET.none, fees: [] },
      {
        train: '京王ライナー・Mt.TAKAO号', car: L('全車指定席', '全车指定席', 'All seats reserved'), extra: 'yes', ticket: TICKET.seat,
        fees: [
          { key: 'keio-weekday-online', kind: 'discount', label: L('平日チケットレス', '平日チケットレス', 'Weekdays, チケットレス'), yen: 500, from: '2026-10-01' },
          { key: 'keio-weekday-machine', label: L('平日售票機', '平日售票机', 'Weekdays, ticket machine'), yen: 600, from: '2026-10-01' },
          { key: 'keio-weekend-online', kind: 'discount', label: L('週末假日チケットレス', '周末节假日チケットレス', 'Weekends and holidays, チケットレス'), yen: 400, from: '2026-10-01' },
          { key: 'keio-weekend-machine', label: L('週末假日售票機', '周末节假日售票机', 'Weekends and holidays, ticket machine'), yen: 500, from: '2026-10-01' },
          { key: 'keio-standing', label: L('京王ライナー平日部分班次的站位（立席），只在網路賣', '京王ライナー平日部分班次的站位（立席），只在网上卖', 'Standing spot (立席) on some weekday 京王ライナー trains, online only'), yen: 400, from: '2026-10-01' },
        ],
        // 立席的規則：https://www.keio.co.jp/zasekishitei/standing/index.html（2026-12-30 查證）
        note: L(
          '買立席要站在指定的位置，車上有空位也不能坐。京王ライナー下行車到府中、京王永山以後，不用券也能搭；Mt.TAKAO 號全程都要券。',
          '买立席要站在指定的位置，车上有空位也不能坐。京王ライナー下行车到府中、京王永山以后，不用券也能坐；Mt.TAKAO 号全程都要券。',
          'With a 立席 ticket you must stand in your assigned spot, even if there are empty seats. On 京王ライナー trains leaving Shinjuku, no seat ticket is needed from Fuchu or Keio-Nagayama onward. The Mt.TAKAO needs one for the whole trip.',
        ),
      },
    ],
    boarding: { type: 'onboard', text: L('沒買券就上京王ライナー，車內收 1,000 日圓（2026/10/1 起）。', '没买券就上京王ライナー，车上收 1,000 日元（2026/10/1 起）。', 'The onboard price for riding a 京王ライナー without a ticket is ¥1,000, in effect since October 1, 2026.') },
    links: [
      ['特急は追加料金不要（よくあるご質問）', 'https://www.keio.co.jp/contact/con04.html'],
      ['座席指定列車', 'https://www.keio.co.jp/zasekishitei/'],
      ['立席利用のご案内', 'https://www.keio.co.jp/zasekishitei/standing/index.html'],
      ['2026/10/1 料金改定（PDF）', 'https://www.keio.co.jp/news/update/news_release/news_release2026/pdf/nr20260820_keioliner.pdf'],
    ],
  },
  {
    id: 'odakyu', jp: '小田急電鉄', name: L('小田急電鐵', '小田急电铁', 'Odakyu'), verdict: 'paid',
    answer: L(
      '小田急的特急就是ロマンスカー，全車都要特急券。快速急行、急行只要基本車資。',
      '小田急的特急就是ロマンスカー（浪漫特快），全车都要特急券。快速急行、急行只要基本车费。',
      'On Odakyu, 特急 means the Romancecar (ロマンスカー), and every seat needs a limited express ticket. The 快速急行 and 急行 cost only the base fare.',
    ),
    services: [
      {
        train: 'ロマンスカー（はこね・さがみ・えのしま ほか）', car: L('全車指定席', '全车指定席', 'All seats reserved'), extra: 'yes', ticket: TICKET.tokkyu,
        fees: [
          { key: 'romancecar-hakone', label: L('新宿－箱根湯本，車站買', '新宿－箱根汤本，车站买', 'Shinjuku–Hakone-Yumoto, at the station'), yen: 1200 },
          { key: 'romancecar-hakone-online', kind: 'discount', label: L('同區間，チケットレス', '同区间，チケットレス', 'Same section, チケットレス'), yen: 1150 },
          { key: 'romancecar-odawara', label: L('新宿－小田原，車站買', '新宿－小田原，车站买', 'Shinjuku–Odawara, at the station'), yen: 1000 },
          { key: 'romancecar-odawara-online', kind: 'discount', label: L('同區間，チケットレス', '同区间，チケットレス', 'Same section, チケットレス'), yen: 950 },
        ],
      },
      { train: '快速急行・急行・各駅停車', car: CAR.all, extra: 'no', rule: 'derived', ticket: TICKET.none, fees: [] },
    ],
    boarding: { type: 'restricted', text: L('規定上車前要買好。沒券就上車，要在特急料金之外多付 350 日圓，也不會安排座位。跨到東京地鐵的班次再多 100 日圓。ふじさん号除外。', '规定上车前要买好。没券就上车，要在特急料金之外多付 350 日元，也不会安排座位。跨到东京地铁的班次再多 100 日元。ふじさん号除外。', 'You must buy before boarding. Without a ticket you pay ¥350 on top of the normal charge and get no seat assignment. Trains onto Tokyo Metro add another ¥100. The ふじさん is excluded from this rule.') },
    links: [['ロマンスカー 特急料金', 'https://www.odakyu.jp/romancecar/charges/']],
  },
  {
    id: 'tokyu', jp: '東急電鉄', name: L('東急電鐵', '东急电铁', 'Tokyu'), verdict: 'mixed',
    answer: L(
      '東橫線的特急刷卡就能搭。要加錢的有兩種：急行上寫著 Q SEAT 的那一節，還有週末假日的 S-TRAIN，整列車都要指定券。',
      '东横线的特急刷卡就能坐。要加钱的有两种：急行上写着 Q SEAT 的那一节，还有周末节假日的 S-TRAIN，整列车都要指定券。',
      'The 特急 on the Toyoko Line needs only the base fare. Two things cost extra: the one car marked Q SEAT on express (急行) trains, and the S-TRAIN, a weekend and holiday train where every seat needs a ticket.',
    ),
    services: [
      { train: '東横線の特急・通勤特急', car: CAR.all, extra: 'no', rule: 'derived', ticket: TICKET.none, fees: [] },
      {
        train: 'Q SEAT（急行）', car: L('東橫線 5 號車、大井町線 3 號車', '东横线 5 号车、大井町线 3 号车', 'Car 5 on the Toyoko Line, car 3 on the Oimachi Line'), extra: 'yes', ticket: L('列車指定券', '列车指定券', 'Train-specific seat ticket (列車指定券)'),
        fees: [{ key: 'qseat', label: L('每次', '每次', 'Per ride'), yen: 500 }],
      },
      {
        train: 'S-TRAIN（東横線は土休日のみ）', car: L('全車指定席', '全车指定席', 'All seats reserved'), extra: 'yes', ticket: L('列車指定券', '列车指定券', 'Train-specific seat ticket (列車指定券)'),
        fees: [{ key: 'tokyu-strain', label: L('澀谷、自由が丘、橫濱之間', '涩谷、自由が丘、横滨之间', 'Between Shibuya, Jiyugaoka and Yokohama'), yen: 350 }],
        note: L('週末假日從澀谷去橫濱，看到 S-TRAIN 又不想加錢，就等下一班特急或急行。', '周末节假日从涩谷去横滨，看到 S-TRAIN 又不想加钱，就等下一班特急或急行。', 'Going from Shibuya to Yokohama on a weekend? To avoid the charge, let the S-TRAIN go and take the next 特急 or 急行.'),
      },
    ],
    boarding: { type: 'restricted', text: L('Q SEAT 還有空位才能在車內買，只收交通 IC 卡或感應式信用卡，不收現金（2024/12/17 起）。S-TRAIN 要在上車前買好，沒券就上車，要在指定料金之外多付 200 日圓。', 'Q SEAT 还有空位才能在车上买，只收交通 IC 卡或感应式信用卡，不收现金（2024/12/17 起）。S-TRAIN 要在上车前买好，没券就上车，要在指定料金之外多付 200 日元。', 'Q SEAT tickets are sold on board only if seats are left, and you pay by IC card or contactless credit card, not cash. This began on December 17, 2024. Buy S-TRAIN tickets before boarding. Without one you pay ¥200 on top of the normal seat charge.') },
    links: [
      ['Q SEAT 車内販売（PDF）', 'https://www.tokyu.co.jp/company/information/pdf/241210_qseat_syanaihanbai_d.pdf'],
      ['S-TRAIN 指定券', 'https://www.tokyu.co.jp/railway/ticket/s-train/'],
    ],
  },
  {
    id: 'keikyu', jp: '京急電鉄', name: L('京急電鐵', '京急电铁', 'Keikyu'), verdict: 'mixed',
    answer: L(
      '去羽田機場的快特、急行，還有特急，刷卡就能搭。部分快特的 2 號車是對號座，要另外買券。',
      '去羽田机场的快特、急行，还有特急，刷卡就能坐。部分快特的 2 号车是对号座，要另外买券。',
      'The 快特, 急行 and 特急 need only the base fare, including trains to Haneda. Car 2 on some 快特 trains is reserved and costs extra.',
    ),
    services: [
      { train: '快特・特急・急行', car: L('2 號車以外的車廂', '2 号车以外的车厢', 'All cars except car 2'), extra: 'no', rule: 'derived', ticket: TICKET.none, fees: [] },
      {
        train: 'ウィング・シート（部分快特）', car: L('2 號車', '2 号车', 'Car 2'), extra: 'yes', ticket: TICKET.seat,
        fees: [
          { key: 'keikyu-wing', kind: 'discount', label: L('KQuick 網路買', 'KQuick 网上买', 'Online through KQuick'), yen: 300 },
          { key: 'keikyu-wing-onboard', label: LABEL.onboard, yen: 500 },
        ],
      },
      { train: 'モーニング・ウィング号・イブニング・ウィング号', car: L('全車指定席', '全车指定席', 'All seats reserved'), extra: 'yes', ticket: L('ウィング券（座席指定券）', 'ウィング券（座席指定券）', 'Wing ticket (座席指定券)'), fees: [{ key: 'keikyu-liner', label: L('每次', '每次', 'Per ride'), yen: 300 }] },
    ],
    boarding: { type: 'restricted', text: L('ウィング・シート只在指定車站上車、而且有空位時，才能在車內買。モーニング與イブニング・ウィング能不能車內買：未知。', 'ウィング・シート只在指定车站上车、而且有空位时，才能在车上买。モーニング与イブニング・ウィング能不能车上买：未知。', 'For the ウィング・シート, onboard sales are limited to certain boarding stations and to trains with empty seats. For the Morning and Evening Wing, unknown.') },
    links: [['鉄道営業規則（PDF）', 'https://www.keikyu.co.jp/ride/ticket/pdf/tetsudoueigyou.pdf']],
  },
  {
    id: 'tokyo-metro', jp: '東京メトロ', name: L('東京地鐵（東京 Metro）', '东京地铁（东京 Metro）', 'Tokyo Metro'), verdict: 'none',
    answer: L(
      '東京地鐵沒有自己的特急。開進來的小田急ロマンスカー、S-TRAIN、THライナー要另外買券。',
      '东京地铁没有自己的特急。开进来的小田急ロマンスカー、S-TRAIN、THライナー要另外买券。',
      'Tokyo Metro has no limited express of its own. The Odakyu Romancecar, S-TRAIN and THライナー that run onto its lines do need a second ticket.',
    ),
    services: [
      { train: '東京メトロの各駅停車・急行・通勤急行', car: CAR.all, extra: 'na', ticket: TICKET.none, fees: [] },
      { train: 'ロマンスカー・S-TRAIN・THライナー', car: L('全車指定席', '全车指定席', 'All seats reserved'), extra: 'yes', ticket: L('特急券或座席指定券', '特急券或座席指定券', 'Limited express or reserved-seat ticket'), fees: [], note: L('THライナー在霞ケ関到恵比寿之間，只要車票就能搭。', 'THライナー在霞ケ関到恵比寿之间，只要车票就能坐。', 'Between Kasumigaseki and Ebisu, the THライナー needs only a regular ticket.') },
    ],
    boarding: { type: 'restricted', text: L('沒券上ロマンスカー，兩份官方文件寫的加收金額不同：2026/1/19 的旅客營業規程寫 400 日圓，2026/3/14 的營業案內寫 450 日圓，小田急的現行說明加起來也是 450 日圓。S-TRAIN 與 THライナー多付 200 日圓。', '没券上ロマンスカー，两份官方文件写的加收金额不同：2026/1/19 的旅客营业规程写 400 日元，2026/3/14 的营业案内写 450 日元，小田急的现行说明加起来也是 450 日元。S-TRAIN 与 THライナー多付 200 日元。', 'Two official documents give different penalties for boarding a Romancecar without a ticket: ¥400 in the rules dated January 19, 2026 and ¥450 in the guide dated March 14, 2026. Odakyu’s current page also adds up to ¥450. The S-TRAIN and THライナー add ¥200.') },
    links: [
      ['ロマンスカー 特急料金（小田急）', 'https://www.odakyu.jp/romancecar/charges/'],
      ['THライナー（東武）', 'https://www.tobu.co.jp/railway/th/transit_fare/'],
    ],
  },
  {
    id: 'sotetsu', jp: '相模鉄道', name: L('相模鐵道（相鐵）', '相模铁道（相铁）', 'Sotetsu'), verdict: 'free',
    answer: L(
      '相鐵的特急、通勤特急刷卡就能搭。旅客營業規則裡沒有特急券這種票。',
      '相铁的特急、通勤特急刷卡就能坐。旅客营业规则里没有特急券这种票。',
      'Sotetsu’s 特急 and 通勤特急 need only the base fare. The company’s fare rules contain no limited express ticket at all.',
    ),
    services: [{ train: '特急・通勤特急・快速・各停', car: CAR.all, extra: 'no', rule: 'derived', ticket: TICKET.none, fees: [] }],
    boarding: { type: 'na', text: L('沒有要補的特急券。', '没有要补的特急券。', 'There is no limited express ticket to buy.') },
    links: [
      ['旅客営業規則（2026/3/14、PDF）', 'https://cdn.sotetsu.co.jp/media/2026/train/01ryokyaku-20260314.pdf'],
      ['乗車券のご案内', 'https://www.sotetsu.co.jp/train/tickets/'],
    ],
  },
  {
    id: 'meitetsu', jp: '名古屋鉄道', name: L('名古屋鐵道（名鐵）', '名古屋铁道（名铁）', 'Meitetsu'), verdict: 'mixed',
    answer: L(
      '看車廂。一般車刷卡就能坐，特別車要加買ミューチケット。ミュースカイ全車都是特別車。',
      '看车厢。一般车刷卡就能坐，特别车要加买ミューチケット。ミュースカイ全车都是特别车。',
      'It depends on the car. The 一般車 cars need only the base fare, and the 特別車 cars need a μ-ticket (ミューチケット). The ミュースカイ is made up entirely of 特別車.',
    ),
    services: [
      {
        train: 'ミュースカイ', car: L('全車特別車', '全车特别车', 'All cars are 特別車'), extra: 'yes', ticket: L('ミューチケット（特別車兩券）', 'ミューチケット（特别车两券）', 'μ-ticket (ミューチケット)'),
        fees: [
          { key: 'meitetsu-mu', label: L('車站買', '车站买', 'At the station'), yen: 450 },
          { key: 'meitetsu-mu-off', kind: 'discount', label: L('離峰チケットレス', '非高峰チケットレス', 'Off-peak チケットレス'), yen: 300 },
        ],
        note: L('300 日圓適用週末假日全天與平日 9:00 到 16:59，在機場站上下車的不適用。', '300 日元适用周末节假日全天与平日 9:00 到 16:59，在机场站上下车的不适用。', 'The ¥300 price covers weekends, holidays and weekdays from 9:00 to 16:59, but not trips to or from the airport station.'),
      },
      { train: '快速特急・特急（一部特別車）', car: L('1、2 號車（特別車）', '1、2 号车（特别车）', 'Cars 1 and 2 (特別車)'), extra: 'yes', ticket: L('ミューチケット，同上', 'ミューチケット，同上', 'μ-ticket, same prices as above'), fees: [] },
      { train: '快速特急・特急（一部特別車）', car: L('3 號車以後（一般車）', '3 号车以后（一般车）', 'Car 3 and up (一般車)'), extra: 'no', rule: 'official', ticket: TICKET.none, fees: [] },
      { train: '特急（全車一般車）・快速急行・急行・準急・普通', car: L('全部一般車', '全部一般车', 'All cars are 一般車'), extra: 'no', rule: 'official', ticket: TICKET.none, fees: [] },
    ],
    boarding: { type: 'onboard', text: L('在特別車上補是 500 日圓。站在特別車的車門旁也要付。', '在特别车上补票是 500 日元。站在特别车的车门旁也要付。', 'The price on board is ¥500. You pay even if you only stand by the door of a 特別車.') },
    tip: L('發車前可以退，手續費 220 日圓。錯過那班車，ミューチケット就作廢。', '发车前可以退，手续费 220 日元。错过那班车，ミューチケット就作废。', 'Refunds are available before departure for a ¥220 fee. Miss the train and the μ-ticket is void.'),
    links: [
      ['ミューチケット', 'https://www.meitetsu.co.jp/train/ticket_fare/mu/mu_ticket/'],
      ['列車種別と特別車（中部國際空港）', 'https://www.meitetsu.co.jp/train/centrair/guidance/index.html'],
    ],
  },
  {
    id: 'kintetsu', jp: '近畿日本鉄道', name: L('近畿日本鐵道（近鐵）', '近畿日本铁道（近铁）', 'Kintetsu'), verdict: 'paid',
    answer: L(
      '近鐵的特急全席指定，一定要先買特急券。急行、快速急行只要基本車資。',
      '近铁的特急全席指定，一定要先买特急券。急行、快速急行只要基本车费。',
      'All Kintetsu limited express seats are reserved, and you must buy the ticket before boarding. The 急行 and 快速急行 cost only the base fare.',
    ),
    services: [
      {
        train: '特急（普通の座席）', car: CAR.all, extra: 'yes', ticket: TICKET.tokkyu,
        fees: [{ key: 'kintetsu-kyoto-nara', label: L('京都－近鐵奈良', '京都－近铁奈良', 'Kyoto–Kintetsu-Nara'), yen: 520 }],
      },
      {
        train: 'ひのとり・青の交響曲・あをによし・デラックスシート', car: L('全部或指定車廂', '全部或指定车厢', 'All or designated cars'), extra: 'yes', ticket: L('特急券＋特別車兩券，共三種費用', '特急券＋特别车两券，共三种费用', 'Limited express ticket + special car ticket (特別車両券), so three charges in total'),
        // 特別車兩與包廂的現價、新價：近鐵 2026/11/16 公告（links 的 PDF，2026-12-30 查證），新價從 2027/3/13 購買的票開始算
        fees: [
          { key: 'hinotori-premium', label: L('ひのとりプレミアム席的特別車兩券，大阪難波－近鐵名古屋', 'ひのとりプレミアム席的特别车两券，大阪难波－近铁名古屋', 'ひのとり Premium special car ticket, Osaka-Namba–Kintetsu-Nagoya'), yen: 900 },
          { key: 'hinotori-premium-2027', kind: 'future', label: L('同區間新價', '同区间新价', 'Same section, new price'), yen: 1500, from: '2027-03-13' },
          { key: 'kintetsu-deluxe-nara', label: L('あをによし的特別車兩券，京都－近鐵奈良', 'あをによし的特别车两券，京都－近铁奈良', 'あをによし special car ticket, Kyoto–Kintetsu-Nara'), yen: 210 },
          { key: 'kintetsu-deluxe-nara-2027', kind: 'future', label: L('同區間新價', '同区间新价', 'Same section, new price'), yen: 250, from: '2027-03-13' },
          // 一個人坐あをによし：兒童特急券 260＋兒童特別車兩券 110（新價 130）。兒童是大人的半價，不滿 10 日圓進位
          // https://www.kintetsu.co.jp/senden/aoniyoshi/ （2026-12-30 查證）
          { key: 'aoniyoshi-solo-nara', label: L('一個人坐あをによし要多付，京都－近鐵奈良', '一个人坐あをによし要多付，京都－近铁奈良', 'Extra for riding あをによし alone, Kyoto–Kintetsu-Nara'), yen: 370 },
          { key: 'aoniyoshi-solo-nara-2027', kind: 'future', label: L('一個人坐的新價', '一个人坐的新价', 'Riding alone, new price'), yen: 390, from: '2027-03-13' },
        ],
        note: L('あをによし沒有單人座。一個人坐雙人座，除了自己的票，還要多買一份兒童特急券和兒童特別車兩券。2027/3/13 起買的票，特別車兩券每個區間都漲；ひのとりレギュラー席不漲。', 'あをによし没有单人座。一个人坐双人座，除了自己的票，还要多买一份儿童特急券和儿童特别车两券。2027/3/13 起买的票，特别车两券每个区间都涨；ひのとりレギュラー席不涨。', 'あをによし has no single seats. To take a two-person seat alone, you buy a child limited express ticket and a child special car ticket on top of your own. Special car tickets bought from March 13, 2027 cost more on every section. ひのとり Regular seats stay the same.'),
      },
      {
        train: 'しまかぜ', car: CAR.all, extra: 'yes', ticket: L('特急券＋しまかぜ特別車兩券，共三種費用', '特急券＋しまかぜ特别车两券，共三种费用', 'Limited express ticket + しまかぜ special car ticket, so three charges in total'),
        fees: [
          { key: 'shimakaze-car', label: L('特別車兩券，大阪難波－賢島', '特别车两券，大阪难波－贤岛', 'Special car ticket, Osaka-Namba–Kashikojima'), yen: 1050 },
          { key: 'shimakaze-car-2027', kind: 'future', label: L('同區間新價', '同区间新价', 'Same section, new price'), yen: 1900, from: '2027-03-13' },
          { key: 'shimakaze-room', label: L('包廂每間再加', '包间每间再加', 'Private compartment, extra per room'), yen: 1050 },
          { key: 'shimakaze-room-2027', kind: 'future', label: L('包廂新價', '包间新价', 'Private compartment, new price'), yen: 5000, from: '2027-03-13' },
        ],
        note: L('2027/3/13 起買的票算新價，每個區間都漲。', '2027/3/13 起买的票算新价，每个区间都涨。', 'New prices apply to tickets bought from March 13, 2027, on every section.'),
      },
      { train: '快速急行・急行・準急・普通', car: CAR.all, extra: 'no', rule: 'derived', ticket: TICKET.none, fees: [] },
    ],
    boarding: { type: 'advance', text: L('官方要求上車前買好特急券。車內能不能補、要不要加收：未知，官方頁沒寫金額。營業規則只提到滿座等特定情形可以不保證座位發售。', '官方要求上车前买好特急券。车上能不能补、要不要加收：未知，官方页没写金额。营业规则只提到满座等特定情形可以不保证座位发售。', 'Kintetsu says you must buy before boarding. Whether you can pay on board, and any surcharge, is unknown because no official page gives an amount. The rules only mention selling tickets without a guaranteed seat in cases such as a full train.') },
    tip: L('特急券只對票上那班車有效。', '特急券只对票上那班车有效。', 'The ticket is valid only for the train printed on it.'),
    links: [
      ['特急券', 'https://www.kintetsu.co.jp/gyoumu/kippu/tokkyuuken/tokkyuuken.html'],
      ['観光特急あをによし', 'https://www.kintetsu.co.jp/senden/aoniyoshi/'],
      ['2027/3/13 特別車両料金・個室料金（PDF）', 'https://files.microcms-assets.io/assets/f76cb3f097104533921f6d6262a336ee/068cb32d7fd449e9b7a1dcabf62ab87e/20261116rw.pdf'],
      ['旅客営業規則（PDF）', 'https://www.kintetsu.co.jp/gyoumu/kippu/pdf/09_kisoku_2-02-07.pdf'],
    ],
  },
  {
    id: 'nankai', jp: '南海電気鉄道', name: L('南海電鐵', '南海电铁', 'Nankai'), verdict: 'mixed',
    answer: L(
      'ラピート一定要特急券。サザン有兩種車廂：なんば那一側的 4 節自由席刷卡就能坐，另外 4 節指定席要買座席指定券。',
      'ラピート一定要特急券。サザン有两种车厢：なんば那一侧的 4 节自由席刷卡就能坐，另外 4 节指定席要买座席指定券。',
      'The ラピート (Rapi:t) always needs a limited express ticket. The サザン (Southern) has both kinds of car: the four on the Namba side are non-reserved and need only the base fare, and the other four are reserved and need a reserved-seat ticket (座席指定券).',
    ),
    services: [
      {
        train: 'ラピート', car: L('全車指定席，一般座席', '全车指定席，普通座席', 'All reserved, regular seats'), extra: 'yes', ticket: TICKET.tokkyu,
        fees: [
          { key: 'nankai-online', kind: 'discount', label: LABEL.online, yen: 550, from: '2026-04-01' },
          { key: 'nankai-advance', label: LABEL.advance, yen: 700, from: '2026-04-01' },
          { key: 'nankai-onboard', label: LABEL.onboard, yen: 1000, from: '2026-04-01' },
          { key: 'nankai-super', label: L('5、6 號車スーパーシート再加', '5、6 号车スーパーシート再加', 'Super Seat in cars 5 and 6, on top'), yen: 210, from: '2026-04-01' },
        ],
      },
      { train: 'サザン', car: L('指定席 4 節（和歌山市方向）', '指定席 4 节（和歌山市方向）', 'Reserved, 4 cars on the Wakayamashi side'), extra: 'yes', ticket: L('座席指定券，價錢和ラピート一般座席一樣', '座席指定券，价钱和ラピート普通座席一样', 'Reserved-seat ticket (座席指定券), same prices as a regular ラピート seat'), fees: [] },
      { train: 'サザン', car: L('自由席 4 節（なんば方向）', '自由席 4 节（なんば方向）', 'Non-reserved, 4 cars on the Namba side'), extra: 'no', rule: 'official', ticket: TICKET.none, fees: [] },
      {
        train: 'こうや・りんかん・泉北ライナー', car: L('全車指定席', '全车指定席', 'All seats reserved'), extra: 'yes', ticket: TICKET.tokkyu,
        fees: [{ key: 'nankai-koya', label: L('こうや，なんば－極楽橋，車站買', 'こうや，なんば－极乐桥，车站买', 'こうや, Namba–Gokurakubashi, at the station'), yen: 1100, from: '2026-04-01' }],
      },
      { train: '空港急行・急行・普通', car: CAR.all, extra: 'no', rule: 'derived', ticket: TICKET.none, fees: [] },
    ],
    boarding: { type: 'onboard', text: L('車內買比車站買多 300 日圓。ラピート一般座席是 1,000 日圓，基本車資另計（2026/4/1 起）。', '车上买比车站买贵 300 日元。ラピート普通座席是 1,000 日元，基本车费另计（2026/4/1 起）。', 'Buying on board costs ¥300 more than at the station. A regular ラピート seat is ¥1,000 plus the base fare, effective April 1, 2026.') },
    tip: L(
      '2027/1/12 到 2/8 有優惠：部分時段的サザン（なんば－尾崎之間）和泉北ライナー，用チケットレス買是 350 日圓。買票和搭車都要在這段期間，搭到和歌山市不適用。',
      '2027/1/12 到 2/8 有优惠：部分时段的サザン（なんば－尾崎之间）和泉北ライナー，用チケットレス买是 350 日元。买票和乘车都要在这段期间，坐到和歌山市不适用。',
      'From January 12 to February 8, 2027, a チケットレス ticket is ¥350 at certain times of day on the サザン between Namba and Ozaki and on the 泉北ライナー. You must both buy and travel within those dates. Trips to Wakayamashi are not included.',
    ),
    links: [
      ['2026/4/1 特急料金改定（PDF）', 'https://www.nankai.co.jp/lib/company/news/pdf/260122.pdf'],
      ['ラピート', 'https://www.nankai.co.jp/traffic/express/rapit.html'],
      ['サザン', 'https://www.nankai.co.jp/traffic/express/sazan.html'],
      ['2027/1/12～2/8 チケットレス350円（PDF）', 'https://www.nankai.co.jp/lib/company/news/pdf/261211.pdf'],
    ],
  },
  {
    id: 'keihan', jp: '京阪電気鉄道', name: L('京阪電鐵', '京阪电铁', 'Keihan'), verdict: 'mixed',
    answer: L(
      '京阪特急的一般車廂刷卡就能坐。プレミアムカー是對號座，要另外買券：3000 系是 5、6 號車，8000 系是 6 號車。',
      '京阪特急的普通车厢刷卡就能坐。プレミアムカー是对号座，要另外买券：3000 系是 5、6 号车，8000 系是 6 号车。',
      'Ordinary cars on Keihan’s 特急 need only the base fare. The プレミアムカー (Premium Car) is reserved and costs extra. It is cars 5 and 6 on 3000 series trains, and car 6 on 8000 series trains.',
    ),
    services: [
      { train: '特急・快速特急', car: L('一般車廂（3000 系是 5、6 號車以外，8000 系是 6 號車以外）', '普通车厢（3000 系是 5、6 号车以外，8000 系是 6 号车以外）', 'Ordinary cars (3000 series: all except cars 5 and 6; 8000 series: all except car 6)'), extra: 'no', rule: 'derived', ticket: TICKET.none, fees: [] },
      {
        train: '特急のプレミアムカー', car: L('3000 系 5、6 號車，8000 系 6 號車', '3000 系 5、6 号车，8000 系 6 号车', 'Cars 5 and 6 on the 3000 series, car 6 on the 8000 series'), extra: 'yes', ticket: L('プレミアムカー券', 'プレミアムカー券', 'Premium Car ticket (プレミアムカー券)'),
        fees: [
          { key: 'keihan-premium-short', label: L('34 公里以內', '34 公里以内', 'Up to 34 km'), yen: 400 },
          { key: 'keihan-premium-long', label: L('超過 34 公里', '超过 34 公里', 'Over 34 km'), yen: 500 },
        ],
        note: L('分不出車型時，看車門，金色門的就是付費車廂。3000 系從 2025/10/26 起才變成兩節，舊資料可能只寫 6 號車。', '分不出车型时，看车门，金色门的就是付费车厢。3000 系从 2025/10/26 起才变成两节，旧资料可能只写 6 号车。', 'If you cannot tell the series apart, look at the doors. Paid cars have gold ones. The 3000 series has had two of them since October 26, 2025, so older guides may mention only car 6.'),
      },
      {
        train: 'ライナー', car: L('全車指定席，6 號車另計', '全车指定席，6 号车另计', 'All reserved, car 6 priced separately'), extra: 'yes', ticket: L('ライナー券', 'ライナー券', 'Liner ticket (ライナー券)'),
        fees: [
          { key: 'keihan-liner-short', label: L('34 公里以內', '34 公里以内', 'Up to 34 km'), yen: 300 },
          { key: 'keihan-liner-long', label: L('超過 34 公里', '超过 34 公里', 'Over 34 km'), yen: 380 },
        ],
        note: L('部分區間不用ライナー券。', '部分区间不用ライナー券。', 'Some sections need no Liner ticket.'),
      },
    ],
    boarding: { type: 'unknown', text: L('官方頁沒查到車內買的規則。先用網路或在特急停靠站買，月台上沒有收現金的售票機。', '官方页没查到车上买的规则。先用网络或在特急停靠站买，站台上没有收现金的售票机。', 'We found no official rule on buying on board. Buy online or at a station where the 特急 stops. No platform machine takes cash.') },
    tip: L('在車站窗口或售票機買的券，可以免手續費改一次。', '在车站窗口或售票机买的券，可以免手续费改签一次。', 'Tickets bought at a station counter or machine can be changed once for free.'),
    links: [
      ['プレミアムカー', 'https://www.keihan.co.jp/traffic/premiumcar/about/'],
      ['車両紹介・座席表', 'https://www.keihan.co.jp/traffic/premiumcar/train/'],
      ['3000系の2両化（PDF）', 'https://www.keihan.co.jp/corporate/info/release/assets/250818_keihan-railway.pdf'],
      ['料金の規則（PDF）', 'https://www.keihan.co.jp/traffic/ticket/information/terms/assets/pdf/terms-003-03.pdf'],
      ['ライナー', 'https://www.keihan.co.jp/traffic/liner/'],
    ],
  },
  {
    id: 'hankyu', jp: '阪急電鉄', name: L('阪急電鐵', '阪急电铁', 'Hankyu'), verdict: 'mixed',
    answer: L(
      '阪急的特急刷卡就能搭，大阪梅田到京都河原町也一樣。只有京都線第 4 節的 PRiVACE 要另買座席指定券。',
      '阪急的特急刷卡就能坐，大阪梅田到京都河原町也一样。只有京都线第 4 节的 PRiVACE 要另买座席指定券。',
      'Hankyu’s 特急 needs only the base fare, including Osaka-Umeda to Kyoto-Kawaramachi. The one exception is PRiVACE, the fourth car on Kyoto Line trains, which needs a reserved-seat ticket.',
    ),
    services: [
      { train: '京都線の特急・通勤特急・準特急', car: L('PRiVACE 以外的車廂', 'PRiVACE 以外的车厢', 'All cars except PRiVACE'), extra: 'no', rule: 'derived', ticket: TICKET.none, fees: [] },
      {
        train: 'PRiVACE', car: L('從大阪梅田那端數來第 4 節，走中央車門', '从大阪梅田那端数第 4 节，走中央车门', 'Fourth car from the Osaka-Umeda end, center door'), extra: 'yes', ticket: TICKET.seat,
        fees: [{ key: 'hankyu-privace', label: L('每次', '每次', 'Per ride'), yen: 500 }],
      },
      { train: '神戸線・宝塚線の特急 ほか', car: CAR.all, extra: 'no', rule: 'derived', ticket: TICKET.none, fees: [] },
    ],
    boarding: { type: 'restricted', text: L('PRiVACE 還有空位時才會在車內賣。網路從 14 天前開賣，到發車前 1 分鐘。', 'PRiVACE 还有空位时才会在车上卖。网上从 14 天前开卖，到发车前 1 分钟。', 'PRiVACE tickets are sold on board only when seats are left. Online sales open 14 days ahead and close one minute before departure.') },
    links: [
      ['PRiVACE', 'https://www.hankyu.co.jp/privace/'],
      ['PRiVACE ご利用方法', 'https://www.hankyu.co.jp/privace/guide/index.html'],
    ],
  },
  {
    id: 'hanshin', jp: '阪神電気鉄道', name: L('阪神電鐵', '阪神电铁', 'Hanshin'), verdict: 'free',
    answer: L(
      '阪神的特急、直通特急都不用特急券，往神戶、姬路刷卡就好。',
      '阪神的特急、直通特急都不用特急券，去神户、姬路刷卡就好。',
      'Hanshin’s 特急 and 直通特急 need no limited express ticket. Tap in and ride to Kobe or Himeji.',
    ),
    services: [
      { train: '特急・直通特急', car: CAR.all, extra: 'no', rule: 'official', ticket: TICKET.none, fees: [] },
      {
        train: 'らくやんシート', car: L('6 節裡從大阪那端數來第 3 節', '6 节里从大阪那端数第 3 节', 'Third of six cars from the Osaka end'), extra: 'yes', ticket: TICKET.seat,
        fees: [{ key: 'hanshin-rakuyan', kind: 'future', label: L('每次，2027 年春天開始', '每次，2027 年春天开始', 'Per ride, starting spring 2027'), yen: 300 }],
        note: L('還沒開始，只會掛在部分特急、直通特急。', '还没开始，只会挂在部分特急、直通特急。', 'Not running yet. It will be on some 特急 and 直通特急 trains.'),
      },
    ],
    boarding: { type: 'na', text: L('現在沒有要補的券。らくやんシート開始後能不能車內買：未知。', '现在没有要补的券。らくやんシート开始后能不能车上买：未知。', 'There is nothing to buy today. Whether らくやんシート tickets will be sold on board is unknown.') },
    links: [
      ['特急料金は不要（よくあるご質問）', 'https://faq.hanshin.co.jp/faq/show/135?category_id=34&site_domain=default'],
      ['らくやんシート（PDF）', 'https://www.hanshin.co.jp/press/docs/20260717_zasekishitei_rakuyanseat.pdf'],
    ],
  },
  {
    id: 'nishitetsu', jp: '西日本鉄道', name: L('西日本鐵道（西鐵）', '西日本铁道（西铁）', 'Nishitetsu'), verdict: 'mixed',
    answer: L(
      '西鐵的特急、急行刷卡就能搭，福岡（天神）到大牟田也不用加錢。平日晚上的Nライナー要先上網買券。',
      '西铁的特急、急行刷卡就能坐，福冈（天神）到大牟田也不用加钱。平日晚上的Nライナー要先上网买券。',
      'Nishitetsu’s 特急 and 急行 need only the base fare, including Fukuoka (Tenjin) to Omuta. The weekday-evening Nライナー costs extra, and you must book online first.',
    ),
    services: [
      { train: '特急・急行', car: CAR.all, extra: 'no', rule: 'official', ticket: TICKET.none, fees: [] },
      { train: 'Nライナー', car: L('平日 19 點多從福岡（天神）、藥院發車', '平日 19 点多从福冈（天神）、药院发车', 'Weekdays after 19:00 from Fukuoka (Tenjin) and Yakuin'), extra: 'yes', ticket: L('座席料金券（不劃位，上車後自己選空位）', '座席料金券（不对号，上车后自己选空位）', 'Seat charge ticket (座席料金券). Seats are not assigned, so take any empty one'), fees: [{ key: 'nishitetsu-nliner', label: L('每次', '每次', 'Per ride'), yen: 400 }] },
    ],
    boarding: { type: 'advance', text: L(
      'Nライナー只能搭車當天從西鐵電車的 LINE 官方帳號預約付款，發車前 1 分鐘截止，沒預約不能上車。沒經站務員同意就上車，要付座位費，再加收兩倍。',
      'Nライナー只能乘车当天从西铁电车的 LINE 官方账号预约付款，发车前 1 分钟截止，没预约不能上车。没经工作人员同意就上车，要付座位费，再加收两倍。',
      'Book and pay for the Nライナー on the day of travel through the Nishitetsu train LINE account. Sales close one minute before departure, and you cannot board without a booking. If you get on without staff permission, you owe the seat charge plus a penalty of twice that amount.',
    ) },
    links: [
      ['特急・急行は乗車券のみ（よくあるご質問）', 'https://www.nishitetsu.jp/mailbox/?category=train'],
      ['Nライナー', 'https://www.nishitetsu.jp/train/service/nliner/'],
      ['Nライナー 乗車取扱規則', 'https://www.nishitetsu.jp/train/service/nliner/kiyaku/'],
    ],
  },
].map(company => ({ checked: CHECKED, ...company }));

// 同一組起訖站的兩種走法。總價＝基本車資＋附加費（surcharge 對應上面費用的 key 或 JR 東日本的距離級距）。
// 分鐘數與價差一律由程式相減，不要手填。班次以 2027-01-13（平日）11 點前後查到的為準。
const EXAMPLES = [
  {
    id: 'example-narita-nippori', from: L('成田機場第 2・第 3 航廈', '成田机场第 2・第 3 航站楼', 'Narita Airport Terminal 2·3'), to: L('日暮里', '日暮里', 'Nippori'),
    ordinary: { train: 'アクセス特急（京成）', depart: '11:27', arrive: '12:28', base: 1280, transfer: L('在青砥換普通車', '在青砥换普通车', 'Change to a local train at Aoto') },
    express: { train: 'スカイライナー16号', depart: '11:02', arrive: '11:38', base: 1280, surcharge: 'skyliner-airport', transfer: L('直達', '直达', 'Direct') },
    note: L('兩班都是京成。用 IC 卡的基本車資是 1,267 日圓。', '两班都是京成。用 IC 卡的基本车费是 1,267 日元。', 'Both trains are Keisei. The base fare with an IC card is ¥1,267.'),
    sources: [['京成 時刻・運賃', 'https://keisei.ekitan.com/norikae/pc/N1'], ['スカイライナー 料金', 'https://www.keisei.co.jp/keisei/tetudou/skyliner/jp/skyliner/ticket.php']],
  },
  {
    id: 'example-narita-tokyo', from: L('成田機場第 1 航廈', '成田机场第 1 航站楼', 'Narita Airport Terminal 1'), to: L('東京', '东京', 'Tokyo'),
    ordinary: { train: '快速（JR 総武線）', depart: '11:58', arrive: '13:32', base: 1410, transfer: L('直達', '直达', 'Direct') },
    express: { train: '成田エクスプレス16号', depart: '11:14', arrive: '12:14', base: 1410, surcharge: 'nex-tokyo', transfer: L('直達', '直达', 'Direct') },
    sources: [['マイ・ダイヤ（JR西日本）', 'https://mydia.jr-odekake.net/']],
  },
  {
    id: 'example-kansai-namba', from: L('關西機場', '关西机场', 'Kansai Airport'), to: L('難波（なんば）', '难波（なんば）', 'Namba'),
    ordinary: { train: '空港急行（南海）', depart: '11:10', arrive: '11:55', base: 970, transfer: L('直達', '直达', 'Direct') },
    express: { train: 'ラピートα2号', depart: '11:05', arrive: '11:43', base: 970, surcharge: 'nankai-advance', transfer: L('直達', '直达', 'Direct') },
    note: L('ラピート改用チケットレス是 550 日圓，總價再少 150 日圓。', 'ラピート改用チケットレス是 550 日元，总价再少 150 日元。', 'With a チケットレス ticket the surcharge is ¥550, which takes another ¥150 off the total.'),
    sources: [['南海 時刻・運賃', 'https://kensaku.nankai.co.jp/pc/N1'], ['2026/4/1 特急料金（PDF）', 'https://www.nankai.co.jp/lib/company/news/pdf/260122.pdf']],
  },
  {
    id: 'example-kansai-tennoji', from: L('關西機場', '关西机场', 'Kansai Airport'), to: L('天王寺', '天王寺', 'Tennoji'),
    ordinary: { train: '関空快速（JR）', depart: '11:00', arrive: '11:55', base: 1060, transfer: L('直達', '直达', 'Direct') },
    express: { train: 'はるか18号 指定席', depart: '11:14', arrive: '11:48', base: 1060, surcharge: 'haruka-tennoji-off', transfer: L('直達', '直达', 'Direct') },
    note: L('1 月 13 日是閑散期。通常期的指定席特急券是 1,290 日圓，自由席 760 日圓。', '1 月 13 日是淡季。平常日的指定席特急券是 1,290 日元，自由席 760 日元。', 'January 13 is off-peak. A reserved ticket is ¥1,290 in regular season, and a non-reserved one is ¥760.'),
    sources: [['マイ・ダイヤ（JR西日本）', 'https://mydia.jr-odekake.net/'], ['はるか', 'https://www.jr-odekake.net/railroad/train/haruka/']],
  },
  {
    id: 'example-centrair-nagoya', from: L('中部國際機場', '中部国际机场', 'Chubu Centrair Airport'), to: L('名鐵名古屋', '名铁名古屋', 'Meitetsu Nagoya'),
    ordinary: { train: '特急（一部特別車）の一般車', depart: '11:17', arrive: '11:55', base: 980, transfer: L('直達', '直达', 'Direct') },
    express: { train: 'ミュースカイ', depart: '11:37', arrive: '12:06', base: 980, surcharge: 'meitetsu-mu', transfer: L('直達', '直达', 'Direct') },
    note: L('左邊那班也叫特急，坐 3 號車以後的一般車就不用加錢。', '左边那班也叫特急，坐 3 号车以后的一般车就不用加钱。', 'The regular option is also a 特急. Sit in car 3 or higher and there is no extra charge.'),
    sources: [['平日時刻表（PDF）', 'https://www.meitetsu.co.jp/train/timetable/__icsFiles/afieldfile/2026/06/22/kai_20260314_TA_W2.pdf'], ['ミューチケット', 'https://www.meitetsu.co.jp/train/ticket_fare/mu/mu_ticket/']],
  },
  {
    id: 'example-kyoto-nara', from: L('京都', '京都', 'Kyoto'), to: L('近鐵奈良', '近铁奈良', 'Kintetsu-Nara'),
    ordinary: { train: '急行（近鉄）', depart: '11:26', arrive: '12:12', base: 760, transfer: L('直達', '直达', 'Direct') },
    express: { train: '特急（近鉄）', depart: '11:25', arrive: '11:58', base: 760, surcharge: 'kintetsu-kyoto-nara', transfer: L('直達。部分班次要在大和西大寺換車', '直达。部分班次要在大和西大寺换车', 'Direct. Some departures need a change at Yamato-Saidaiji') },
    sources: [['近鉄 時刻・運賃', 'https://eki.kintetsu.co.jp/norikae/N1?USR=PC'], ['時刻表（PDF）', 'https://www.kintetsu.co.jp/railway/Dia/pdf/D_kyoto_nara_kashiharajingumae.pdf']],
  },
  {
    id: 'example-shinjuku-hakone', from: L('新宿', '新宿', 'Shinjuku'), to: L('箱根湯本', '箱根汤本', 'Hakone-Yumoto'),
    ordinary: { train: '快速急行（小田急）', depart: '11:01', arrive: '12:59', base: 1270, transfer: L('在小田原換箱根登山電車', '在小田原换箱根登山电车', 'Change at Odawara to the Hakone Tozan line') },
    express: { train: 'ロマンスカー はこね5号', depart: '11:00', arrive: '12:25', base: 1270, surcharge: 'romancecar-hakone', transfer: L('直達', '直达', 'Direct') },
    note: L('用 IC 卡的基本車資是 1,261 日圓。特急券用チケットレス買是 1,150 日圓。', '用 IC 卡的基本车费是 1,261 日元。特急券用チケットレス买是 1,150 日元。', 'The base fare with an IC card is ¥1,261. The チケットレス ticket is ¥1,150.'),
    sources: [['新宿駅時刻表（PDF）', 'https://www.odakyu.jp/station/pdf/shinjuku.pdf'], ['小田原－箱根湯本 時刻表（PDF）', 'https://www.hakonenavi.jp/_wp/wp-content/uploads/2026/02/dea7e989e1d5e7a7dd432f62889824d8.pdf'], ['ロマンスカー時刻表（PDF）', 'https://www.odakyu.jp/romancecar/timetable/weekday/down/o5oaa100000009h9-att/weekday_down2026.pdf'], ['特急料金', 'https://www.odakyu.jp/romancecar/charges/']],
  },
  {
    id: 'example-namba-wakayama', from: L('難波（なんば）', '难波（なんば）', 'Namba'), to: L('和歌山市', '和歌山市', 'Wakayamashi'),
    ordinary: { train: 'サザン17号 自由席', depart: '11:20', arrive: '12:19', base: 970, transfer: L('直達', '直达', 'Direct') },
    express: { train: 'サザン17号 指定席', depart: '11:20', arrive: '12:19', base: 970, surcharge: 'nankai-advance', transfer: L('直達', '直达', 'Direct') },
    note: L('同一班車，差別只在座位。1 月 13 日在 350 日圓優惠期間內，但優惠只到尾崎，這段路線用不到。', '同一班车，差别只在座位。1 月 13 日在 350 日元优惠期间内，但优惠只到尾崎，这段路线用不上。', 'It is the same train. You pay only for the assigned seat. January 13 falls within the ¥350 offer, but that offer only runs as far as Ozaki, so it does not cover this trip.'),
    sources: [['南海 時刻・運賃', 'https://kensaku.nankai.co.jp/pc/N1'], ['サザン', 'https://www.nankai.co.jp/traffic/express/sazan.html']],
  },
  {
    id: 'example-ikebukuro-chichibu', from: L('池袋', '池袋', 'Ikebukuro'), to: L('西武秩父', '西武秩父', 'Seibu-Chichibu'),
    ordinary: { train: '急行＋各停（西武）', depart: '11:00', arrive: '12:41', base: 800, transfer: L('在飯能換車', '在饭能换车', 'Change at Hanno') },
    express: { train: 'ちちぶ13号', depart: '11:30', arrive: '12:47', base: 800, surcharge: 'seibu-chichibu', transfer: L('直達', '直达', 'Direct') },
    sources: [['西武 時刻・運賃', 'https://seibu.ekitan.com/norikae/pc/N1'], ['特急料金', 'https://www.seiburailway.jp/railway/reservedtrain/laview/']],
  },
  {
    id: 'example-shinjuku-kofu', from: L('新宿', '新宿', 'Shinjuku'), to: L('甲府', '甲府', 'Kofu'),
    ordinary: { train: '中央特快＋普通（JR）', depart: '12:10', arrive: '14:44', base: 2420, transfer: L('在大月換普通車', '在大月换普通车', 'Change to a local train at Otsuki') },
    express: { train: 'あずさ17号', depart: '11:00', arrive: '12:25', base: 2420, surcharge: 'jr-east-150', transfer: L('直達', '直达', 'Direct') },
    sources: [['マイ・ダイヤ（JR西日本）', 'https://mydia.jr-odekake.net/'], ['特急料金（JR東海）', 'https://railway.jr-central.co.jp/ticket-rule/rule54.html']],
  },
].map(example => ({ checked: CHECKED, ...example }));

// 不在公司費用表裡的附加費。成田エクスプレス進出機場站不適用上面的距離表。
// 來源：JR 西日本時刻查詢 https://mydia.jr-odekake.net/（2026-12-30 查 2027-01-13 的班次）
const OTHER_FEES = [
  { key: 'nex-tokyo', label: L('成田機場－東京', '成田机场－东京', 'Narita Airport–Tokyo'), yen: 1730 },
];

const TERMS = [
  ['指定席', L('有劃位的座位', '对号座', 'Reserved seat'), L('要另外買券。有的車同時掛自由席車廂，先看清楚是哪一節。', '要另外买券。有的车同时挂自由席车厢，先看清楚是哪一节。', 'You need an extra ticket. The same train may also have non-reserved cars, so check which car you are at.')],
  ['自由席', L('不劃位，有空位就坐', '不对号，有空位就坐', 'Non-reserved seat'), L('不代表免費。南海サザン的自由席只要車票，JR 特急的自由席還是要買自由席特急券。', '不代表免费。南海サザン的自由席只要车票，JR 特急的自由席还是要买自由席特急券。', 'It does not mean free. On Nankai’s サザン the base fare is enough, but on a JR limited express you still need a non-reserved limited express ticket.')],
  ['全車指定席', L('整列車都要劃位', '整列车都是对号座', 'All seats reserved'), L('車上沒有免加價的車廂可以換。', '车上没有免加价的车厢可以换。', 'There is no free car to move to.')],
  ['特別車', L('名鐵的付費車廂', '名铁的付费车厢', 'Meitetsu’s paid cars'), L('要買ミューチケット。站在車門旁也算搭乘。', '要买ミューチケット。站在车门旁也算乘坐。', 'You need a μ-ticket (ミューチケット), even to stand by the door.')],
  ['一般車', L('名鐵只要車票的車廂', '名铁只要车票的车厢', 'Meitetsu’s ordinary cars'), L('車種寫特急也不用加錢。這個詞別家公司不一定照同樣的意思用。', '车种写特急也不用加钱。这个词别家公司不一定照同样的意思用。', 'No extra charge even when the train says 特急. Other companies may not use the term the same way.')],
  ['ライナー', L('要另外買券的列車，多半是對號座', '要另外买券的列车，多半是对号座', '“Liner”, a paid train, usually with reserved seats'), L('名字裡沒有「特急」也要加錢。有些ライナー開到後段就不用券，看各家規定。', '名字里没有“特急”也要加钱。有些ライナー开到后段就不用券，看各家规定。', 'It costs extra even without 特急 in the name. Some Liners stop requiring a ticket partway along the route.')],
  ['座席指定券', L('對號座的附加券', '对号座的附加券', 'Reserved-seat ticket'), L('這張不是車票，基本車資要另外付。', '这张不是车票，基本车费要另外付。', 'It is not the fare. You pay the base fare separately.')],
];

module.exports = { CHECKED, JR_EAST_FARES, COMPANIES, EXAMPLES, OTHER_FEES, TERMS };
