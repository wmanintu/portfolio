// Text is shown once its fonts are here, so it does not change shape while
// somebody reads. Every page needs the Latin letters; Thai adds its own.
const LATIN = [
  ['1em "Bodoni Moda Variable"', "W"],
  ['1em "Jost Variable"', "W"],
  ['1em "Newsreader Variable"', "W"],
];
const THAI = [
  ['1em "Anuphan Variable"', "ก"],
  ['1em "Noto Serif Thai Variable"', "ก"],
];

// On a slow connection, words in another font are better than no words.
const LONGEST_WAIT = 1500;

export const fontsReady = (locale) => {
  if (!document.fonts) return Promise.resolve();
  const needed = locale === "th" ? [...LATIN, ...THAI] : LATIN;
  return Promise.race([
    Promise.allSettled(needed.map((font) => document.fonts.load(...font))),
    new Promise((done) => setTimeout(done, LONGEST_WAIT)),
  ]);
};
