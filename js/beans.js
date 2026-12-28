// The Monthly Grind · 3D coffee beans (Three.js)
// One bean geometry, sculpted in code, shared by the hero and the closing bean fall.
import * as THREE from 'three';

const NOISE = `
float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
float skin(vec3 p){return fbm(p*vec3(9.,3.4,9.))*.75+fbm(p*26.)*.25;}`;

// Bean: half length 1 along y, flat face towards +z, S-shaped crease down the face.
export function beanGeometry(seg = 160) {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * .8), Math.PI * .5);
  const P = g.attributes.position, n = P.count, groove = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let x = P.getX(i), y = P.getY(i), z = P.getZ(i);
    const taper = 1 - Math.pow(Math.abs(y), 7) * .06;
    const X = x * .745 * taper * (1 + .035 * y), front = z > 0;
    let Z = front ? .34 * Math.pow(z, .62) : z * .52;
    let d = 0;
    if (front) {
      const cx = .085 * Math.sin(y * 2.7 + .25), dx = X - cx;
      const end = Math.max(0, 1 - Math.pow(Math.abs(y) / .97, 7));
      const w = .042 + .03 * end * (0.6 + .4 * Math.cos(y * 2.2));
      d = Math.exp(-Math.pow(dx / w, 2)) * end;
      const lip = Math.exp(-Math.pow((Math.abs(dx) - w * 2.5) / .085, 2)) * end;
      Z += lip * .045 - d * .30;
    }
    Z += .02 * Math.sin(y * 3.1 + x * 2.3);
    P.setXYZ(i, X, y, Z);
    groove[i] = d;
  }
  // Weld the seam so the shading has no visible line.
  g.computeVertexNormals();
  const N = g.attributes.normal, w = seg + 1;
  for (let r = 0; r <= Math.round(seg * .8); r++) {
    const a = r * w, b = a + seg;
    const v = new THREE.Vector3(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize();
    N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z);
  }
  g.setAttribute('aGroove', new THREE.BufferAttribute(groove, 1));
  g.deleteAttribute('uv');
  return g;
}

export function beanMaterial(lite = false) {
  const m = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .5, clearcoat: lite ? 0 : .38, clearcoatRoughness: .38, envMapIntensity: 1.05 });
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aGroove;varying float vG;varying vec3 vO;varying float vSeed;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vG=aGroove;vO=position;vSeed=0.;
        #ifdef USE_INSTANCING
          vSeed=fract(instanceMatrix[3].x*3.7+instanceMatrix[3].z*1.3);
        #endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vG;varying vec3 vO;varying float vSeed;' + NOISE)
      .replace('#include <color_fragment>', `
        float n=skin(vO);float mott=fbm(vO*2.6+3.);
        vec3 dark=vec3(.034,.0095,.0052),mid=vec3(.150,.047,.019),chaff=vec3(.52,.27,.115);
        vec3 c=mix(dark,mid,smoothstep(.22,.78,n*.62+mott*.5));
        float g=smoothstep(.12,.8,vG);
        c=mix(c,chaff*(.55+.7*n),g*.72);
        c*=1.-.62*smoothstep(.05,.35,vG)*(1.-smoothstep(.35,.95,vG));
        c*=.86+.3*vSeed;
        diffuseColor.rgb=c;`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(.40,.62,n)+.25*smoothstep(.1,.6,vG);')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { float e=.012,s0=skin(vO);
          vec3 gr=vec3(skin(vO+vec3(e,0,0))-s0,skin(vO+vec3(0,e,0))-s0,skin(vO+vec3(0,0,e))-s0)/e;
          normal=normalize(normal-(viewMatrix*vec4(gr,0.)).xyz*.030); }`);
  };
  return m;
}

// Soft studio: a warm key, a cool rim and a floor bounce, baked to an environment map.
export function studio(renderer, tint = 0xf26468) {
  const s = new THREE.Scene();
  s.background = new THREE.Color(0x2b1812);
  const box = (c, i, w, h, p) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide }));
    m.position.set(...p); m.lookAt(0, 0, 0); s.add(m);
  };
  box(0xfff1d8, 11, 5, 3, [-3, 6, 4]);
  box(0xffffff, 6, 1.4, 7, [7, 1, 2]);
  box(0xbfeee8, 5, 1.6, 7, [-7, 0, -2]);
  box(tint, .75, 12, 12, [0, -7, 1]);
  box(0xffd9b0, .5, 9, 9, [3, -6, 4]);
  box(0xffe2bb, 1.2, 14, 10, [0, 1, 10]);
  const p = new THREE.PMREMGenerator(renderer), t = p.fromScene(s, .035).texture;
  p.dispose(); return t;
}

export function makeRenderer(canvas, maxDpr) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(devicePixelRatio || 1, maxDpr));
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.12;
  r.setClearColor(0, 0);
  return r;
}
export { THREE };
