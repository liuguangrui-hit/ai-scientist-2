// S8M1 local pose player. See ../../bake_motion.py for the binary layout.
// Each call obtains its values directly from the two adjacent samples.
// No dependence on elapsed time, seek order or the previous object transforms.
export async function loadMotion(gltf) {
  const response = await fetch(new URL('./motion.bin', import.meta.url));
  if (!response.ok) throw new Error('SALTIC-8 motion HTTP ' + response.status);
  const view = new DataView(await response.arrayBuffer());
  if (view.byteLength < 14 || view.getUint32(0) !== 0x53384d31) {
    throw new Error('Invalid SALTIC-8 motion file');
  }
  const frames = view.getUint16(4, true);
  const nodeCount = view.getUint16(6, true);
  const root = view.getUint16(8, true);
  const curves = view.getUint16(10, true);
  const bindings = view.getUint16(12, true);
  const {parser} = gltf;
  const source = parser.json?.nodes;
  if (frames !== 360 || curves > nodeCount * 10 || bindings > nodeCount * 3 ||
      (source && source.length !== nodeCount)) {
    throw new Error('SALTIC-8 motion does not match the model');
  }

  // Object names change under GLTFLoader sanitisation. Node indices do not.
  const objects = new Array(nodeCount);
  for (const [object, association] of parser.associations) {
    const i = association?.nodes;
    if (Number.isInteger(i) && object.position) objects[i] = object;
  }
  if (!objects[root]) throw new Error('SALTIC-8 root is missing');

  let at = 14;
  const maskBytes = Math.ceil(frames / 8);
  const tracks = [null]; // index 0 means the component is static
  for (let n = 0; n < curves; n++) {
    const mask = new Uint8Array(view.buffer, at, maskBytes);
    at += maskBytes;
    if (!(mask[0] & 1)) throw new Error('Missing SALTIC-8 initial sample');
    const track = new Float64Array(frames);
    let value = 0;
    for (let k = 0; k < frames; k++) {
      if (mask[k >> 3] & (1 << (k & 7))) {
        value = view.getInt32(at, true) / 1e9;
        at += 4;
      }
      track[k] = value;
    }
    tracks.push(track);
  }

  const vectors = [], rotations = [];
  const keys = ['translation', 'rotation', 'scale'];
  const fields = ['position', 'quaternion', 'scale'];
  for (let n = 0; n < bindings; n++) {
    const index = view.getUint16(at, true);
    const prop = view.getUint8(at + 2);
    at += 3;
    const target = objects[index]?.[fields[prop]];
    if (!target) throw new Error('Missing SALTIC-8 pose target ' + index);
    const base = source?.[index]?.[keys[prop]] ?? target.toArray();
    const width = prop === 1 ? 4 : 3;
    const data = new Float64Array(frames * width);
    for (let c = 0; c < width; c++) {
      const ref = view.getInt16(at, true);
      at += 2;
      const track = tracks[Math.abs(ref)], sign = ref < 0 ? -1 : 1;
      if (ref && !track) throw new Error('Invalid SALTIC-8 curve reference');
      for (let k = 0; k < frames; k++) {
        data[k * width + c] = ref ? track[k] * sign : base[c];
      }
    }
    if (prop === 1) rotations.push({target, data, end: target.clone()});
    else vectors.push({target, data});
  }
  if (at !== view.byteLength) throw new Error('Unexpected SALTIC-8 motion data');

  return function seek(frameNumber) {
    if (!Number.isFinite(frameNumber)) throw new TypeError('Expected a finite frame number');
    const time = Math.min(frames, Math.max(1, frameNumber)) - 1;
    const i = Math.floor(time), j = Math.min(i + 1, frames - 1), t = time - i;
    const u = i * 3, v = j * 3;
    for (const {target, data} of vectors) {
      target.set(data[u] + t * (data[v] - data[u]),
                 data[u + 1] + t * (data[v + 1] - data[u + 1]),
                 data[u + 2] + t * (data[v + 2] - data[u + 2]));
    }
    for (const {target, data, end} of rotations) {
      target.fromArray(data, 4 * i).normalize();
      if (t) target.slerp(end.fromArray(data, 4 * j).normalize(), t);
    }
    objects[root].position.x = 0;
  };
}
