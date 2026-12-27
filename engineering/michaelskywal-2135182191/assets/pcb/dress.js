// Gives both boards their parts, baked light and materials.
import { load } from './pack.js';
import { expand, mesh } from './parts.js';
import { picture, faces, tones } from './light.js';

// first the requests, later the meshes, so that nothing waits in line
export const light = () => ['a', 'o']['map'](k => [load(`data/${k}.bin`), picture(`data/${k}.webp`)]);
export async function dress(film, lib, lights) {
  const gl = film.gl; await Promise.all(lights['map'](async ([l, m], i) => { const q = film.scene.boards[i], [v, im] = await Promise.all([l, m]); q.mesh = mesh(gl, expand(lib, 'ao'[i], v.li, v.gain)); q.light = faces(gl, im); q.tone = tones(gl, v.tone); }));
}
// light of the board faces for parts that stand on the board, only needed once somebody takes the boards in hand
export const seated = film => Promise.all(['a', 'o']['map']((k, i) => film.scene.boards[i].seated || picture(`data/${k}s.webp`).then(im => { const b = film.scene.boards[i]; b.seated = b.seated || faces(film.gl, im); })));
