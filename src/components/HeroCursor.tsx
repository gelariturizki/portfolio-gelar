import { useEffect, useRef } from 'react';

interface HeroCursorProps {
  sectionRef: React.RefObject<HTMLElement | null>;
}

/**
 * Custom dot + trailing ring pointer restricted strictly to the hero section.
 * Disabled automatically on coarse-pointer (touch) devices and reduced motion.
 */
export function HeroCursor({ sectionRef }: HeroCursorProps) {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!section || !dot || !ring) return;

    const canHover = window.matchMedia?.('(pointer: fine) and (hover: hover)').matches;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reducedMotion) return;

    let visible = false;
    let hoveringInteractive = false;
    let pressed = false;
    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let currentScale = 1;
    let rafId = 0;

    const updateVisibility = (show: boolean) => {
      visible = show;
      const opacity = show ? '1' : '0';
      dot.style.opacity = opacity;
      ring.style.opacity = opacity;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = section.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;

      if (!visible) {
        ringX = targetX;
        ringY = targetY;
        updateVisibility(true);
      }

      const el = e.target as HTMLElement | null;
      hoveringInteractive = Boolean(
        el?.closest('a, button, canvas, [role="button"], input, select, textarea'),
      );
    };

    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = section.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      ringX = targetX;
      ringY = targetY;
      updateVisibility(true);
    };

    const onPointerLeave = () => {
      updateVisibility(false);
      hoveringInteractive = false;
      pressed = false;
    };

    const onPointerDown = () => {
      pressed = true;
    };

    const onPointerUp = () => {
      pressed = false;
    };

    section.addEventListener('pointermove', onPointerMove, { passive: true });
    section.addEventListener('pointerenter', onPointerEnter, { passive: true });
    section.addEventListener('pointerleave', onPointerLeave, { passive: true });
    section.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });

    let last = performance.now();
    const animate = () => {
      const now = performance.now();
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const lerpFactor = 1 - Math.exp(-14 * dt);
      ringX += (targetX - ringX) * lerpFactor;
      ringY += (targetY - ringY) * lerpFactor;

      const targetScale = pressed ? 0.78 : hoveringInteractive ? 1.52 : 1;
      currentScale += (targetScale - currentScale) * (1 - Math.exp(-16 * dt));

      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${pressed ? 1.35 : 1})`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${currentScale})`;
      ring.dataset.active = hoveringInteractive ? 'true' : 'false';

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      section.removeEventListener('pointermove', onPointerMove);
      section.removeEventListener('pointerenter', onPointerEnter);
      section.removeEventListener('pointerleave', onPointerLeave);
      section.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [sectionRef]);

  return (
    <div aria-hidden="true" className="no-print pointer-events-none absolute inset-0 z-30 overflow-hidden hidden md:block">
      <div
        ref={ringRef}
        className="absolute top-0 left-0 h-9 w-9 rounded-full border-[1.5px] border-navy/50 opacity-0 transition-[opacity,background-color,border-color] duration-150 data-[active=true]:border-coral data-[active=true]:bg-coral/10 dark:border-gold-light/65 dark:data-[active=true]:border-coral-light dark:data-[active=true]:bg-coral/15"
      />
      <div
        ref={dotRef}
        className="absolute top-0 left-0 h-2 w-2 rounded-full bg-coral opacity-0 transition-opacity duration-150"
      />
    </div>
  );
}
