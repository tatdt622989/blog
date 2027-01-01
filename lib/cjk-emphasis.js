'use strict';

// marked 4 only counts half-width ASCII marks as punctuation when it decides whether ** opens or
// closes bold. A bold part that starts or ends with %, ), $, a link or code, and touches a full-width
// mark or a CJK character on the outside (**20%**，), is then left on the page as literal asterisks.
// Chinese and Japanese put no spaces around bold text, so those neighbours count as a boundary here.
// Same idea as https://github.com/tats-u/markdown-cjk-friendly (checked 2026-12-29).

const ASCII_PUNCTUATION = '!-\\/:-@\\[-`{-~';
// Any non-ASCII punctuation or symbol, plus Chinese and Japanese characters.
const WIDE = '(?![\\x00-\\x7F])[\\p{P}\\p{S}\\p{scx=Han}\\p{scx=Hiragana}\\p{scx=Katakana}]';

const WIDE_AT_END = new RegExp(`${WIDE}$`, 'u');
const BOLD_OPENING = new RegExp(`^\\*{2,}(?=[${ASCII_PUNCTUATION}])`);
const BOLD_CLOSING = new RegExp(`(?!\\*)[${ASCII_PUNCTUATION}](?=\\*{2,}${WIDE})`, 'gu');

// Returns the arguments marked's own emStrong should see. maskedSrc is only used to find the closing
// asterisks, never for output, so its characters can be swapped as long as the length stays the same.
// Single asterisks (*.js) are left to marked.
function relaxBoldBoundaries(src, maskedSrc, prevChar = '') {
  return {
    maskedSrc: maskedSrc.replace(BOLD_CLOSING, 'a'),
    prevChar: BOLD_OPENING.test(src) && WIDE_AT_END.test(prevChar) ? '' : prevChar,
  };
}

function useCjkEmphasis(tokenizer) {
  const emStrong = tokenizer.emStrong;
  tokenizer.emStrong = function cjkEmStrong(src, maskedSrc, prevChar) {
    if (!src.startsWith('**')) return emStrong.call(this, src, maskedSrc, prevChar);
    const relaxed = relaxBoldBoundaries(src, maskedSrc, prevChar);
    return emStrong.call(this, src, relaxed.maskedSrc, relaxed.prevChar);
  };
  return tokenizer;
}

module.exports = { relaxBoldBoundaries, useCjkEmphasis };
