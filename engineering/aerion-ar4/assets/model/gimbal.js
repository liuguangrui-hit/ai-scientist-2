// AR-4 camera, in mm. Origin on the underside of the slide, optical axis +Z.
// The crossbar rolls on the small fore/aft trunnion under the pan bearing.
import * as T from '../vendor/three.module.js';

export function cameraRig(parent) {
  const tau = 2 * Math.PI;
  function material(name, color, roughness, metalness, envMapIntensity = .65, glow = 0) {
    const m = new T.MeshStandardMaterial({color, roughness, metalness, envMapIntensity});
    m.name = 'Camera / ' + name;
    if (glow) { m.emissive.copy(m.color); m.emissiveIntensity = glow; }
    return m;
  }
  const shell = material('Satin graphite', 0x303034, .34, .31);
  const yoke = material('Hard anodized bracket', 0x222225, .42, .47);
  const side = material('Servo case', 0x2c2d30, .44, .34);
  const seal = material('Elastomer', 0x131319, .72, .03);
  const steel = material('Brushed alloy', 0xabadb1, .32, .73);
  const gun = material('Titanium', 0x616269, .34, .71);
  const orange = material('Vermilion bezel', 0xff532b, .36, .10, .5, .08);
  const baffle = material('Flocked barrel', 0x101015, .74, .05, .32);
  const glass = material('AR coated front element', 0x05050c, .095, .76, .10);
  const iris = material('Entrance pupil', 0x020206, .21, .45, .12);
  const catchlight = material('Softbox reflection', 0xf3f7ff, .2, .05, .14, 1.32);
  const glint = material('Bounce reflection', 0x777989, .25, .25, .2, .49);

  function group(p, name, x, y, z) {
    const g = new T.Group();
    g.name = name;
    g.position.set(x, y, z);
    p.add(g);
    return g;
  }
  function mesh(p, name, geo, m, x, y, z) {
    const obj = new T.Mesh(geo, m);
    obj.name = name;
    obj.position.set(x, y, z);
    obj.castShadow = obj.receiveShadow = m !== catchlight && m !== glint;
    p.add(obj);
    return obj;
  }
  // Rounded solid. The centre cell across each face remains planar irrespective
  // of the dimensions, preserving a precise, constant-radius edge at all scales.
  function block(p, name, m, x, y, z, sx, sy, sz, radius, steps = 2) {
    const n = steps * 2 + 1;
    const g = new T.BoxGeometry(2, 2, 2, n, n, n);
    const a = g.attributes.position, b = g.attributes.normal;
    const v = new T.Vector3(), w = new T.Vector3();
    const ramp = u => Math.sign(u) * Math.max(0, Math.abs(u) - 1/n);
    for (let i = 0; i < a.count; ++i) {
      v.fromBufferAttribute(a, i);
      w.set(ramp(v.x), ramp(v.y), ramp(v.z)).normalize();
      b.setXYZ(i, w.x, w.y, w.z);
      a.setXYZ(i, Math.sign(v.x)*(sx/2-radius) + radius*w.x,
                  Math.sign(v.y)*(sy/2-radius) + radius*w.y,
                  Math.sign(v.z)*(sz/2-radius) + radius*w.z);
    }
    return mesh(p, name, g, m, x, y, z);
  }
  function disk(p, name, m, axis, x, y, z, r, depth, sides = 48) {
    const o = mesh(p, name, new T.CylinderGeometry(r,r,depth,sides), m, x,y,z);
    if (axis === 'x') o.rotation.z = -Math.PI/2;
    if (axis === 'z') o.rotation.x = Math.PI/2;
    return o;
  }
  // Profiles run counter-clockwise around the material, in (radius, depth).
  // Keep the barrel bore open all the way to the recessed optical stack.
  function ring(p, name, m, points, sides = 80) {
    const line = [...points, points[0]].map(([r,z]) => new T.Vector2(r,z));
    const g = new T.LatheGeometry(line, sides);
    g.rotateX(Math.PI/2);
    return mesh(p, name, g, m, 0,0,0);
  }
  function collar(p, name, m, inner, outer, back, front, bevel) {
    const a = inner, b = outer, c = back, d = front, e = bevel;
    return ring(p, name, m, [[b,c+e],[b,d-e],[b-e,d],[a+e,d],
      [a,d-e],[a,c+e],[a+e,c],[b-e,c]]);
  }

  const base = group(parent, 'Camera · isolation plate', 0,0,0);
  block(base,'Vibration pad',seal, 0,-.37,0, 18.8,.74,16.2,.32);
  block(base,'Quick-release shoe',yoke, 0,-1.98,0, 20.1,2.48,17.1,.83);
  for (const x of [-7.6,7.6]) for (const z of [-6.1,6.1]) {
    disk(base,'Damping insert',seal,'y',x,-3.36,z,1.31,.28,24);
    disk(base,'Shoe fixing',gun,'y',x,-3.56,z,.82,.22,18);
    disk(base,'Shoe socket',seal,'y',x,-3.69,z,.38,.05,6);
  }
  disk(base,'Pan stator',side,'y',0,-4.48,0,6.06,2.52);
  disk(base,'Pan bearing',steel,'y',0,-6.22,0,6.44,.96);
  const yaw = group(parent,'Gimbal • YAW · Y',0,-6.7,0);
  disk(yaw,'Pan rotor',yoke,'y',0,-.56,0,5.86,1.12);
  // A trunnion on the aft side allows the yoke to bank independently.
  block(yaw,'Roll carrier',yoke,0,-2.04,-3.3,5.1,3.07,2.18,.5);
  disk(yaw,'Roll motor',side,'z',0,-3.65,-3.54,3.19,2.66);
  disk(yaw,'Roll rear cap',gun,'z',0,-3.65,-5.01,2.49,.28);
  disk(yaw,'Roll spindle',steel,'z',0,-3.65,-2.01,1.66,.4);
  const roll = group(yaw,'Gimbal • ROLL · Z',0,-3.65,0);
  block(roll,'Suspension crossbar',yoke,0,0,0, 42,2.84,3.62,.62,3);
  const pitch = group(roll,'Gimbal • PITCH · X',0,-18.65,0);
  for (const sign of [-1,1]) {
    const arm = group(roll,sign<0?'Port pitch drive':'Starboard pitch drive',0,-18.65,0);
    block(arm,'Yoke leg',yoke,sign*19.82,13.44,0,1.94,9.9,3.05,.39);
    disk(arm,'Inner isolator',seal,'x',sign*17.03,0,0,6.68,.46);
    disk(arm,'Pitch motor can',side,'x',sign*19.82,0,0,8.65,5.12,64);
    disk(arm,'End cap seam',seal,'x',sign*22.47,0,0,8.36,.18);
    disk(arm,'Motor end bell',yoke,'x',sign*22.73,0,0,8.17,.34);
    disk(arm,'Machined bearing cover',steel,'x',sign*23.14,0,0,5.38,.48);
    disk(arm,'Spindle recess',seal,'x',sign*23.44,0,0,2.11,.12);
    disk(arm,'Spindle bolt',gun,'x',sign*23.56,0,0,1.47,.12);
    disk(arm,'Spindle socket',yoke,'x',sign*23.645,0,0,.8,.05,6);
    for (let i=0;i<4;i++) {
      const a = i*tau/4 + Math.PI/4, y = 4.12*Math.sin(a), z = 4.12*Math.cos(a);
      disk(arm,'Pitch bearing fixing',gun,'x',sign*23.455,y,z,.58,.15,16);
      disk(arm,'Bearing socket',seal,'x',sign*23.555,y,z,.307,.05,6);
    }
  }

  // The rear shell can be removed from the camera without moving the optics.
  block(pitch,'Imager chassis',shell,0,0,0,33.6,25.15,20.2,3.87,5);
  block(pitch,'Back gasket',seal,0,0,-10.14,26.1,17.57,.4,.19);
  block(pitch,'Rear service plate',side,0,0,-10.51,25.55,17.05,.48,.215);
  for (const x of [-11.13,11.13]) for (const y of [-7,7]) {
    disk(pitch,'Rear cover screw',gun,'z',x,y,-10.83,.77,.16,18);
    disk(pitch,'Rear socket',seal,'z',x,y,-10.93,.39,.04,6);
  }
  for (let i=-3; i<=3; ++i)
    block(pitch,'Heat vent',seal,i*2.54,0,-10.81,1.25,9.2,.12,.055,1);

  const lens = group(pitch,'Optics · 26 mm barrel',0,0,0);
  collar(lens,'Lens mount',yoke,8.0,11.84,10.1,10.86,.16);
  collar(lens,'Machined seat',steel,8.0,12.29,10.86,11.39,.105);
  collar(lens,'Lens hood',side,10.0,12.66,11.39,14.66,.29);
  collar(lens,'Filter shoulder',gun,10.15,12.83,14.66,14.99,.08);
  collar(lens,'Orange locating ring',orange,11.55,12.99,14.99,15.76,.13);
  ring(lens,'Black bevel',yoke,[[11.54,15.03],[11.54,15.61],[11.41,15.74],
        [10.51,15.74],[10.39,15.63],[9.86,15.07],[9.83,14.68],[10.15,14.68]]);
  ring(lens,'Light trap',baffle,[[10,11.39],[10,14.69],[9.77,15.02],
        [9.11,14.81],[8.12,14.1],[7.87,13.74],[7.87,11.39]]);
  collar(lens,'Front cell',shell,7.59,7.86,11.39,13.64,.07);
  disk(lens,'Entrance pupil',iris,'z',0,0,10.75,7.92,1.3,64);
  // Crown and base have independent curvatures so that the glass stays clear
  // of the entrance pupil. A shallow rear hemisphere closes the optical cell.
  const blank = new T.SphereGeometry(1,72,32);
  const pos = blank.attributes.position, normals = blank.attributes.normal;
  const v = new T.Vector3();
  for (let i=0;i<pos.count;i++) {
    const x=pos.getX(i), y=pos.getY(i), z=pos.getZ(i), dz = z<0 ? .84 : 2.47;
    pos.setXYZ(i,x*7.57,y*7.57,z*dz);
    v.set(x/7.57,y/7.57,z/dz).normalize();
    normals.setXYZ(i,v.x,v.y,v.z);
  }
  mesh(lens,'Convex objective',blank,glass,0,0,12.28);
  const crown = r => 12.28 + 2.47*Math.sqrt(1-(r/7.57)**2);
  function reflection(name,m,r,start,sweep,w) {
    // Bend an ellipsoid along the crown to leave a watertight tapered glint.
    const g = new T.SphereGeometry(1,12,24);
    const pt = g.attributes.position;
    for (let i=0;i<pt.count;i++) {
      const angle = (pt.getY(i)+1)*sweep*.5, radius = r+w*pt.getX(i);
      pt.setXYZ(i,radius*Math.cos(angle),radius*Math.sin(angle),
        crown(radius)-crown(r)+w*pt.getZ(i));
    }
    g.computeVertexNormals();
    const o = mesh(lens,name,g,m,0,0,crown(r)+.045);
    o.rotation.z = start;
  }
  reflection('Softbox arc',catchlight,6.51,.428,.821,.174);
  reflection('Lower bounce',glint,4.71,3.77,.48,.103);
  for (const [x,y,r,m] of [[3.06,2.74,.648,catchlight],[-4.08,-2.27,.25,glint]]) {
    const o=mesh(lens,'Lens catchlight',new T.SphereGeometry(r,16,10),m,x,y,crown(Math.hypot(x,y))+.06);
    o.scale.z=.48;
  }
  return {yaw,pitch,roll};
}

