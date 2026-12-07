import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  EdgesGeometry,
  Group,
  IcosahedronGeometry,
  LineSegments,
  Mesh,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Vector3,
  WebGLRenderer,
  type IUniform,
} from "three";

export type SignalCoreOptions = {
  canvas: HTMLCanvasElement;
  lite: boolean;
  still: boolean;
  onLost?: () => void;
};

const palette = {
  emerald: new Color("#34d399"),
  mint: new Color("#6ee7b7"),
  teal: new Color("#2dd4bf"),
  deep: new Color("#047857"),
  forest: new Color("#064e3b"),
  spark: new Color("#d1fae5"),
};

const facingChunk = `
  vec3 coreCenter = (modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  vFacing = normalize(mv.xyz - coreCenter).z;
`;

const lineVertex = `
  varying float vFacing;
  varying float vY;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    ${facingChunk}
    vY = position.y;
    gl_Position = projectionMatrix * mv;
  }
`;

const lineFragment = `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uFade;
  uniform float uTime;
  uniform float uPulse;
  varying float vFacing;
  varying float vY;
  void main() {
    float face = mix(0.14, 1.0, smoothstep(-0.7, 0.8, vFacing));
    float scan = smoothstep(0.93, 1.0, sin(vY * 2.6 - uTime * 1.4) * 0.5 + 0.5);
    float a = uOpacity * face * uFade * (1.0 + scan * 1.2 + uPulse * 1.6);
    gl_FragColor = vec4(uColor * (1.0 + scan * 0.5), a);
    #include <colorspace_fragment>
  }
`;

const nodeVertex = `
  attribute float aPhase;
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uPulse;
  varying float vFacing;
  varying float vGlow;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    ${facingChunk}
    vGlow = 0.55 + 0.45 * sin(uTime * 1.6 + aPhase);
    gl_PointSize = max(1.0, uSize * uPixelRatio * (0.7 + vGlow * 0.5 + uPulse * 0.9) * (10.0 / -mv.z));
    gl_Position = projectionMatrix * mv;
  }
`;

const glowFragment = `
  uniform vec3 uColor;
  uniform float uFade;
  varying float vFacing;
  varying float vGlow;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float halo = pow(smoothstep(0.5, 0.0, d), 2.4);
    float dotCore = smoothstep(0.16, 0.0, d);
    float face = mix(0.18, 1.0, smoothstep(-0.6, 0.7, vFacing));
    float a = (halo * 0.85 + dotCore) * face * uFade * vGlow;
    gl_FragColor = vec4(mix(uColor, vec3(1.0), dotCore * 0.35), a);
    #include <colorspace_fragment>
  }
`;

const packetVertex = `
  attribute vec3 aFrom;
  attribute vec3 aTo;
  attribute float aSpeed;
  attribute float aOffset;
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  varying float vFacing;
  varying float vGlow;
  void main() {
    float t = fract(uTime * aSpeed + aOffset);
    vec3 p = mix(aFrom, aTo, t);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    ${facingChunk}
    vGlow = sin(t * 3.14159265);
    gl_PointSize = max(1.0, uSize * uPixelRatio * (0.35 + vGlow) * (10.0 / -mv.z));
    gl_Position = projectionMatrix * mv;
  }
`;

const nucleusVertex = `
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vLocal;
  void main() {
    vLocal = position;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

const nucleusFragment = `
  uniform vec3 uInner;
  uniform vec3 uOuter;
  uniform float uTime;
  uniform float uFade;
  uniform float uPulse;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vLocal;
  void main() {
    float fres = pow(1.0 - max(dot(vNormalView, vViewDir), 0.0), 2.3);
    float bands = smoothstep(0.86, 1.0, sin(vLocal.y * 16.0 + uTime * 1.1) * 0.5 + 0.5);
    float breath = 0.82 + 0.18 * sin(uTime * 1.25);
    vec3 col = mix(uInner, uOuter, fres);
    float a = (fres * 0.85 + bands * 0.1 * (1.0 - fres) + 0.035) * breath * uFade * (1.0 + uPulse * 1.4);
    gl_FragColor = vec4(col, a);
    #include <colorspace_fragment>
  }
