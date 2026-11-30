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

  // Überschriften: Wort für Wort aus einer Maske heraus. Der Text bleibt als aria-label vollständig lesbar.
  // Nur Überschriften aus reinem Text und Zeilenumbrüchen werden zerlegt, Links und Auszeichnungen bleiben unberührt.
  const splitHeading = (el: HTMLElement) => {
    const nodes = [...el.childNodes];
    if (!nodes.every((n) => n.nodeType === 3 || (n as Element).tagName === 'BR')) return null;
    el.setAttribute('aria-label', el.textContent!.replace(/\s+/g, ' ').trim());
    const frag = document.createDocumentFragment();
    nodes.forEach((n) => {
      if (n.nodeType !== 3) { frag.append(n); return; }
      n.textContent!.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.append(' '); return; }
        const mask = document.createElement('span'); mask.className = 'sw'; mask.setAttribute('aria-hidden', 'true');
        const inner = document.createElement('span'); inner.className = 'sw-i'; inner.textContent = part;
        mask.append(inner); frag.append(mask);
      });
    });
    el.replaceChildren(frag);
    el.dataset.split = '';
    gsap.set(el, { opacity: 1, y: 0 });
    return el.querySelectorAll<HTMLElement>('.sw-i');
  };
  gsap.utils.toArray<HTMLElement>('h2[data-reveal], .block-head h2').forEach((el) => {
    const words = splitHeading(el);
    if (!words) return;
    gsap.fromTo(words, { yPercent: 115 }, { yPercent: 0, duration: 0.95, ease: 'expo.out', stagger: 0.045, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });

  // Seitenkopf der Unterseiten: Überschrift zuerst, dann Überzeile, Einleitung und Buttons
  const pageHero = document.querySelector<HTMLElement>('.page-hero');
  if (pageHero) {
    const h1 = pageHero.querySelector<HTMLElement>('h1');
    const words = h1 && splitHeading(h1);
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    if (words) tl.fromTo(words, { yPercent: 115 }, { yPercent: 0, duration: 1.1, stagger: 0.05 }, 0.05);
    tl.from(pageHero.querySelectorAll('.crumbs, .eyebrow, .lead, .hero-actions'), { opacity: 0, y: 18, duration: 0.9, stagger: 0.07 }, 0.25);
  }

  // Einblenden einzelner Elemente bzw. gestaffelt in Gruppen
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    if ('split' in el.dataset) return;
    gsap.to(el, {
      opacity: 1, y: 0, duration: 1.1, ease: 'expo.out',
      delay: Number(el.dataset.delay || 0),
      scrollTrigger: { trigger: el, start: 'top 88%' },
    });
  });

  // Bilder: werden von oben nach unten enthüllt, das Bild darin rückt dabei leicht zurecht
  gsap.utils.toArray<HTMLElement>('figure.media').forEach((fig) => {
    if (fig.closest('[data-stagger], [data-reveal], [data-hero], [data-tour], [data-rail], .panel, .stack, .mcard, .config')) return;
    gsap.fromTo(fig, { clipPath: 'inset(0 0 100% 0)' }, {
      clipPath: 'inset(0 0 0% 0)', duration: 1.3, ease: 'expo.out', clearProps: 'clipPath',
      scrollTrigger: { trigger: fig, start: 'top 85%', once: true },
    });
    const img = fig.querySelector('img');
    if (img) gsap.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: fig, start: 'top 85%', once: true } });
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
    gsap.fromTo('[data-hero-media]', { scale: 1.06 }, { scale: 1.16, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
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

  // Zahlen-Effekt: Ziffern rollen beim ersten Sichtbarwerden von 0 auf ihren Wert.
  // Der eigentliche Text bleibt für Screenreader erhalten, danach wird alles wieder zu normalem Text.
  gsap.utils.toArray<HTMLElement>('[data-odo]').forEach((el) => {
    const text = el.textContent!.trim();
    if (!/\d/.test(text)) return;
    const esc = (c: string) => c.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const html = [...text].map((c) => {
      if (!/\d/.test(c)) return `<span class="odo-s">${esc(c)}</span>`;
      const seq = [...Array(10).keys(), ...Array(Number(c) + 1).keys()];
      return `<span class="odo-m"><span class="odo-r" data-n="${seq.length}">${seq.map((d) => `<span>${d}</span>`).join('')}</span></span>`;
    }).join('');
    el.innerHTML = `<span class="odo-sr">${esc(text)}</span><span class="odo" aria-hidden="true">${html}</span>`;
    const rollers = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('.odo-r')).reverse();
    gsap.to(rollers, {
      yPercent: (_i, r: HTMLElement) => -100 * (Number(r.dataset.n) - 1) / Number(r.dataset.n),
      duration: Number(el.dataset.odoDuration || 1.6), ease: 'power3.out', stagger: 0.06,
      scrollTrigger: { trigger: el.closest('[data-odo-group]') || el, start: 'top 85%', once: true },
      onComplete: () => { el.textContent = text; },
    });
  });

  // Route: Die Linie wird von oben nach unten freigelegt, gekoppelt an die Scrollposition.
  gsap.utils.toArray<HTMLElement>('[data-route]').forEach((wrap) => {
    gsap.fromTo(wrap.querySelectorAll('.route-line'), { clipPath: 'inset(0 0 100% 0)' }, {
      clipPath: 'inset(0 0 0% 0)', ease: 'none',
      scrollTrigger: { trigger: wrap, start: 'top 60%', end: 'bottom 60%', scrub: true, invalidateOnRefresh: true },
    });
  });

  // Footer: gleitet am Desktop von oben herein und wird dabei heller.
  // Am Handy ist der Footer höher als der Bildschirm, dort würde der Effekt
  // die Links lange verdecken und abdunkeln. Deshalb steht er dort ruhig,
  // nur der Schriftzug kommt einmal sanft herein.
  const footer = document.querySelector<HTMLElement>('[data-footer]');
  if (footer) {
    const fm = gsap.matchMedia();
    fm.add('(min-width: 861px) and (hover: hover) and (pointer: fine)', () => {
      const st = { trigger: footer, start: 'clamp(top bottom)', end: 'clamp(bottom bottom)', scrub: true };
      gsap.fromTo('[data-footer-inner]', { yPercent: -25 }, { yPercent: 0, ease: 'none', scrollTrigger: st });
      gsap.fromTo('[data-footer-shade]', { opacity: 0.6 }, { opacity: 0, ease: 'none', scrollTrigger: st });
    });
    fm.add('(max-width: 860px), (hover: none), (pointer: coarse)', () => {
      const mark = footer.querySelector('.wordmark');
      if (mark) {
        gsap.from(mark, {
          y: 24, opacity: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: mark, start: 'top 95%', once: true },
        });
      }
    });
  }

  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const tag = document.createElement('div');
    tag.className = 'cursor-tag'; tag.setAttribute('aria-hidden', 'true'); tag.textContent = 'Ansehen';
    document.body.append(tag);
    const toX = gsap.quickTo(tag, 'x', { duration: 0.45, ease: 'power3.out' });
    const toY = gsap.quickTo(tag, 'y', { duration: 0.45, ease: 'power3.out' });
    let shown = false;
    const show = (on: boolean) => { if (on !== shown) { shown = on; tag.classList.toggle('is-on', on); } };
    window.addEventListener('pointermove', (e) => {
      toX(e.clientX); toY(e.clientY);
      show(!!(e.target as Element).closest?.('a.mcard, a.tile'));
    }, { passive: true });
    window.addEventListener('scroll', () => show(false), { passive: true });
    document.addEventListener('pointerleave', () => show(false));
    window.addEventListener('blur', () => show(false));

    const heroMedia = document.querySelector<HTMLElement>('[data-hero-media]');
    if (heroMedia && hero) {
      const mx = gsap.quickTo(heroMedia, 'x', { duration: 1.2, ease: 'power3.out' });
      const my = gsap.quickTo(heroMedia, 'y', { duration: 1.2, ease: 'power3.out' });
      hero.addEventListener('pointermove', (e) => {
        const ev = e as PointerEvent;
        mx((ev.clientX / window.innerWidth - 0.5) * -24); my((ev.clientY / window.innerHeight - 0.5) * -16);
      }, { passive: true });
      hero.addEventListener('pointerleave', () => { mx(0); my(0); });
    }
  }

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
