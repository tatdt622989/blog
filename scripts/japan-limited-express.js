'use strict';

const { normalizeLocale } = require('../lib/i18n');
const { renderJapanLimitedExpress } = require('../lib/japan-limited-express');

// {% japan_express companies %}：依目前建置的語言輸出日本特急查詢表。
// 可用的表：index、companies、boarding、jreast、terms、routes、examples。
hexo.extend.tag.register('japan_express', function japanExpressTag(args) {
  return renderJapanLimitedExpress(args[0], normalizeLocale(this.config?.language || hexo.config.language));
});
