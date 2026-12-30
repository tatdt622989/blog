'use strict';

const { keepCommandsInBold } = require('../lib/command-text');

// 粗體裡的指令要照原文輸出，三種語言的建置都會載入這個檔案。
hexo.extend.filter.register('marked:tokenizer', keepCommandsInBold);
