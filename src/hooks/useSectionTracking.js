import { useEffect } from 'react';

const SECTION_IDS = [
  'inicio',
  'proyectos',
  'stack-tecnico',
  'sobre-mi',
  'contacto',
  'proceso-de-trabajo',
  'blog',
  'compromiso',
];

function pushToDataLayer(payload) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

export function trackEvent(event, params = {}) {
  pushToDataLayer({ event, ...params });
}

export default function useSectionTracking(enabled) {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const seen = new Set();
    const elements = SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id;
          if (entry.isIntersecting && !seen.has(id)) {
            seen.add(id);
            pushToDataLayer({ event: 'section_view', section: id });
          }
        });
      },
      { threshold: 0.4 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [enabled]);
}
