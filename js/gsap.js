// Projects: pinned panels with overscroll (GSAP ScrollTrigger).
// Each panel pins while the next one slides over it. A panel taller than the
// viewport scrolls to its end first ("overscroll"), then pins.
// Without GSAP (offline/blocked CDN), panels stay static.
(() => {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  const panels = gsap.utils.toArray('.work');

  // Scrubbed tweens take this many seconds to catch up with the scroll position.
  // Without it (scrub: true) they snap in steps when the browser's smooth
  // scrolling is off (e.g. Windows "Animation effects" disabled), which reads
  // as the animation running too fast.
  const SCRUB = 0.8;

  panels.forEach((panel, i) => {
    const inner = panel.querySelector('.work-inner');
    const next = panels[i + 1];

    // Content reveal as the panel comes into view
    gsap.from(inner.querySelectorAll('.work-head, .work-desc, .work-tags'), {
      y: 40,
      opacity: 0,
      duration: 1.6,
      ease: 'power3.out',
      stagger: 0.1,
      scrollTrigger: { trigger: panel, start: 'top 70%', toggleActions: 'play none none reverse' }
    });

    // Big number drifts slightly for depth
    gsap.fromTo(panel.querySelector('.work-bignum'),
      { yPercent: 15 },
      { yPercent: -15, ease: 'none',
        scrollTrigger: { trigger: panel, start: 'top bottom', end: 'bottom top', scrub: SCRUB } });

    if (!next) return; // last panel scrolls normally into the contact section

    ScrollTrigger.create({
      trigger: panel,
      start: () => (panel.offsetHeight <= window.innerHeight ? 'top top' : 'bottom bottom'),
      endTrigger: next,
      end: 'top top',
      pin: true,
      pinSpacing: false,
      anticipatePin: 1
    });

    // Covered panel recedes while the next one slides over it
    gsap.to(inner, {
      scale: 0.95,
      opacity: 0.25,
      ease: 'none',
      scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top', scrub: SCRUB }
    });
  });
})();
