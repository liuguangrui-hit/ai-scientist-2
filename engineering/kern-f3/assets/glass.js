import {MeshStandardMaterial,FrontSide,Vector3 as V} from "./three.js";
export function createGlassMaterial(def, name) {
  const isSmoke = def.glass === 2;
  const mat = new MeshStandardMaterial({
    color: def.c,
    metalness: def.m,
    roughness: def.r,
    transparent: true,
    opacity: def.op,
    depthWrite: false,
    side: FrontSide
  });
  mat.name = name;
  mat.customProgramCacheKey = () => 'f3-glass-v1' + "";
  const uSpec = { value: isSmoke ? 1.85 : 2.25 };
  const uFresnel = { value: isSmoke ? 0.82 : 0.44 };
  const uAlphaBoost = { value: isSmoke ? 0.62 : 0.88 };
  const uWarmTint = { value: isSmoke ? new V(0.96, 0.90, 0.82) : new V(1.0, 0.992, 0.965) };
  mat.onBeforeCompile = shader => {
    shader.uniforms.uSpec = uSpec;
    shader.uniforms.uFresnel = uFresnel;
    shader.uniforms.uAlphaBoost = uAlphaBoost;
    shader.uniforms.uWarmTint = uWarmTint;
    const tag = "" ? `// ${""}\n` : '';
    shader.fragmentShader = tag + 'uniform float uSpec;uniform float uFresnel;uniform float uAlphaBoost;uniform vec3 uWarmTint;\n' +
      shader.fragmentShader.replace('#include <opaque_fragment>', `
        vec3 f3eye = normalize(vViewPosition);
        vec3 f3r = inverseTransformDirection(reflect(-f3eye, normal), viewMatrix);
        float f3a = 1.0 - smoothstep(.66, 1.0, max(abs((f3r.z - .305) / .135), abs((f3r.y - .34) / .058)));
        float f3b = 1.0 - smoothstep(.68, 1.0, max(abs((f3r.z + .49) / .062), abs((f3r.y - .25) / .265)));
        float f3c = 1.0 - smoothstep(.58, 1.0, max(abs((f3r.z - .153) / .19), abs((f3r.y - .586) / .10)));
        float f3face = smoothstep(-.15, .52, abs(f3r.x) + f3r.y * .45);
        float f3spec = (f3a + f3b * .88 + f3c * .74) * f3face;
        float f3fr = pow(1.0 - clamp(abs(dot(normal, f3eye)), 0.0, 1.0), 2.6);
        outgoingLight += uWarmTint * (f3spec * uSpec + f3fr * uFresnel);
        diffuseColor.a = min(.96, diffuseColor.a + f3spec * uAlphaBoost + f3fr * uFresnel * 1.15);
        #include <opaque_fragment>
      `);
  };
  return mat;
}

