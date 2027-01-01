'use strict';

const { useCjkEmphasis } = require('../lib/cjk-emphasis');

hexo.extend.filter.register('marked:tokenizer', useCjkEmphasis);
