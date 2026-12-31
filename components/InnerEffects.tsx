'use client';
import { useEffect } from 'react';

export default function InnerEffects() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('.inner-page .reveal'));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.08 });
    items.forEach(item => { if (item.getBoundingClientRect().top < window.innerHeight) item.classList.add('is-visible'); else { item.classList.add('will-reveal'); observer.observe(item); } });
    return () => observer.disconnect();
  }, []);
  return null;
}
