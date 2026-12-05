// Hero title typewriter, one letter at a time.
// Loaded synchronously right after the <h1> so the letters are hidden before the
// first paint (no flash of the full title). Letters keep their space, so there
// is no layout shift, and screen readers still read the whole title.
// Skipped when the user prefers reduced motion: the title shows as written.
(() => {
  const title = document.querySelector('.hero-title');
  if (!title || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const START_DELAY = 1000; // ms before the first letter
  const LETTER_DELAY = 65; // ms between letters (plus a little jitter)
  const CARET_LINGER = 2500; // ms the caret keeps blinking once done

  const letters = [];
  const frag = document.createDocumentFragment();

  const cleanText = (text) => {
    if (/[\r\n\t]/.test(text)) {
      text = text.replace(/^[\t\r\n ]+/, '').replace(/[\t\r\n ]+$/, '');
    }
    return text;
  };

  const rebuild = (container, sourceNodes) => {
    for (const node of [...sourceNodes]) {
      if (node.nodeType === Node.TEXT_NODE) {
        for (const char of cleanText(node.textContent)) {
          const letter = document.createElement('span');
          letter.className = 'tw-char';
          letter.textContent = char;
          container.append(letter);
          letters.push(letter);
        }
      } else if (node.nodeName === 'BR') {
        container.append(document.createElement('br'));
      } else {
        const clone = node.cloneNode(false);
        container.append(clone);
        rebuild(clone, node.childNodes);
      }
    }
  };

  rebuild(frag, title.childNodes);
  if (!letters.length) return;
  title.replaceChildren(frag);

  const caret = document.createElement('span');
  caret.className = 'tw-caret is-typing';
  caret.setAttribute('aria-hidden', 'true');
  title.prepend(caret);

  let i = 0;
  const typeNext = () => {
    const letter = letters[i++];
    letter.classList.add('is-typed');
    letter.after(caret);
    if (i < letters.length) {
      setTimeout(typeNext, LETTER_DELAY + Math.random() * 35);
    } else {
      caret.classList.remove('is-typing');
      setTimeout(() => {
        caret.classList.add('is-done');
        caret.addEventListener('transitionend', () => caret.remove(), { once: true });
      }, CARET_LINGER);
    }
  };
  setTimeout(typeNext, START_DELAY);
})();