`;

const ringVertex = `
  attribute float aAngle;
  uniform float uTime;
  uniform float uRadius;
  uniform float uSpeed;
  uniform float uSize;
  uniform float uPixelRatio;
  varying float vFacing;
  varying float vGlow;
  void main() {
    vec3 p = vec3(cos(aAngle) * uRadius, 0.0, sin(aAngle) * uRadius);
    float s = fract(aAngle / 6.2831853 * 2.0 - uTime * uSpeed);
    vGlow = 0.1 + pow(s, 9.0) * 1.5;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    ${facingChunk}
    vFacing = 1.0;
    gl_PointSize = max(1.0, uSize * uPixelRatio * (0.55 + vGlow * 0.6) * (10.0 / -mv.z));
    gl_Position = projectionMatrix * mv;
  }
`;

const terrainVertex = `
  uniform float uTime;
  uniform vec3 uMouse;
  uniform float uMouseAmp;
  uniform float uPulseAge;
  uniform vec3 uPulseOrigin;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uHalfWidth;
  varying float vElev;
  varying float vFog;
  void main() {
    vec3 p = position;
    float w = sin(p.x * 0.42 + uTime * 0.55) * 0.2
            + sin(p.z * 0.55 - uTime * 0.4) * 0.16
            + sin((p.x + p.z) * 0.24 + uTime * 0.3) * 0.12;
    float md = distance(p.xz, uMouse.xz);
    float ripple = sin(md * 2.4 - uTime * 3.2) * exp(-md * 0.42) * uMouseAmp;
    float pd = distance(p.xz, uPulseOrigin.xz);
    float shock = exp(-pow(pd - uPulseAge * 7.0, 2.0) * 1.1) * exp(-uPulseAge * 0.85) * 0.85;
    float lift = w + ripple + shock;
    p.y += lift;
    vElev = lift + shock * 0.6;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float side = 1.0 - smoothstep(uHalfWidth * 0.62, uHalfWidth, abs(position.x));
    vFog = smoothstep(27.0, 5.5, -mv.z) * side;
    gl_PointSize = max(1.0, uSize * uPixelRatio * (10.0 / -mv.z) * (1.0 + shock * 1.4));
    gl_Position = projectionMatrix * mv;
  }
`;

const terrainFragment = `
  uniform vec3 uLow;
  uniform vec3 uHigh;
  uniform float uFade;
  varying float vElev;
  varying float vFog;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5 || vFog < 0.01) discard;
    float dotMask = smoothstep(0.5, 0.05, d);
    float h = clamp(vElev * 1.5 + 0.45, 0.0, 1.0);
    vec3 col = mix(uLow, uHigh, h);
    float a = dotMask * vFog * (0.22 + h * 0.78) * uFade;
    gl_FragColor = vec4(col, a);
    #include <colorspace_fragment>
  }
`;

const dustVertex = `
  attribute float aSeed;
  uniform float uTime;
  uniform float uHeight;
  uniform float uSize;
  uniform float uPixelRatio;
  varying float vFacing;
  varying float vGlow;
  void main() {
    vec3 p = position;
    p.y = mod(p.y + uTime * (0.06 + aSeed * 0.1), uHeight) - uHeight * 0.5;
    p.x += sin(uTime * 0.18 + aSeed * 12.0) * 0.35;
    vGlow = 0.3 + 0.7 * (0.5 + 0.5 * sin(uTime * (0.8 + aSeed * 1.8) + aSeed * 40.0));
    vFacing = 1.0;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = max(1.0, uSize * uPixelRatio * (10.0 / -mv.z) * (0.45 + aSeed));
    gl_Position = projectionMatrix * mv;
  }
