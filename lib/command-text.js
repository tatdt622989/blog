'use strict';

// 本站的指令用粗體標示，不用反引號，所以 marked 的智慧標點會把 --resume 變成 –resume、
// 把 @"release notes" 的直引號變成彎引號，讀者複製後不能執行。
// 這裡只保護粗體裡的「--參數」與「@"名稱"」，其他文字照常套用智慧標點。

// 智慧標點處理期間的替身，用私人使用區字元，字數和原文一樣。
const DASH = '\uE000';
const QUOTE = '\uE001';

// -- 前面是開頭、空白或左括號，後面緊接英文字母，才算參數。「a -- b」與「a--b」是破折號。
const FLAG = /(^|[\s([（「])--(?=[a-z])/gi;
const QUOTED_MENTION = /(^|[\s([（「])@"([^"\n]+)"/g;
// 整段粗體就是 @"名稱"。結尾的 "** 後面接全形標點時，marked 認不出粗體，會把星號印出來。
const BOLD_QUOTED_MENTION = /^\*\*(@"[^"*\n]+")\*\*(?!\*)/;

function protectCommands(text) {
  return text
    .replace(FLAG, `$1${DASH}${DASH}`)
    .replace(QUOTED_MENTION, `$1@${QUOTE}$2${QUOTE}`);
}

function restore(value, quote) {
  return value.replaceAll(DASH, '-').replaceAll(QUOTE, quote);
}

function restoreTokens(tokens) {
  for (const token of tokens) {
    for (const [key, value] of Object.entries(token)) {
      // raw 是 Markdown 原文，其他欄位會直接輸出成 HTML。
      if (typeof value === 'string') token[key] = restore(value, key === 'raw' ? '"' : '&quot;');
    }
    if (token.tokens) restoreTokens(token.tokens);
  }
  return tokens;
}

function keepCommandsInBold(tokenizer) {
  const originalEmStrong = tokenizer.emStrong;

  tokenizer.emStrong = function emStrong(src, maskedSrc, prevChar) {
    const mention = BOLD_QUOTED_MENTION.exec(src);
    const token = mention
      ? { type: 'strong', raw: mention[0], text: mention[1], tokens: [] }
      : originalEmStrong.call(this, src, maskedSrc, prevChar);
    if (!token || token.type !== 'strong') return token;

    const protectedText = protectCommands(token.text);
    if (protectedText !== token.text) {
      token.tokens = restoreTokens(this.lexer.inlineTokens(protectedText, []));
    }
    return token;
  };

  return tokenizer;
}

module.exports = { keepCommandsInBold, protectCommands };
