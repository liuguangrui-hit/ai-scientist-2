// Mouse, touch, wheel and keys on the boards.
export function input(el, on) {
  const P = new Map(); let moved = 0, last = null, t0 = 0, tap = null, vel = [0, 0], tv = 0, pinch = null, hold = 0;
  const two = () => { const [a, b] = [...P.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y), a: Math.atan2(b.y - a.y, b.x - a.x) }; };
  el.addEventListener('pointerdown', e => {
    if (e.button > 2) return; try { el.setPointerCapture(e.pointerId); } catch (_) { /* pointer already gone */ }
    P.set(e.pointerId, { x: e.clientX, y: e.clientY, b: e.button, shift: e.shiftKey || e.ctrlKey || e.metaKey });
    if (P.size === 1) { moved = 0; t0 = e.timeStamp; vel = [0, 0]; last = [e.clientX, e.clientY]; hold = 0; } else { moved = 99; pinch = two(); hold = 1; }
    on.down && on.down(e.clientX, e.clientY);
  });
  el.addEventListener('pointermove', e => {
    const p = P.get(e.pointerId); if (!p) { if (e.pointerType === 'mouse') on.hover(e.clientX, e.clientY); return; }
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (P.size === 1) {
      if (hold) return; moved = Math.max(moved, Math.hypot(p.x - last[0], p.y - last[1]) * (e.pointerType === 'mouse' ? 1 : .5)); if (moved < 5) return;
      if (p.b === 2 || p.b === 1 || p.shift) on.pan(dx, dy, p.x, p.y);
      else { on.turn(dx, dy); const dt = Math.max(4, e.timeStamp - tv), k = Math.min(1, dt / 40); vel[0] += (dx / dt - vel[0]) * k; vel[1] += (dy / dt - vel[1]) * k; tv = e.timeStamp; }
    } else if (P.size === 2) { const q = two(); on.pan(q.x - pinch.x, q.y - pinch.y, q.x, q.y); if (pinch.d > 8) on.zoom(q.d / pinch.d, q.x, q.y); let a = q.a - pinch.a; a = Math.atan2(Math.sin(a), Math.cos(a)); on.twist && on.twist(a * 180 / Math.PI); pinch = q; }
  });
  const up = e => {
    const p = P.get(e.pointerId); if (!p) return; P.delete(e.pointerId);
    if (P.size) { pinch = P.size === 2 ? two() : null; hold = 1; return; }
    if (moved < 5 && e.type === 'pointerup' && p.b === 0) {
      const now = e.timeStamp; if (now - t0 > 600) return;
      if (tap && now - tap.t < 340 && Math.hypot(tap.x - p.x, tap.y - p.y) < 26) { tap = null; on.twice(p.x, p.y); } else { tap = { t: now, x: p.x, y: p.y }; on.tap(p.x, p.y, e.pointerType); }
    } else if (!hold && p.b === 0 && !p.shift && e.timeStamp - tv < 60) on.fling(vel[0], vel[1]);
    on.up && on.up();
  };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('pointerleave', e => { if (!P.size && e.pointerType === 'mouse') on.hover(null); });      // a finger that lifts leaves too, its label stays
  document.addEventListener('contextmenu', e => { if (!e.target.closest || !e.target.closest('a')) e.preventDefault(); });
  el.addEventListener('wheel', e => { e.preventDefault(); const u = e.deltaMode === 1 ? 30 : e.deltaMode === 2 ? 300 : 1; const d = Math.max(-160, Math.min(160, e.deltaY * u)); on.zoom(Math.exp(-(e.ctrlKey ? Math.max(-.3, Math.min(.3, d * .012)) : d * .0022)), e.clientX, e.clientY); }, { passive: false });
  let wide = 1; for (const t of ['gesturestart', 'gesturechange']) document.addEventListener(t, e => { e.preventDefault(); if (t === 'gesturechange' && !P.size && e.target === el) on.zoom(e.scale / wide, e.clientX, e.clientY); wide = e.scale; }, { passive: false });
}