`;

type Uniforms = Record<string, IUniform>;

function additive(vertexShader: string, fragmentShader: string, uniforms: Uniforms) {
  return new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: AdditiveBlending,
  });
}

function mulberry(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class SignalCore {
  private renderer: WebGLRenderer;
  private scene = new Scene();
  private camera = new PerspectiveCamera(42, 1, 0.1, 80);
  private rig = new Group();
  private spin = new Group();
  private outer = new Group();
  private rings = new Group();
  private terrain: Points;
  private disposables: Array<{ dispose: () => void }> = [];
  private shared: {
    uTime: IUniform<number>;
    uFade: IUniform<number>;
    uPixelRatio: IUniform<number>;
    uPulse: IUniform<number>;
  };
  private terrainUniforms: Uniforms;
  private planeY = -2.7;
  private time = 0;
  private last = 0;
  private running = false;
  private pointer = { x: 0, y: 0, tx: 0, ty: 0, active: false };
  private mouseWorld = new Vector3(0, -2.7, -4);
  private mouseTarget = new Vector3(0, -2.7, -4);
  private mouseAmp = 0;
  private scroll = 0;
  private scrollTarget = 0;
  private pulseAt = -100;
  private nextAutoPulse = 1.1;
  private baseCore = new Vector3();
  private baseScale = 1;
  private camBase = new Vector3(0, 0.55, 9.4);
  private lookTarget = new Vector3(0, 0, 0);
  private ray = new Vector3();
  private frameTimes: number[] = [];
  private degraded = false;
  private firstFrame?: () => void;
  private width = 1;
  private height = 1;
  private lite: boolean;
  private still: boolean;
  private lost = false;
  private onLost?: () => void;
  private handleLost = (e: Event) => {
    e.preventDefault();
    this.lost = true;
    this.stop();
    this.onLost?.();
  };

  constructor({ canvas, lite, still, onLost }: SignalCoreOptions) {
    this.lite = lite;
    this.still = still;
    this.onLost = onLost;
    this.renderer = new WebGLRenderer({
      canvas,
      antialias: !lite,
      alpha: true,
      powerPreference: "high-performance",
    });
    this.renderer.setClearColor(0x000000, 0);
    const dpr = Math.min(window.devicePixelRatio || 1, lite ? 1.5 : 1.75);
    this.renderer.setPixelRatio(dpr);
    canvas.addEventListener("webglcontextlost", this.handleLost, false);

    this.shared = {
      uTime: { value: 0 },
      uFade: { value: 0 },
      uPixelRatio: { value: dpr },
      uPulse: { value: 0 },
    };

    this.camera.position.copy(this.camBase);
    this.scene.add(this.rig);
    this.rig.add(this.spin, this.outer, this.rings);

    this.buildCore();
    this.terrainUniforms = {
      uTime: this.shared.uTime,
      uFade: this.shared.uFade,
      uPixelRatio: this.shared.uPixelRatio,
      uMouse: { value: this.mouseWorld },
      uMouseAmp: { value: 0 },
      uPulseAge: { value: 100 },
      uPulseOrigin: { value: new Vector3(0, this.planeY, 0) },
      uSize: { value: lite ? 1.15 : 0.95 },
      uHalfWidth: { value: lite ? 9 : 16 },
      uLow: { value: palette.forest },
      uHigh: { value: palette.mint },
    };
    this.terrain = this.buildTerrain();
    this.buildDust();
  }

  private track<T extends { dispose: () => void }>(item: T) {
    this.disposables.push(item);
    return item;
  }

  private buildCore() {
    const radius = 1.5;
    const rand = mulberry(20180601);
    const shell = this.track(new IcosahedronGeometry(radius, 1));
    const edges = this.track(new EdgesGeometry(shell));
    const lineMat = this.track(
      additive(lineVertex, lineFragment, {
        uColor: { value: palette.emerald },
        uOpacity: { value: 0.5 },
        uFade: this.shared.uFade,
        uTime: this.shared.uTime,
        uPulse: this.shared.uPulse,
      })
    );
    const lines = new LineSegments(edges, lineMat);
    lines.frustumCulled = false;
    this.spin.add(lines);

    const raw = shell.getAttribute("position");
    const seen = new Map<string, number[]>();
    for (let i = 0; i < raw.count; i++) {
      const x = raw.getX(i);
      const y = raw.getY(i);
      const z = raw.getZ(i);
      const key = `${x.toFixed(3)}|${y.toFixed(3)}|${z.toFixed(3)}`;
      if (!seen.has(key)) seen.set(key, [x, y, z]);
    }
    const nodes = [...seen.values()];
    const nodePos = new Float32Array(nodes.length * 3);
    const nodePhase = new Float32Array(nodes.length);
    nodes.forEach((n, i) => {
      nodePos.set(n, i * 3);
      nodePhase[i] = rand() * Math.PI * 2;
    });
    const nodeGeo = this.track(new BufferGeometry());
    nodeGeo.setAttribute("position", new BufferAttribute(nodePos, 3));
    nodeGeo.setAttribute("aPhase", new BufferAttribute(nodePhase, 1));
    const nodeMat = this.track(
      additive(nodeVertex, glowFragment, {
        uColor: { value: palette.mint },
        uSize: { value: this.lite ? 9 : 11 },
        uFade: this.shared.uFade,
        uTime: this.shared.uTime,
        uPulse: this.shared.uPulse,
        uPixelRatio: this.shared.uPixelRatio,
      })
    );
    const nodePoints = new Points(nodeGeo, nodeMat);
    nodePoints.frustumCulled = false;
    this.spin.add(nodePoints);

    const ep = edges.getAttribute("position");
    const edgeCount = ep.count / 2;
    const packetCount = this.lite ? 44 : 96;
    const from = new Float32Array(packetCount * 3);
    const to = new Float32Array(packetCount * 3);
    const speed = new Float32Array(packetCount);
    const offset = new Float32Array(packetCount);
    for (let i = 0; i < packetCount; i++) {
      const e = Math.floor(rand() * edgeCount);
      const flip = rand() > 0.5;
      const a = flip ? e * 2 + 1 : e * 2;
      const b = flip ? e * 2 : e * 2 + 1;
      from.set([ep.getX(a), ep.getY(a), ep.getZ(a)], i * 3);
      to.set([ep.getX(b), ep.getY(b), ep.getZ(b)], i * 3);
      speed[i] = 0.18 + rand() * 0.42;
      offset[i] = rand();
    }
    const packetGeo = this.track(new BufferGeometry());
    packetGeo.setAttribute("position", new BufferAttribute(new Float32Array(packetCount * 3), 3));
    packetGeo.setAttribute("aFrom", new BufferAttribute(from, 3));
    packetGeo.setAttribute("aTo", new BufferAttribute(to, 3));
    packetGeo.setAttribute("aSpeed", new BufferAttribute(speed, 1));
    packetGeo.setAttribute("aOffset", new BufferAttribute(offset, 1));
    const packetMat = this.track(
      additive(packetVertex, glowFragment, {
        uColor: { value: palette.spark },
        uSize: { value: this.lite ? 6 : 7 },
        uFade: this.shared.uFade,
        uTime: this.shared.uTime,
        uPixelRatio: this.shared.uPixelRatio,
      })
    );
    const packets = new Points(packetGeo, packetMat);
    packets.frustumCulled = false;
    this.spin.add(packets);

    const nucleusGeo = this.track(new SphereGeometry(radius * 0.64, this.lite ? 40 : 64, this.lite ? 28 : 48));
    const nucleusMat = this.track(
      additive(nucleusVertex, nucleusFragment, {
        uInner: { value: palette.deep },
        uOuter: { value: palette.emerald },
        uTime: this.shared.uTime,
        uFade: this.shared.uFade,
        uPulse: this.shared.uPulse,
      })
    );
    const nucleus = new Mesh(nucleusGeo, nucleusMat);
    nucleus.frustumCulled = false;
    this.spin.add(nucleus);

    const outerShell = this.track(new IcosahedronGeometry(radius * 1.34, 0));
    const outerEdges = this.track(new EdgesGeometry(outerShell));
    const outerMat = this.track(
      additive(lineVertex, lineFragment, {
        uColor: { value: palette.teal },
        uOpacity: { value: 0.2 },
        uFade: this.shared.uFade,
        uTime: this.shared.uTime,
        uPulse: this.shared.uPulse,
      })
    );
    const outerLines = new LineSegments(outerEdges, outerMat);
    outerLines.frustumCulled = false;
    this.outer.add(outerLines);

    const ringSpecs = [
      { radius: radius * 1.62, color: palette.emerald, speed: 0.07, tilt: [1.18, 0, 0.32] },
      { radius: radius * 1.9, color: palette.teal, speed: -0.045, tilt: [1.42, 0, -0.46] },
    ];
    for (const spec of ringSpecs) {
      const count = this.lite ? 150 : 260;
      const angles = new Float32Array(count);
      for (let i = 0; i < count; i++) angles[i] = (i / count) * Math.PI * 2;
      const geo = this.track(new BufferGeometry());
      geo.setAttribute("position", new BufferAttribute(new Float32Array(count * 3), 3));
      geo.setAttribute("aAngle", new BufferAttribute(angles, 1));
      const mat = this.track(
        additive(ringVertex, glowFragment, {
          uColor: { value: spec.color },
          uRadius: { value: spec.radius },
          uSpeed: { value: spec.speed },
          uSize: { value: this.lite ? 3.4 : 3.2 },
          uTime: this.shared.uTime,
          uFade: this.shared.uFade,
          uPixelRatio: this.shared.uPixelRatio,
        })
      );
      const ring = new Points(geo, mat);
      ring.frustumCulled = false;
      ring.rotation.set(spec.tilt[0], spec.tilt[1], spec.tilt[2]);
      this.rings.add(ring);
    }
  }

  private buildTerrain() {
    const cols = this.lite ? 72 : 150;
    const rows = this.lite ? 46 : 74;
    const halfWidth = this.lite ? 9 : 16;
    const zNear = 3.2;
    const zFar = -19;
    const pos = new Float32Array(cols * rows * 3);
    let k = 0;
    for (let r = 0; r < rows; r++) {
      const z = zNear + (zFar - zNear) * (r / (rows - 1));
      for (let c = 0; c < cols; c++) {
        const x = -halfWidth + (2 * halfWidth * c) / (cols - 1);
        pos[k++] = x;
        pos[k++] = this.planeY;
        pos[k++] = z;
      }
    }
    const geo = this.track(new BufferGeometry());
    geo.setAttribute("position", new BufferAttribute(pos, 3));
    const mat = this.track(additive(terrainVertex, terrainFragment, this.terrainUniforms));
    const points = new Points(geo, mat);
    points.frustumCulled = false;
    this.scene.add(points);
    return points;
  }

  private buildDust() {
    const count = this.lite ? 220 : 560;
    const rand = mulberry(77);
    const pos = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rand() - 0.5) * 30;
      pos[i * 3 + 1] = rand() * 14;
      pos[i * 3 + 2] = -14 + rand() * 18;
      seed[i] = rand();
    }
    const geo = this.track(new BufferGeometry());
    geo.setAttribute("position", new BufferAttribute(pos, 3));
    geo.setAttribute("aSeed", new BufferAttribute(seed, 1));
    const mat = this.track(
      additive(dustVertex, glowFragment, {
        uColor: { value: palette.mint },
        uHeight: { value: 14 },
        uSize: { value: 2.6 },
        uTime: this.shared.uTime,
        uFade: this.shared.uFade,
        uPixelRatio: this.shared.uPixelRatio,
      })
    );
    const dust = new Points(geo, mat);
    dust.frustumCulled = false;
    this.scene.add(dust);
  }

  onFirstFrame(cb: () => void) {
    this.firstFrame = cb;
  }

  resize(width: number, height: number) {
    if (this.lost || width < 2 || height < 2) return;
    this.width = width;
    this.height = height;
    this.renderer.setSize(width, height, false);
    const aspect = width / height;
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
    const halfH = Math.tan((this.camera.fov * Math.PI) / 360) * this.camBase.z;
    const halfW = halfH * aspect;
    if (aspect >= 1.05) {
      this.baseCore.set(Math.min(halfW * 0.44, 4.4), 0.2, 0);
      this.baseScale = Math.min(1.08, Math.max(0.8, halfH / 3.5));
    } else {
      this.baseCore.set(0, halfH * 0.38, -0.6);
      this.baseScale = Math.min(0.92, Math.max(0.62, halfW / 2.5));
    }
    this.terrainUniforms.uPulseOrigin.value.set(this.baseCore.x, this.planeY, this.baseCore.z);
    if (this.still || !this.running) this.renderFrame(0);
  }

  setPointer(nx: number, ny: number) {
    if (this.still) return;
    this.pointer.tx = nx;
    this.pointer.ty = ny;
    this.pointer.active = true;
  }

  pointerLeave() {
    this.pointer.tx = 0;
    this.pointer.ty = 0;
    this.pointer.active = false;
  }

  setScroll(progress: number) {
    this.scrollTarget = Math.min(1, Math.max(0, progress));
    if (this.still) {
      this.scroll = this.scrollTarget;
      this.renderFrame(0);
    }
  }

  pulse() {
    if (this.still) return;
    this.pulseAt = this.time;
    this.nextAutoPulse = this.time + 9;
  }

  start() {
    if (this.running || this.lost) return;
    if (this.still) {
      this.renderFrame(0);
      return;
    }
    this.running = true;
    this.last = performance.now();
    this.renderer.setAnimationLoop(this.tick);
  }

  stop() {
    if (!this.running) return;
    this.running = false;
    this.renderer.setAnimationLoop(null);
  }

  private tick = (now: number) => {
    const dt = Math.min((now - this.last) / 1000, 0.05);
    this.last = now;
    this.time += dt;
    this.watchPerformance(dt);
    this.renderFrame(dt);
  };

  private watchPerformance(dt: number) {
    if (this.degraded || this.time < 1.5) return;
    this.frameTimes.push(dt);
    if (this.frameTimes.length < 90) return;
    const sorted = [...this.frameTimes].sort((a, b) => a - b);
    const median = sorted[Math.floor(sorted.length / 2)];
    this.frameTimes = [];
    if (median > 0.024 && this.renderer.getPixelRatio() > 1) {
      this.renderer.setPixelRatio(1);
      this.shared.uPixelRatio.value = 1;
      this.renderer.setSize(this.width, this.height, false);
      this.degraded = true;
    }
  }

  private renderFrame(dt: number) {
    if (this.lost) return;
    const t = this.still ? 4.2 : this.time;
    const ease = (k: number) => 1 - Math.pow(1 - k, 3);
    const intro = this.still ? 1 : ease(Math.min(1, t / 1.8));
    const follow = 1 - Math.exp(-dt * 4);
    const slow = 1 - Math.exp(-dt * 2.2);

    if (!this.still) {
      this.pointer.x += (this.pointer.tx - this.pointer.x) * follow;
      this.pointer.y += (this.pointer.ty - this.pointer.y) * follow;
      this.scroll += (this.scrollTarget - this.scroll) * Math.min(1, follow * 1.6);
      if (t > this.nextAutoPulse) {
        this.pulseAt = t;
        this.nextAutoPulse = t + 9;
      }
    }

    const px = this.pointer.x;
    const py = this.pointer.y;
    const s = this.scroll;

    this.camera.position.set(
      this.camBase.x + px * 0.42,
      this.camBase.y + py * 0.26 + s * 0.9,
      this.camBase.z + s * 2.6
    );
    this.lookTarget.set(px * 0.12, s * 0.5, 0);
    this.camera.lookAt(this.lookTarget);

    const age = t - this.pulseAt;
    const pulse = age >= 0 ? Math.exp(-age * 3.1) : 0;
    this.shared.uTime.value = t;
    this.shared.uPulse.value = pulse;
    this.shared.uFade.value = intro * (1 - s * 0.82);
    this.terrainUniforms.uPulseAge.value = age >= 0 ? age : 100;

    const scale = this.baseScale * (0.72 + 0.28 * intro) * (1 + pulse * 0.06);
    this.rig.scale.setScalar(scale);
    this.rig.position.set(this.baseCore.x, this.baseCore.y + s * 1.1 + Math.sin(t * 0.6) * 0.06, this.baseCore.z);

    this.spin.rotation.y = t * 0.12 + px * 0.55;
    this.spin.rotation.x = -0.18 + py * 0.32 + Math.sin(t * 0.25) * 0.05;
    this.outer.rotation.y = -t * 0.07 + px * 0.3;
    this.outer.rotation.z = t * 0.03;
    this.rings.rotation.y = t * 0.02 + px * 0.2;
    this.rings.rotation.x = py * 0.18;

    if (this.pointer.active && !this.still) {
      this.ray.set(px, py, 0.5).unproject(this.camera).sub(this.camera.position).normalize();
      if (this.ray.y < -0.02) {
        const dist = (this.planeY - this.camera.position.y) / this.ray.y;
        this.mouseTarget.copy(this.camera.position).addScaledVector(this.ray, dist);
        this.mouseAmp += (0.42 - this.mouseAmp) * slow;
      } else {
        this.mouseAmp += (0 - this.mouseAmp) * slow;
      }
    } else {
      this.mouseAmp += (0 - this.mouseAmp) * slow;
    }
    this.mouseWorld.lerp(this.mouseTarget, follow);
    this.terrainUniforms.uMouseAmp.value = this.mouseAmp;
    this.terrain.position.y = -s * 0.6;

    this.renderer.render(this.scene, this.camera);
    if (this.firstFrame) {
      const cb = this.firstFrame;
      this.firstFrame = undefined;
      cb();
    }
  }

  dispose() {
    this.stop();
    this.renderer.domElement.removeEventListener("webglcontextlost", this.handleLost, false);
    for (const item of this.disposables) item.dispose();
    this.disposables = [];
    this.renderer.dispose();
  }
}
