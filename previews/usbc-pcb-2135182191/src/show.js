// The film: 1682 frames at 30 per second, measured from the post.
export const FPS = 30, LAST = 1681, RUN0 = 157, RUN1 = 1420;
export const smooth = u => { u = u < 0 ? 0 : u > 1 ? 1 : u; return u * u * (3 - 2 * u); };
export const AZ = 22, TILT = 47;
const mirror = f => f > LAST / 2 ? LAST - f : f;

// opening move: board turns from the oblique view to straight above in 63 frames; the end mirrors it
export function camera(f) { const e = smooth(mirror(f) / 63); return { az: AZ * (1 - e), tilt: TILT * (1 - e) }; }

// scale rule of the post: the outline keeps its drawn width of 464 while it turns
// height a board then takes on the page, in units of the post; up: how far its parts are lifted, mm
export function tall(az, tilt, up = 0) { const a = az * Math.PI / 180, t = tilt * Math.PI / 180; return fit(az, tilt) * ((100 * Math.abs(Math.cos(a)) + 80 * Math.abs(Math.sin(a))) * Math.abs(Math.cos(t)) + (12 + up) * Math.abs(Math.sin(t))); }
export function fit(az, tilt) { const a = Math.abs(az) * Math.PI / 180, c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)); return 5.8 * 80 / (80 * c + 100 * s); }

// weights of [board with parts, bare board, routing drawing]
export function weights(f) {
  const g = mirror(f); if (g >= 113) return [0, 0, 1];
  const a = 1 - smooth((g - 63) / 32.3), c = smooth((g - 66.9) / 45.4);
  return [(1 - c) * a, (1 - c) * (1 - a), c];
}

// the board fades in over the code panel within three frames
export const appear = (side, f) => running(f) ? Math.max(0, Math.min(1, (secs(f) - (side ? 1995 : 786)) / 30)) : 1;
export const running = f => f >= RUN0 && f < RUN1;
// seconds of the run at a frame, 300 for each second of film; rounded down like the post does
export const secs = f => Math.floor((Math.max(RUN0, Math.min(RUN1, Math.floor(f))) - RUN0) / FPS * 300);
export function clock(f) { const s = secs(f), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, q = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${q}` : `${m}:${q}`; }

export const DONE = { left: 370, right: 1420 };
export const CAP = {"left": [[157, "Reading the chip datasheets"], [183, "Writing the circuit as Python"], [212, "Writing its own router in C++"], [262, "Redrawing the USB-C fanouts"], [291, "Adding copper|areas for power"], [308, "Checking the fast|pairs' lengths"], [330, "Exporting the Gerbers"], [347, "Checking the copper|under the fast pairs"], [370, ""], [1420, ""]], "right": [[157, "Fetching and|reading datasheets"], [188, "Choosing parts|that are in stock"], [220, "Sizing the fast pairs for 90 Ω"], [248, "Writing the|schematic as Python"], [307, "Reading its own|circuit, net by net"], [346, "Placing the parts"], [378, "Writing a router|for the fast pairs"], [413, "Drawing the power copper"], [458, "Fixing its spacing errors"], [548, "Trying the Freerouting|autorouter"], [652, "Reworking the board,|then trying again"], [809, "Gives up on it, writes|its own router"], [884, "Swapping chip pins|to untangle routes"], [961, "First full set of|routes, then a redo"], [1009, "Straightening and|widening the tracks"], [1211, "Calculating its power losses"], [1271, "Checking the copper|under the fast pairs"], [1384, "Fixing labels and|connector pads"], [1420, ""]]};
export function caption(side, f) { let t = ''; for (const [a, s] of CAP[side]) { if (f >= a) t = s; else break; } return t; }
