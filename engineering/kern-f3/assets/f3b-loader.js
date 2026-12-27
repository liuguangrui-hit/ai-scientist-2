// Compact F3B2 binary mesh stream decoder (byte-planed ZigZag delta + Oct8 normals)
// Supports instant core build AND time-sliced per-mesh HD upgrades (< 8ms/frame).

export function parseF3B(buffer) {
  const bytes = new Uint8Array(buffer);
  const view = new DataView(buffer);
  if (bytes[0] !== 70 || bytes[1] !== 51 || bytes[2] !== 66 || bytes[3] !== 50) {
    throw new Error('Invalid F3B2 header');
  }
  const jsonLen = view.getUint32(4, true);
  const header = JSON.parse(new TextDecoder().decode(bytes.subarray(8, 8 + jsonLen)));
  const offsets = new Uint32Array(header.meshes.length);
  let cursor = 8 + jsonLen;
  for (let i = 0; i < header.meshes.length; i++) {
    offsets[i] = cursor;
    const m = header.meshes[i];
    const pb = m.pb || header.pb;
    const is8BitPos = pb <= 8;
    // pos: (is8BitPos ? 3*vc : 6*vc) + nor: 2*vc + idx: 2*ic
    cursor += (is8BitPos ? m.vc * 3 : m.vc * 6) + m.vc * 2 + m.ic * 2;
  }
  return { bytes, header, offsets };
}

export function decodeF3BMesh(T, parsed, index) {
  const { bytes, header, offsets } = parsed;
  const h = header.meshes[index];
  const { vc, ic, min, max } = h;
  const pb = h.pb || header.pb;
  const is8BitPos = pb <= 8;
  const invMax = 1 / ((1 << pb) - 1);
  const sx = (max[0] - min[0]) * invMax;
  const sy = (max[1] - min[1]) * invMax;
  const sz = (max[2] - min[2]) * invMax;

  let cur = offsets[index];
  const pos = new Float32Array(vc * 3);
  if (is8BitPos) {
    const pxOff = cur, pyOff = cur + vc, pzOff = cur + vc * 2;
    cur += vc * 3;
    let qx = 0, qy = 0, qz = 0;
    for (let k = 0; k < vc; k++) {
      qx = (qx + bytes[pxOff + k]) & 0xff;
      qy = (qy + bytes[pyOff + k]) & 0xff;
      qz = (qz + bytes[pzOff + k]) & 0xff;
      const o = k * 3;
      pos[o] = min[0] + qx * sx;
      pos[o + 1] = min[1] + qy * sy;
      pos[o + 2] = min[2] + qz * sz;
    }
  } else {
    const hiX = cur, hiY = cur + vc, hiZ = cur + vc * 2;
    cur += vc * 3;
    const loX = cur, loY = cur + vc, loZ = cur + vc * 2;
    cur += vc * 3;
    let qx = 0, qy = 0, qz = 0;
    for (let k = 0; k < vc; k++) {
      const ux = (bytes[hiX + k] << 8) | bytes[loX + k];
      const uy = (bytes[hiY + k] << 8) | bytes[loY + k];
      const uz = (bytes[hiZ + k] << 8) | bytes[loZ + k];
      qx += (ux >>> 1) ^ -(ux & 1);
      qy += (uy >>> 1) ^ -(uy & 1);
      qz += (uz >>> 1) ^ -(uz & 1);
      const o = k * 3;
      pos[o] = min[0] + qx * sx;
      pos[o + 1] = min[1] + qy * sy;
      pos[o + 2] = min[2] + qz * sz;
    }
  }

  // Decode Octahedral Int8 normals
  const nxOff = cur, nyOff = cur + vc;
  cur += vc * 2;
  const nor = new Float32Array(vc * 3);
  let oxAcc = 0, oyAcc = 0;
  for (let k = 0; k < vc; k++) {
    oxAcc = (oxAcc + bytes[nxOff + k]) & 0xff;
    oyAcc = (oyAcc + bytes[nyOff + k]) & 0xff;
    const ox = (oxAcc > 127 ? oxAcc - 256 : oxAcc) / 127;
    const oy = (oyAcc > 127 ? oyAcc - 256 : oyAcc) / 127;
    let nx = ox, ny = oy;
    const nz = 1 - Math.abs(ox) - Math.abs(oy);
    if (nz < 0) {
      nx = (1 - Math.abs(oy)) * (ox >= 0 ? 1 : -1);
      ny = (1 - Math.abs(ox)) * (oy >= 0 ? 1 : -1);
    }
    const inv = 1 / (Math.hypot(nx, ny, nz) || 1);
    const o = k * 3;
    nor[o] = nx * inv;
    nor[o + 1] = ny * inv;
    nor[o + 2] = nz * inv;
  }

  // Decode ZigZag delta indices
  const iHi = cur, iLo = cur + ic;
  const idx = new Uint16Array(ic);
  let iAcc = 0;
  for (let k = 0; k < ic; k++) {
    const u = (bytes[iHi + k] << 8) | bytes[iLo + k];
    iAcc += (u >>> 1) ^ -(u & 1);
    idx[k] = iAcc;
  }

  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new T.BufferAttribute(nor, 3));
  geo.setIndex(new T.BufferAttribute(idx, 1));
  // Pre-seed bounding box & sphere directly from header (zero CPU scan!)
  geo.boundingBox = new T.Box3(
    new T.Vector3(min[0], min[1], min[2]),
    new T.Vector3(max[0], max[1], max[2])
  );
  const c = new T.Vector3((min[0] + max[0]) * 0.5, (min[1] + max[1]) * 0.5, (min[2] + max[2]) * 0.5);
  const r = Math.hypot(max[0] - min[0], max[1] - min[1], max[2] - min[2]) * 0.5;
  geo.boundingSphere = new T.Sphere(c, r);
  return geo;
}
