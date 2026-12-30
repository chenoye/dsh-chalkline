import katex from 'katex';

export function boardFormulas(text) {
  return Array.from(String(text || '').matchAll(/(?<![\\$])\$(?![\s$])([^$\r\n]*?[^$\s])(?<!\\)\$(?![\d$])/g),
    (match) => ({ start: match.index, end: match.index + match[0].length, expr: match[1] }));
}

// Keep math isolated: no HTML extensions, shared macros or unbounded expansion.
export function typesetBoardMath(expr) {
  return katex.renderToString(expr, {
    throwOnError: true, trust: false, strict: 'error', maxExpand: 500, maxSize: 12,
    output: 'htmlAndMathml',
  });
}
