// Hero title typewriter, one word at a time.
// Loaded synchronously right after the <h1> so the words are hidden before the
// first paint (no flash of the full title). Words are hidden with opacity, so they
// keep their space (no layout shift) and screen readers still read the whole title.
// Skipped when the user prefers reduced motion: the title shows as written.
(() => {
  const title = document.querySelector('.hero-title');
  if (!title || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const START_DELAY = 1000; // ms before the first word
  const WORD_DELAY = 400;  // ms between words (plus a little jitter)
  const CARET_LINGER = 2500; // ms the caret keeps blinking once done

  // Group everything between whitespace / <br> into word spans. Inline elements
  // (the accent "+") stay attached to their word, so "data+" types as one word.
  const words = [];
  const frag = document.createDocumentFragment();
  let word = null;
  for (const node of [...title.childNodes]) {
    if (node.nodeType === Node.TEXT_NODE) {
      for (const part of node.textContent.split(/(\s+)/)) {
        if (!part) continue;
        if (/^\s+$/.test(part)) { frag.append(part); word = null; continue; }
        if (!word) { word = document.createElement('span'); word.className = 'tw-word'; frag.append(word); words.push(word); }
        word.append(part);
      }
    } else if (node.nodeName === 'BR') {
      frag.append(node); word = null;
    } else {
      if (!word) { word = document.createElement('span'); word.className = 'tw-word'; frag.append(word); words.push(word); }
      word.append(node);
    }
  }
  if (!words.length) return;
  title.replaceChildren(frag);

  const caret = document.createElement('span');
  caret.className = 'tw-caret is-typing';
  caret.setAttribute('aria-hidden', 'true');
  title.prepend(caret);

  let i = 0;
  const typeNext = () => {
    const w = words[i++];
    w.classList.add('is-typed');
    w.after(caret);
    if (i < words.length) {
      setTimeout(typeNext, WORD_DELAY + Math.random() * 80);
    } else {
      caret.classList.remove('is-typing'); // start blinking
      setTimeout(() => {
        caret.classList.add('is-done');
        caret.addEventListener('transitionend', () => caret.remove(), { once: true });
      }, CARET_LINGER);
    }
  };
  setTimeout(typeNext, START_DELAY);
})();
