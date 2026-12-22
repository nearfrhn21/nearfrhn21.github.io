import { useEffect, useMemo, useRef, useState } from 'react';

interface RulerState {
  scrollX: number;
  scrollY: number;
  viewportW: number;
  viewportH: number;
  zoom: number;
}

function getStepForZoom(zoom: number): { major: number; minor: number } {
  if (zoom >= 2.2) return { major: 20, minor: 5 };
  if (zoom >= 1.45) return { major: 25, minor: 5 };
  if (zoom >= 0.72) return { major: 50, minor: 25 };
  if (zoom >= 0.42) return { major: 100, minor: 50 };
  return { major: 200, minor: 100 };
}

function getInitialBaseDpr(): number {
  if (typeof window === 'undefined') return 1;
  const dpr = window.devicePixelRatio || 1;
  // Snap standard integer retina/non-retina baselines so initial 100% zoom = 1.0
  return dpr >= 1.5 ? Math.round(dpr) : 1;
}

export function Rulers() {
  const baseDprRef = useRef<number>(getInitialBaseDpr());

  const [state, setState] = useState<RulerState>(() => {
    if (typeof window === 'undefined') {
      return { scrollX: 0, scrollY: 0, viewportW: 1440, viewportH: 1024, zoom: 1 };
    }
    const vv = window.visualViewport;
    const dprZoom = (window.devicePixelRatio || 1) / baseDprRef.current;
    const pinchScale = vv?.scale ?? 1;
    return {
      scrollX: window.scrollX + (vv?.offsetLeft ?? 0),
      scrollY: window.scrollY + (vv?.offsetTop ?? 0),
      viewportW: window.innerWidth,
      viewportH: window.innerHeight,
      zoom: Number((dprZoom * pinchScale).toFixed(3)),
    };
  });

  useEffect(() => {
    let rafId = 0;

    const sync = () => {
      rafId = 0;
      const vv = window.visualViewport;
      const dprZoom = (window.devicePixelRatio || 1) / baseDprRef.current;
      const pinchScale = vv?.scale ?? 1;
      const nextZoom = Number((dprZoom * pinchScale).toFixed(3));
      const nextScrollX = Math.max(0, Math.round(window.scrollX + (vv?.offsetLeft ?? 0)));
      const nextScrollY = Math.max(0, Math.round(window.scrollY + (vv?.offsetTop ?? 0)));
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;

      setState((prev) => {
        if (
          prev.scrollX === nextScrollX &&
          prev.scrollY === nextScrollY &&
          prev.viewportW === nextW &&
          prev.viewportH === nextH &&
          prev.zoom === nextZoom
        ) {
          return prev;
        }
        return {
          scrollX: nextScrollX,
          scrollY: nextScrollY,
          viewportW: nextW,
          viewportH: nextH,
          zoom: nextZoom,
        };
      });
    };

    const scheduleSync = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(sync);
    };

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });
    window.visualViewport?.addEventListener('resize', scheduleSync, { passive: true });
    window.visualViewport?.addEventListener('scroll', scheduleSync, { passive: true });

    // Watch devicePixelRatio changes (browser Cmd+/Cmd- zoom)
    let mq: MediaQueryList | null = null;
    const attachDprListener = () => {
      mq?.removeEventListener('change', handleDprChange);
      mq = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
      mq.addEventListener('change', handleDprChange);
    };
    const handleDprChange = () => {
      scheduleSync();
      attachDprListener();
    };
    attachDprListener();

    sync();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
      window.visualViewport?.removeEventListener('resize', scheduleSync);
      window.visualViewport?.removeEventListener('scroll', scheduleSync);
      mq?.removeEventListener('change', handleDprChange);
    };
  }, []);

  const { major, minor } = useMemo(() => getStepForZoom(state.zoom), [state.zoom]);

  // Compute visible horizontal ticks & labels
  const topMarks = useMemo(() => {
    const start = Math.max(minor, Math.floor((state.scrollX + 24) / minor) * minor);
    const end = state.scrollX + state.viewportW + major;
    const ticks: { pos: number; value: number; isMajor: boolean }[] = [];
    for (let v = start; v <= end; v += minor) {
      const screenPos = v - state.scrollX;
      if (screenPos < 24) continue;
      ticks.push({ pos: screenPos, value: v, isMajor: v % major === 0 });
    }
    return ticks;
  }, [state.scrollX, state.viewportW, major, minor]);

  // Compute visible vertical ticks & labels
  const leftMarks = useMemo(() => {
    const start = Math.max(minor, Math.floor((state.scrollY + 24) / minor) * minor);
    const end = state.scrollY + state.viewportH + major;
    const ticks: { pos: number; value: number; isMajor: boolean }[] = [];
    for (let v = start; v <= end; v += minor) {
      const screenPos = v - state.scrollY - 24;
      if (screenPos < 0) continue;
      ticks.push({ pos: screenPos, value: v, isMajor: v % major === 0 });
    }
    return ticks;
  }, [state.scrollY, state.viewportH, major, minor]);

  const zoomPercent = Math.round(state.zoom * 100);

  return (
    <>
      <div className="ruler-top" aria-hidden="true" data-zoom={zoomPercent}>
        {topMarks.map((mark) => (
          <div key={mark.value}>
            <div
              className={mark.isMajor ? 'ruler-tick ruler-tick--major' : 'ruler-tick'}
              style={{ left: `${mark.pos - 0.5}px` }}
            />
            {mark.isMajor && (
              <span className="ruler-top-label" style={{ left: `${mark.pos - 0.5}px` }}>
                {mark.value}
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="ruler-left" aria-hidden="true" data-zoom={zoomPercent}>
        {leftMarks.map((mark) => (
          <div key={mark.value}>
            <div
              className={
                mark.isMajor
                  ? 'ruler-tick-horizontal ruler-tick-horizontal--major'
                  : 'ruler-tick-horizontal'
              }
              style={{ top: `${mark.pos}px` }}
            />
            {mark.isMajor && (
              <span className="ruler-left-label" style={{ top: `${mark.pos}px` }}>
                {mark.value}
              </span>
            )}
          </div>
        ))}
      </div>

      <div
        className="ruler-edge"
        aria-hidden="true"
        title={`Zoom: ${zoomPercent}%`}
      />
    </>
  );
}
