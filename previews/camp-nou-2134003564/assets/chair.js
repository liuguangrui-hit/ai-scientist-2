import * as T from './three.module.js';

// Upholstered spectator chair. Dimensions in metres, front +Z, floor Y=0.
// All the vertices are in chair coordinates so the same parts can be instanced
// for a row of seats, or edited and exported separately in the detail view.
export function chair(crest) {
  const group = new T.Group();
  group.name = 'VIP · upholstered seat';
  const parts = [];
  function part(name, color, roughness, metalness = 0, extra = {}) {
    const mat = new T.MeshStandardMaterial({
      color, roughness, metalness, vertexColors: true, ...extra
    });
    mat.name = name;
    const b = { mat, pos: [], idx: [], uv: [], rgb: [] };
    parts.push(b);
    return b;
  }
  const shell = part('01 · Graphite rear shell', 0x161b28, .58);
  const blue = part('02 · Midnight blue bolsters', 0x263e65, .45);
  const red = part('03 · Garnet leather inserts', 0x9d293f, .46);
  const pad = part('04 · Head cushion', 0x263e65, .43);
  const piping = part('05 · Leather welts', 0x182942, .52);
  const rails = part('06 · Powder coated steel', 0x25272c, .46, .46);
  const resin = part('07 · Armrests and cup wells', 0x18191c, .52);
  const hardware = part('08 · Gunmetal fittings', 0x535558, .31, .68);
  const tau = 2 * Math.PI;
  function vertex(b, x, y, z, l = 1, u = 0, v = 0) {
    b.pos.push(x, y, z);
    b.rgb.push(l, l, l);
    b.uv.push(u, v);
    return b.pos.length / 3 - 1;
  }
  function link(b, a, c, n) {
    for (let j = 0; j < n; j++) {
      const k = (j + 1) % n;
      b.idx.push(a+j, c+j, a+k, a+k, c+j, c+k);
    }
  }
  const power = (q, p) => Math.sign(q) * Math.pow(Math.abs(q) < 1e-12 ? 0 : Math.abs(q), p);

  // The sections are [station, centreU, centreV, radiusU, radiusV, shade].
  // Their changing profiles give the rolls, undercuts and compressed edges.
  // Y sweeps up the back, X across the seat pan and Z along the armrests.
  function loft(b, rows, axis = 'Y', p = .5, n = 28, warp) {
    const start = b.pos.length / 3;
    for (let i = 0; i < rows.length; i++) {
      const [h, x, z, rx, rz, l = 1] = rows[i];
      for (let j = 0; j < n; j++) {
        const t = j * tau / n;
        const u = power(Math.cos(t), p), v = power(Math.sin(t), p);
        const a = x + rx*u, c = z + rz*v;
        const point = axis === 'X' ? [h, c, a] :
          axis === 'Z' ? [x-rx*u, c, h] : [a, h, c];
        if (warp) warp(point, u, v, h);
        vertex(b, ...point, l, j / n, i / (rows.length - 1));
      }
      if (i) link(b, start+(i-1)*n, start+i*n, n);
    }
    const end = start + (rows.length-1)*n;
    for (let j = 1; j < n-1; j++) {
      b.idx.push(start, start+j, start+j+1, end, end+j+1, end+j);
    }
  }

  // Structural spine and one-piece rear cowl. The outside edges wrap forward.
  const rake = y => -.188 - .222 * (y-.4);
  function back(b, rows, p, warp, n = 32) {
    loft(b, rows.map(([y,w,d,r,l]) => [y,0,rake(y)+d,w,r,l]), 'Y',p,n,warp);
  }
  const curve = (q, u) => { q[2] += .032*u*u; };
  back(shell, [
    [.217,.206,-.034,.019,.52],[.228,.246,-.036,.040,.66],
    [.255,.270,-.035,.054,.78],[.34,.279,-.036,.055,.83],
    [.51,.275,-.039,.052,.91],[.76,.268,-.041,.050],
    [.955,.266,-.040,.048],[1.005,.255,-.040,.043],
    [1.032,.231,-.040,.034],[1.046,.190,-.041,.020],
    [1.053,.117,-.041,.008]
  ], .55, curve);
  back(blue, [
    [.315,.217,.003,.014,.55],[.339,.262,.003,.045,.69],
    [.398,.277,.002,.055,.76],[.545,.274,.002,.054,.80],
    [.761,.269,.002,.053,.83],[.87,.269,.003,.051],
    [.978,.266,.001,.047],[1.014,.254,.000,.042],
    [1.038,.227,.000,.035],[1.053,.185,.000,.024],
    [1.062,.124,.000,.013],[1.064,.093,.000,.007]
  ], .5, curve);

  // Two lumbar panels share a compressed seam. A curved shoulder yoke covers
  // the top corners of the lateral bolsters and dips towards the centre.
  const dip = (q, u, v, y) => { q[1] += .021*u*u * Math.max(0,(y-.625)/.175); };
  back(red, [
    [.316,.120,.051,.009,.46],[.339,.153,.058,.027,.55],
    [.377,.163,.059,.041,.67],[.428,.162,.060,.048,.83],
    [.488,.156,.056,.047],[.565,.151,.049,.039],
    [.607,.149,.047,.037,.98],[.619,.146,.044,.033,.86],
    [.624,.139,.043,.024,.61]
  ],.43);
  back(red, [
    [.622,.139,.044,.024,.62],[.628,.146,.047,.032,.90],
    [.644,.146,.048,.035],[.743,.147,.049,.035],
    [.793,.150,.048,.034,.89],[.813,.149,.043,.028,.66],
    [.819,.131,.042,.017,.51]
  ],.44,dip);
  for (const s of [-1,1]) {
    loft(blue, [
      [.335,.199,.048,.046,.018,.56],[.371,.202,.054,.066,.047,.68],
      [.433,.203,.061,.071,.064,.84],[.541,.202,.063,.069,.066,1],
      [.672,.198,.062,.068,.061,1],[.745,.196,.055,.067,.058,1],
      [.817,.196,.045,.065,.051,.91],[.842,.196,.040,.063,.043,.76],
      [.853,.193,.035,.049,.022,.56]
    ].map(([y,x,z,w,d,l]) => [y,s*x,rake(y)+z,w,d,l]),'Y',.66,24,
    (q,u,v,h) => { q[2] += .010*s*u; q[1] += .012*s*u*Math.max(0,(h-.735)/.118); });
  }
  back(blue, [
    [.789,.195,.041,.019,.55],[.796,.227,.049,.035,.73],
    [.818,.249,.052,.048,.87],[.861,.258,.047,.059],
    [.916,.257,.042,.062],[.966,.248,.037,.057],
    [1.010,.228,.032,.046],[1.036,.201,.024,.034],
    [1.050,.160,.019,.020],[1.053,.117,.017,.012]
  ],.58, (q,u,v,h) => {
    q[1] += u*u*(.052-.077*Math.min(1,(h-.789)/.264));
    q[2] += .023*u*u;
  },40);

  // The badge follows the curved face of the head cushion. Its edges use
  // the source alpha, so the blue leather continues through the cut-outs.
  const neck = [
    [.916,.068,.086,.021,.51],[.921,.101,.088,.035,.65],
    [.932,.122,.089,.051,.82],[.954,.134,.087,.064,.96],
    [1.018,.143,.078,.075,1],[1.109,.149,.066,.078,1],
    [1.142,.149,.060,.072,1],[1.161,.142,.054,.060,1],
    [1.172,.119,.052,.044,1],[1.178,.082,.051,.025,1],
    [1.180,.045,.050,.011,1]
  ];
  back(pad, neck, .58, undefined, 40);
  if (crest) {
    const badge = part('09 · FCB embroidered crest',0xffffff,.59,0,
      {map:crest,alphaTest:.38,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
    const n = 12;
    for (let i=0; i<=n; i++) {
      const v = i/n, y = 1.000 + v*.120;
      const k = neck.findIndex(row => row[0]>=y), a = neck[k-1], b = neck[k];
      const f = (y-a[0])/(b[0]-a[0]), at = j => a[j]+f*(b[j]-a[j]);
      for (let j=0; j<=n; j++) {
        const u = j/n, x = (u-.5)*.118;
        const z = rake(y)+at(2)+at(3)*Math.pow(1-Math.pow(Math.abs(x)/at(1),2/.58),.58/2);
        const m = vertex(badge,x,y,z+.0013,1,u,v);
        if (i && j) badge.idx.push(m-n-2,m-n-1,m, m-n-2,m,m-1);
      }
    }
  }

  // Side-to-side lofts through the cushion give it a waterfall edge at the
  // knee, shallower seams at both colour changes and a subtle central hollow.
  const bilateral = a => [...a.slice(1).reverse().map(([x,...r])=>[-x,...r]), ...a];
  loft(shell,bilateral([
    [0,.043,.247,.272,.042,.74],[.189,.043,.247,.268,.042,.78],
    [.232,.042,.248,.262,.041,.84],[.254,.035,.252,.248,.036,.90],
    [.263,.030,.254,.235,.019,.88]
  ]),'X',.37,28);
  const sit = q => { q[1] += .053*q[2]; };
  loft(red,bilateral([
    [0,.066,.314,.275,.068,1],[.090,.066,.315,.275,.069,1],
    [.134,.066,.317,.275,.071,1],[.146,.066,.318,.274,.070,.96],
    [.153,.066,.317,.269,.064,.79],[.155,.066,.316,.264,.059,.54]
  ]),'X',.49,36,sit);
  for (const s of [-1,1]) {
    const wing = [
      [.152,.066,.317,.264,.059,.52],[.154,.066,.318,.271,.066,.82],
      [.161,.065,.320,.275,.071,.98],[.211,.062,.323,.277,.075,1],
      [.240,.061,.325,.275,.074,1],[.259,.059,.325,.270,.069,.98],
      [.273,.056,.323,.261,.061,.94],[.281,.054,.321,.248,.045,.87],
      [.284,.050,.318,.226,.022,.77]
    ].map(([x,...r])=>[s*x,...r]);
    loft(blue,s>0?wing:wing.reverse(),'X',.49,32,sit);
  }

  // Narrow reinforcing welts on the front of each bolster.
  function welt(points) {
    const line = new T.CatmullRomCurve3(points.map(q=>new T.Vector3(...q)));
    const tube = new T.TubeGeometry(line,18,.00165,5,false);
    const off = piping.pos.length/3, pos = tube.attributes.position;
    for(let i=0;i<pos.count;i++) vertex(piping,pos.getX(i),pos.getY(i),pos.getZ(i));
    for (const i of tube.index.array) piping.idx.push(off+i);
    tube.dispose();
  }
  for(const s of [-1,1]) {
    welt([[.433,.203,.061,.071,.064],[.541,.202,.063,.069,.066],
      [.672,.198,.062,.068,.061],[.745,.196,.055,.067,.058],
      [.817,.196,.045,.065,.051]].map(([y,x,d,w,r])=>
      [s*(x-.79*w),y,rake(y)+d-.0079+r*Math.pow(1-Math.pow(.79,2/.66),.66/2)]));
  }
  for(const s of [-1,1]) {
    const x = s*.303;
    // Steel sled shoes, bolt heads and the pedestal that carries the arm.
    loft(rails,[
      [.000,x,-.092,.035,.149,.69],[.008,x,-.092,.035,.149,.87],
      [.013,x,-.092,.032,.146],[.016,x,-.092,.028,.139]
    ],'Y',.48,16);
    for (const z of [-.199,.015]) {
      loft(hardware,[[.015,x,z,.011,.011],[.019,x,z,.011,.011],[.021,x,z,.008,.008]],'Y',1,6);
    }
    loft(rails,[
      [.012,x,-.095,.026,.039,.72],[.028,x,-.095,.026,.040,.9],
      [.210,x,-.105,.026,.040,.87],[.238,x,-.105,.026,.040,.71]
    ],'Y',.29,16);
    loft(resin,[
      [.186,x,-.111,.028,.081,.72],[.193,x,-.111,.035,.105,.84],
      [.221,x,-.117,.038,.111,.88],[.287,x,-.125,.039,.117,.92],
      [.318,x,-.145,.038,.108,.89],[.355,x,-.176,.038,.080,.82],
      [.460,x,-.209,.037,.060,.81],[.518,x,-.210,.038,.059,.69],
      [.550,x,-.210,.036,.048,.55]
    ],'Y',.41,20);
    // Arms curve gently down to meet the rims of the two integral cup wells.
    loft(resin,[
      [-.272,x,.532,.033,.024,.79],[-.262,x,.533,.041,.032,.98],
      [-.182,x,.540,.043,.035,1],[-.076,x,.548,.044,.035,1],
      [.034,x,.546,.045,.035,1],[.095,x,.536,.045,.035,.96],
      [.144,x,.517,.044,.036,.90],[.177,x,.495,.046,.039,.84],
      [.196,x,.485,.036,.030,.72]
    ],'Z',.42,20);
    loft(red,[
      [-.248,x,.557,.031,.007,.68],[-.230,x,.564,.038,.012,.90],
      [-.174,x,.575,.040,.015,1],[-.078,x,.581,.041,.019,1],
      [.012,x,.580,.041,.018,1],[.066,x,.573,.040,.016,1],
      [.111,x,.560,.037,.012,.96],[.134,x,.551,.029,.006,.73]
    ],'Z',.65,20);
    // Cup cross-section runs up the outside, over the lip, then down the
    // inside to a recessed floor. The cavity remains visible from above.
    const cup = [
      [.410,.042,.61],[.416,.050,.76],[.507,.058,.92],
      [.515,.058,1],[.518,.055,1],[.518,.049,.99],
      [.514,.046,.66],[.506,.046,.47],[.431,.040,.21],[.425,.037,.14]
    ];
    loft(resin,cup.map(([y,r,l])=>[y,s*.311,.243,r,r,l]),'Y',1,32);
  }
  for (const {mat,pos,idx,uv,rgb} of parts) {
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pos,3));
    geo.setAttribute('color', new T.Float32BufferAttribute(rgb,3));
    geo.setAttribute('uv', new T.Float32BufferAttribute(uv,2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    const mesh = new T.Mesh(geo,mat);
    mesh.name = mat.name;
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
  }
  return group;
}

