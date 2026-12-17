import { useEffect, useRef, useState } from 'react';

const BANGLA_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
const BANGLA_TO_ASCII = {
  '০': '0',
  '১': '1',
  '২': '2',
  '৩': '3',
  '৪': '4',
  '৫': '5',
  '৬': '6',
  '৭': '7',
  '৮': '8',
  '৯': '9',
};

function toBanglaNumber(num) {
  return num
    .toLocaleString('en-US')
    .replace(/\d/g, (digit) => BANGLA_DIGITS[Number(digit)]);
}

function parseStatValue(rawValue) {
  const hasBanglaDigit = /[০-৯]/.test(rawValue);
  const normalized = rawValue.replace(/[০-৯]/g, (ch) => BANGLA_TO_ASCII[ch] || ch);
  const match = normalized.match(/^([\d,]+)(.*)$/);
  if (!match || normalized.includes('/')) {
    return null;
  }
  const target = Number(match[1].replace(/,/g, ''));
  if (!Number.isFinite(target) || target <= 0) {
    return null;
  }
  return {
    target,
    suffix: match[2] || '',
    isBangla: hasBanglaDigit,
  };
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  once = true,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setVisible(false);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -36px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once, visible]);

  const hiddenTransform = {
    up: 'translate-y-6',
    down: '-translate-y-6',
    left: '-translate-x-6',
    right: 'translate-x-6',
    scale: 'scale-[0.96]',
  }[direction] || 'translate-y-6';

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:transition-none ${
        visible ? 'translate-x-0 translate-y-0 scale-100 opacity-100' : `${hiddenTransform} opacity-0`
      } ${className}`.trim()}
    >
      {children}
    </div>
  );
}

export function AnimatedStat({ value }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const parsed = parseStatValue(value);
    if (!parsed) return;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const node = ref.current;
    if (!node) return;

    let rafId = 0;
    let started = false;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || started) return;
        started = true;
        observer.disconnect();

        const duration = 900;
        const startTime = performance.now();

        const tick = (now) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(parsed.target * eased);
          const formatted = parsed.isBangla
            ? toBanglaNumber(current)
            : current.toLocaleString('en-US');
          setDisplay(`${formatted}${parsed.suffix}`);

          if (progress < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            setDisplay(value);
          }
        };

        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [value]);

  return <span ref={ref}>{display}</span>;
}
