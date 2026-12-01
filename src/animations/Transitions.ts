import gsap from 'gsap';
export const flash = (el: HTMLElement | null) => { if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; return gsap.fromTo(el, {opacity: 0.45}, {opacity: 0, duration: 1.4, ease: 'power2.out'}); };
export const reveal = (el: Element | null) => el && gsap.fromTo(el, {opacity: 0, y: 12}, {opacity: 1, y: 0, duration: 1, ease: 'power2.out'});
