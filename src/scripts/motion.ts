import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduce) {
  gsap.registerPlugin(ScrollTrigger);

  // Weiches Scrollen, an GSAP gekoppelt
  const lenis = new Lenis({ lerp: 0.1, anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  // Einblenden einzelner Elemente bzw. gestaffelt in Gruppen
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.to(el, {
      opacity: 1, y: 0, duration: 1.1, ease: 'expo.out',
      delay: Number(el.dataset.delay || 0),
      scrollTrigger: { trigger: el, start: 'top 88%' },
    });
  });
  gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>(':scope > *');
    gsap.fromTo(items, { opacity: 0, y: 60 }, {
      opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.12,
      scrollTrigger: { trigger: group, start: 'top 85%' },
    });
  });

  // Hero: Bild leicht zoomen und Text nach oben wegschieben
  const hero = document.querySelector('[data-hero]');
  if (hero) {
    gsap.to('[data-hero-media]', { scale: 1.12, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('[data-hero-copy]', { y: -120, opacity: 0, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: '80% top', scrub: true } });
    gsap.from('[data-hero-line]', { yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: 0.1, delay: 0.15 });
  }

  // Statement: Wörter werden beim Scrollen nacheinander sichtbar
  document.querySelectorAll<HTMLElement>('[data-words]').forEach((el) => {
    const words = el.textContent!.trim().split(/\s+/);
    el.innerHTML = words.map((w) => `<span class="w">${w}</span>`).join(' ');
    gsap.fromTo(el.querySelectorAll('.w'), { opacity: 0.15 }, {
      opacity: 1, stagger: 0.05, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
    });
  });

  // Karten-Stapel: vorherige Karte wird beim Überdecken kleiner und dunkler
  const cards = gsap.utils.toArray<HTMLElement>('[data-stack-card]');
  cards.forEach((card, i) => {
    const next = cards[i + 1];
    if (!next) return;
    gsap.to(card.querySelector('.stack-inner'), {
      scale: 0.92, filter: 'brightness(0.85)', ease: 'none',
      scrollTrigger: { trigger: next, start: 'top 55%', end: 'top 12%', scrub: true },
    });
  });

  // Laufband, Richtung folgt der Scrollrichtung
  document.querySelectorAll<HTMLElement>('[data-marquee]').forEach((track) => {
    const tween = gsap.to(track, { xPercent: -50, duration: 28, ease: 'none', repeat: -1 });
    ScrollTrigger.create({
      onUpdate: (self) => gsap.to(tween, { timeScale: self.direction === 1 ? 1 : -1, duration: 0.4, overwrite: true }),
    });
  });

  // Bilder mit leichtem Parallax-Effekt
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
    gsap.fromTo(el, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: el.parentElement, scrub: true } });
  });

  // Horizontaler Feature-Slider: wird beim Scrollen seitlich bewegt (nur Desktop)
  const mm = gsap.matchMedia();
  mm.add('(min-width: 861px)', () => {
    const rail = document.querySelector<HTMLElement>('[data-rail]');
    if (!rail) return;
    const section = rail.closest('section')!;
    const bar = document.querySelector<HTMLElement>('[data-rail-progress]');
    gsap.to(rail, {
      x: () => -(rail.scrollWidth - window.innerWidth + 48),
      ease: 'none',
      scrollTrigger: {
        trigger: section, start: 'top top', end: () => `+=${rail.scrollWidth - window.innerWidth}`, scrub: true, pin: true, invalidateOnRefresh: true,
        onUpdate: (self) => { if (bar) bar.style.transform = `scaleX(${self.progress})`; },
      },
    });
  });
}
