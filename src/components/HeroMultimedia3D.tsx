import { Component, useEffect, useRef, type ReactNode } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface HeroMultimedia3DProps {
  theme: 'light' | 'dark';
  className?: string;
}

class Hero3DErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

/** Cross-browser rounded rectangle path helper (avoids ctx.roundRect incompatibilities). */
function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const radius = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

const _dummy = new THREE.Object3D();
const _vA = new THREE.Vector3();
const _vB = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

/** Smooth rounded-rectangle curved surface math for the primary floating canvas. */
function canvasSurfaceZ(x: number, y: number, w: number, h: number): number {
  const nx = x / (w * 0.5);
  const ny = y / (h * 0.5);
  return 0.22 * (1 - nx * nx) - 0.14 * ny * ny + 0.09 * Math.sin(nx * 1.4) * Math.cos(ny * 1.1);
}

/** Build a UV-mapped curved sheet whose corners follow a smooth rounded-rectangle profile. */
function createCurvedSheetGeometry(
  w: number,
  h: number,
  segX: number,
  segY: number,
  bendFn: (x: number, y: number) => number,
  cornerRadius = 0.16,
): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(w, h, segX, segY);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const hw = w * 0.5;
  const hh = h * 0.5;
  const r = Math.min(cornerRadius, hw * 0.4, hh * 0.4);

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);

    // Pull vertices smoothly inside rounded corners
    const dx = Math.abs(x) - (hw - r);
    const dy = Math.abs(y) - (hh - r);
    if (dx > 0 && dy > 0) {
      const dist = Math.hypot(dx, dy);
      if (dist > r) {
        const s = r / dist;
        x = Math.sign(x) * (hw - r + dx * s);
        y = Math.sign(y) * (hh - r + dy * s);
      }
    }

    pos.setXYZ(i, x, y, bendFn(x, y));
  }

  geo.computeVertexNormals();
  return geo;
}

/** Build a rounded-rectangle border tube conforming to the curved sheet surface. */
function createCurvedBorderTube(
  w: number,
  h: number,
  cornerRadius: number,
  tubeRadius: number,
  bendFn: (x: number, y: number) => number,
): THREE.TubeGeometry {
  const hw = w * 0.5;
  const hh = h * 0.5;
  const r = Math.min(cornerRadius, hw * 0.4, hh * 0.4);
  const pts: THREE.Vector3[] = [];
  const cornerSegs = 6;

  const corners = [
    { cx: hw - r, cy: hh - r, a0: 0, a1: Math.PI * 0.5 },
    { cx: -(hw - r), cy: hh - r, a0: Math.PI * 0.5, a1: Math.PI },
    { cx: -(hw - r), cy: -(hh - r), a0: Math.PI, a1: Math.PI * 1.5 },
    { cx: hw - r, cy: -(hh - r), a0: Math.PI * 1.5, a1: Math.PI * 2 },
  ];

  for (let c = 0; c < corners.length; c++) {
    const corner = corners[c];
    for (let s = 0; s <= cornerSegs; s++) {
      const a = THREE.MathUtils.lerp(corner.a0, corner.a1, s / cornerSegs);
      const x = corner.cx + Math.cos(a) * r;
      const y = corner.cy + Math.sin(a) * r;
      pts.push(new THREE.Vector3(x, y, bendFn(x, y)));
    }
  }

  const curve = new THREE.CatmullRomCurve3(pts, true, 'catmullrom', 0.2);
  return new THREE.TubeGeometry(curve, 128, tubeRadius, 8, true);
}

/** Crisp procedural texture for the main frosted glass canvas (grid, crop marks, mini palette widget). */
function createMainCanvasTexture(maxAnisotropy: number, isDark: boolean): THREE.CanvasTexture {
  const w = 1024;
  const h = 704;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, w, h);

    // Subtle frosted gradient wash tinted to Logo_GR teal palette
    const bg = ctx.createLinearGradient(0, 0, w, h);
    if (isDark) {
      bg.addColorStop(0, 'rgba(22, 108, 106, 0.34)');
      bg.addColorStop(0.55, 'rgba(12, 64, 68, 0.22)');
      bg.addColorStop(1, 'rgba(77, 196, 178, 0.26)');
    } else {
      bg.addColorStop(0, 'rgba(182, 230, 224, 0.56)');
      bg.addColorStop(0.52, 'rgba(232, 246, 244, 0.44)');
      bg.addColorStop(1, 'rgba(12, 92, 96, 0.18)');
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Soft radial highlight near lower-left drawing focus
    const glow = ctx.createRadialGradient(w * 0.32, h * 0.78, 20, w * 0.32, h * 0.78, 340);
    glow.addColorStop(0, isDark ? 'rgba(228, 108, 80, 0.28)' : 'rgba(228, 108, 80, 0.20)');
    glow.addColorStop(0.6, isDark ? 'rgba(40, 156, 140, 0.12)' : 'rgba(40, 156, 140, 0.08)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Subtle drafting grid
    ctx.strokeStyle = isDark ? 'rgba(148, 230, 218, 0.11)' : 'rgba(12, 92, 96, 0.10)';
    ctx.lineWidth = 1;
    const step = 64;
    for (let x = step; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 24);
      ctx.lineTo(x, h - 24);
      ctx.stroke();
    }
    for (let y = step; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(24, y);
      ctx.lineTo(w - 24, y);
      ctx.stroke();
    }

    // Minimal corner L registration marks
    ctx.strokeStyle = isDark ? 'rgba(238, 248, 246, 0.45)' : 'rgba(12, 92, 96, 0.38)';
    ctx.lineWidth = 3;
    const m = 48;
    const l = 28;
    // Top-left
    ctx.beginPath(); ctx.moveTo(m, m + l); ctx.lineTo(m, m); ctx.lineTo(m + l, m); ctx.stroke();
    // Top-right
    ctx.beginPath(); ctx.moveTo(w - m - l, m); ctx.lineTo(w - m, m); ctx.lineTo(w - m, m + l); ctx.stroke();
    // Bottom-right
    ctx.beginPath(); ctx.moveTo(w - m - l, h - m); ctx.lineTo(w - m, h - m); ctx.lineTo(w - m, h - m - l); ctx.stroke();

    // Mini floating Color Palette Card (top-left, inspired by moodboard)
    const px = 86;
    const py = 92;
    const pw = 258;
    const ph = 92;
    ctx.fillStyle = isDark ? 'rgba(9, 44, 47, 0.72)' : 'rgba(255, 255, 255, 0.76)';
    ctx.strokeStyle = isDark ? 'rgba(77, 196, 178, 0.55)' : 'rgba(12, 92, 96, 0.25)';
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, px, py, pw, ph, 14);
    ctx.fill();
    ctx.stroke();

    const row1 = ['#072A2D', '#0C5C60', '#117075', '#289C8C', '#4DC4B2', '#A8E2D8'];
    const row2 = ['#B84D34', '#E46C50', '#EE8B73', '#F3B4A4', '#EEF8F6', '#6A9EA0'];
    const sw = 28;
    const gap = 10;
    row1.forEach((col, i) => {
      ctx.fillStyle = col;
      drawRoundedRect(ctx, px + 20 + i * (sw + gap), py + 16, sw, 26, 5);
      ctx.fill();
    });
    row2.forEach((col, i) => {
      ctx.fillStyle = col;
      drawRoundedRect(ctx, px + 20 + i * (sw + gap), py + 50, sw, 26, 5);
      ctx.fill();
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(maxAnisotropy, 8);
  return tex;
}

/** Crisp procedural texture for the secondary media-timeline / wireframe canvas sheet. */
function createTimelineCanvasTexture(maxAnisotropy: number, isDark: boolean): THREE.CanvasTexture {
  const w = 768;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, w, h);

    const bg = ctx.createLinearGradient(0, 0, w, h);
    if (isDark) {
      bg.addColorStop(0, 'rgba(14, 72, 74, 0.50)');
      bg.addColorStop(1, 'rgba(10, 44, 48, 0.34)');
    } else {
      bg.addColorStop(0, 'rgba(182, 226, 220, 0.62)');
      bg.addColorStop(1, 'rgba(232, 245, 243, 0.48)');
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Expressive brush scribble stroke (top-left)
    ctx.strokeStyle = isDark ? 'rgba(116, 224, 208, 0.72)' : 'rgba(12, 92, 96, 0.55)';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(82, 130);
    ctx.quadraticCurveTo(118, 42, 152, 128);
    ctx.quadraticCurveTo(186, 46, 222, 132);
    ctx.quadraticCurveTo(256, 56, 290, 124);
    ctx.stroke();

    // Right-side adjustment sliders
    const sx = 470;
    const sliders = [
      { y: 74, val: 0.72, col: '#4DC4B2' },
      { y: 122, val: 0.42, col: '#E46C50' },
      { y: 170, val: 0.84, col: '#289C8C' },
    ];
    sliders.forEach((s) => {
      ctx.fillStyle = isDark ? 'rgba(238, 248, 246, 0.22)' : 'rgba(12, 92, 96, 0.16)';
      drawRoundedRect(ctx, sx, s.y, 210, 10, 5);
      ctx.fill();

      ctx.fillStyle = s.col;
      drawRoundedRect(ctx, sx, s.y, 210 * s.val, 10, 5);
      ctx.fill();

      ctx.fillStyle = '#EEF8F6';
      ctx.beginPath();
      ctx.arc(sx + 210 * s.val, s.y + 5, 11, 0, Math.PI * 2);
      ctx.fill();
    });

    // Bottom media player bar
    const by = 404;
    ctx.fillStyle = isDark ? 'rgba(7, 36, 39, 0.65)' : 'rgba(255, 255, 255, 0.65)';
    drawRoundedRect(ctx, 56, by - 36, w - 112, 86, 16);
    ctx.fill();

    // Play triangle
    ctx.fillStyle = isDark ? '#EEF8F6' : '#0C5C60';
    ctx.beginPath();
    ctx.moveTo(96, by - 10);
    ctx.lineTo(126, by + 7);
    ctx.lineTo(96, by + 24);
    ctx.closePath();
    ctx.fill();

    // Timeline bar track
    ctx.fillStyle = isDark ? 'rgba(238, 248, 246, 0.22)' : 'rgba(12, 92, 96, 0.20)';
    drawRoundedRect(ctx, 156, by + 2, 392, 10, 5);
    ctx.fill();

    const pGrad = ctx.createLinearGradient(156, 0, 390, 0);
    pGrad.addColorStop(0, '#289C8C');
    pGrad.addColorStop(1, '#E46C50');
    ctx.fillStyle = pGrad;
    drawRoundedRect(ctx, 156, by + 2, 232, 10, 5);
    ctx.fill();

    // Playhead dot
    ctx.fillStyle = '#EEF8F6';
    ctx.beginPath();
    ctx.arc(388, by + 7, 10, 0, Math.PI * 2);
    ctx.fill();

    // Pause bars
    ctx.fillStyle = isDark ? '#EEF8F6' : '#0C5C60';
    ctx.fillRect(584, by - 7, 7, 28);
    ctx.fillRect(600, by - 7, 7, 28);

    // Next double chevron
    ctx.beginPath();
    ctx.moveTo(632, by - 6);
    ctx.lineTo(652, by + 7);
    ctx.lineTo(632, by + 20);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(654, by - 6);
    ctx.lineTo(674, by + 7);
    ctx.lineTo(654, by + 20);
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(maxAnisotropy, 8);
  return tex;
}

/** Smooth gradient card texture for the floating color-picker badge on the lower left. */
function createGradientTileTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createLinearGradient(0, 0, size, size);
    g.addColorStop(0, '#0C5C60');
    g.addColorStop(0.45, '#289C8C');
    g.addColorStop(0.75, '#4DC4B2');
    g.addColorStop(1, '#E46C50');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);

    const g2 = ctx.createRadialGradient(size * 0.25, size * 0.78, 12, size * 0.25, size * 0.78, size * 0.75);
    g2.addColorStop(0, 'rgba(238, 139, 115, 0.85)');
    g2.addColorStop(1, 'rgba(238, 139, 115, 0)');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, size, size);

    // Picker dot indicator
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(size * 0.68, size * 0.34, 22, 0, Math.PI * 2);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(maxAnisotropy, 8);
  return tex;
}

/** Concave 4-point contact spark shape matching Logo_GR center spark. */
function createSparkShape(outerR: number, innerR: number): THREE.Shape {
  const shape = new THREE.Shape();
  const points = 4;
  for (let i = 0; i < points * 2; i++) {
    const angle = (i / (points * 2)) * Math.PI * 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y);
    else {
      const prevAngle = ((i - 1) / (points * 2)) * Math.PI * 2;
      const midAngle = (prevAngle + angle) * 0.5;
      const ctrlR = innerR * 0.45;
      shape.quadraticCurveTo(Math.cos(midAngle) * ctrlR, Math.sin(midAngle) * ctrlR, x, y);
    }
  }
  shape.closePath();
  return shape;
}

/** Build a smooth vertex-colored glowing tube following a 3D Bézier curve. */
function createGradientTube(
  curve: THREE.Curve<THREE.Vector3>,
  tubularSegments: number,
  radius: number,
  colorStart: number,
  colorMid: number,
  colorEnd: number,
): THREE.TubeGeometry {
  const geo = new THREE.TubeGeometry(curve, tubularSegments, radius, 12, false);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const colors = new Float32Array(pos.count * 3);
  const c0 = new THREE.Color(colorStart);
  const c1 = new THREE.Color(colorMid);
  const c2 = new THREE.Color(colorEnd);
  const cTmp = new THREE.Color();

  const radialSegs = 12;
  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments;
    if (t < 0.5) {
      cTmp.copy(c0).lerp(c1, t * 2);
    } else {
      cTmp.copy(c1).lerp(c2, (t - 0.5) * 2);
    }
    for (let j = 0; j <= radialSegs; j++) {
      const idx = i * (radialSegs + 1) + j;
      if (idx < pos.count) {
        colors[idx * 3] = cTmp.r;
        colors[idx * 3 + 1] = cTmp.g;
        colors[idx * 3 + 2] = cTmp.b;
      }
    }
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geo;
}

function HeroMultimedia3DInner({ theme, className = '' }: HeroMultimedia3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let envTarget: THREE.WebGLRenderTarget | null = null;
    let frameId = 0;
    let disposed = false;
    let cleanupListeners = () => {};

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });

      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);

      const width = Math.max(container.clientWidth, 260);
      const height = Math.max(container.clientHeight, 260);
      renderer.setSize(width, height, false);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 50);
      camera.position.set(0, 0.2, 7.6);

    // Studio IBL environment for brushed titanium, coral accents, and glass speculars
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Balanced 3-point warm/cool studio lighting
    const hemiLight = new THREE.HemisphereLight(0xdff4f2, 0x1e3537, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1e3, 2.3);
    keyLight.position.set(4.5, 5.8, 5.4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x4dc4b2, 1.9);
    rimLight.position.set(-5.0, 2.5, -3.2);
    scene.add(rimLight);

    const nibSparkLight = new THREE.PointLight(0xe46c50, 2.4, 5.5, 2);
    nibSparkLight.position.set(-0.55, -0.58, 0.65);
    scene.add(nibSparkLight);

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };
    const trackTex = <T extends THREE.Texture>(t: T): T => {
      textures.push(t);
      return t;
    };

    const maxAniso = Math.min(Math.max(renderer.capabilities.getMaxAnisotropy() || 1, 1), 8);
    const mainCanvasLightTex = trackTex(createMainCanvasTexture(maxAniso, false));
    const mainCanvasDarkTex = trackTex(createMainCanvasTexture(maxAniso, true));
    const timelineLightTex = trackTex(createTimelineCanvasTexture(maxAniso, false));
    const timelineDarkTex = trackTex(createTimelineCanvasTexture(maxAniso, true));
    const gradientTileTex = trackTex(createGradientTileTexture(maxAniso));

    // ---- Materials matching Logo_GR palette (#0C5C60, #289C8C, #4DC4B2, #E46C50) ----
    const mattePolymerMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0b3639,
        metalness: 0.14,
        roughness: 0.68,
      }),
    );

    const ergonomicGripMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x072629,
        metalness: 0.08,
        roughness: 0.82,
      }),
    );

    const brushedTitaniumMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x9ec0be,
        metalness: 0.92,
        roughness: 0.22,
        clearcoat: 0.35,
        clearcoatRoughness: 0.22,
      }),
    );

    const upperBarrelMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x0f5a5e,
        metalness: 0.74,
        roughness: 0.28,
        clearcoat: 0.4,
        clearcoatRoughness: 0.25,
      }),
    );

    const coralBrassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xe46c50,
        metalness: 0.82,
        roughness: 0.24,
        clearcoat: 0.6,
      }),
    );

    const emissiveJadeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x4dc4b2,
        emissive: 0x289c8c,
        emissiveIntensity: 1.55,
        metalness: 0.2,
        roughness: 0.2,
      }),
    );

    const emissiveCoralMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xee8b73,
        emissive: 0xe46c50,
        emissiveIntensity: 1.4,
        metalness: 0.18,
        roughness: 0.18,
      }),
    );

    const mainSheetMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        map: themeRef.current === 'dark' ? mainCanvasDarkTex : mainCanvasLightTex,
        color: 0xffffff,
        metalness: 0.05,
        roughness: 0.14,
        clearcoat: 0.9,
        clearcoatRoughness: 0.08,
        transparent: true,
        opacity: 0.94,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );

    const rearSheetMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x165e62,
        metalness: 0.08,
        roughness: 0.26,
        clearcoat: 0.5,
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );

    const timelineSheetMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        map: themeRef.current === 'dark' ? timelineDarkTex : timelineLightTex,
        color: 0xffffff,
        metalness: 0.04,
        roughness: 0.18,
        clearcoat: 0.75,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );

    const rimJadeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x4dc4b2,
        emissive: 0x1d7569,
        emissiveIntensity: 0.85,
        metalness: 0.35,
        roughness: 0.22,
      }),
    );

    const rimSubtleMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x289c8c,
        emissive: 0x0c4c4f,
        emissiveIntensity: 0.45,
        metalness: 0.4,
        roughness: 0.3,
        transparent: true,
        opacity: 0.72,
      }),
    );

    const bezierTubeMat = trackMat(
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        emissive: 0x165e62,
        emissiveIntensity: 0.25,
        metalness: 0.1,
        roughness: 0.22,
        toneMapped: false,
      }),
    );

    const nodeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xeef8f6,
        emissive: 0x4dc4b2,
        emissiveIntensity: 0.9,
        metalness: 0.15,
        roughness: 0.18,
      }),
    );

    const handleLineMat = trackMat(
      new THREE.LineBasicMaterial({
        color: 0x4dc4b2,
        transparent: true,
        opacity: 0.8,
      }),
    );

    const wireframeAccentMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0x4dc4b2,
        wireframe: true,
        transparent: true,
        opacity: 0.55,
      }),
    );

    // Master assembly group — sized generously yet cleanly clear of container edges
    const rootGroup = new THREE.Group();
    rootGroup.scale.setScalar(0.8);
    scene.add(rootGroup);

    // ------------------------------------------------------------------
    // 1. LAYERED FLOATING CURVED FROSTED-GLASS CANVAS SHEETS
    // ------------------------------------------------------------------
    const mainW = 2.95;
    const mainH = 2.02;
    const mainBend = (x: number, y: number) => canvasSurfaceZ(x, y, mainW, mainH);

    const canvasAssembly = new THREE.Group();
    canvasAssembly.rotation.set(-0.14, 0.22, 0.11);
    canvasAssembly.position.set(-0.12, 0.1, 0.05);
    rootGroup.add(canvasAssembly);

    // Front primary frosted canvas sheet
    const mainSheetGeo = trackGeo(createCurvedSheetGeometry(mainW, mainH, 28, 20, mainBend, 0.16));
    const mainSheet = new THREE.Mesh(mainSheetGeo, mainSheetMat);
    mainSheet.renderOrder = 2;
    canvasAssembly.add(mainSheet);

    // Glowing jade border tube around primary canvas
    const mainBorderGeo = trackGeo(createCurvedBorderTube(mainW, mainH, 0.16, 0.017, mainBend));
    const mainBorder = new THREE.Mesh(mainBorderGeo, rimJadeMat);
    mainBorder.renderOrder = 3;
    canvasAssembly.add(mainBorder);

    // Secondary stacked frosted sheet behind primary (matches "Layered Canvas Sheets" detail)
    const rearW = 2.86;
    const rearH = 1.94;
    const rearBend = (x: number, y: number) => canvasSurfaceZ(x, y, rearW, rearH);
    const rearSheetGeo = trackGeo(createCurvedSheetGeometry(rearW, rearH, 22, 16, rearBend, 0.16));
    const rearSheet = new THREE.Mesh(rearSheetGeo, rearSheetMat);
    rearSheet.position.set(-0.22, -0.16, -0.26);
    rearSheet.rotation.z = -0.09;
    rearSheet.renderOrder = 1;
    canvasAssembly.add(rearSheet);

    const rearBorderGeo = trackGeo(createCurvedBorderTube(rearW, rearH, 0.16, 0.011, rearBend));
    const rearBorder = new THREE.Mesh(rearBorderGeo, rimSubtleMat);
    rearBorder.position.copy(rearSheet.position);
    rearBorder.rotation.copy(rearSheet.rotation);
    rearBorder.renderOrder = 1;
    canvasAssembly.add(rearBorder);

    // ------------------------------------------------------------------
    // 2. LOWER-RIGHT FLOATING MEDIA TIMELINE & 3D WIREFRAME SHEET
    // ------------------------------------------------------------------
    const tlW = 1.88;
    const tlH = 1.24;
    const tlBend = (x: number, y: number) => -0.07 * (x * x) + 0.04 * (y * y);
    const tlGroup = new THREE.Group();
    tlGroup.position.set(1.06, -0.82, -0.58);
    tlGroup.rotation.set(0.16, -0.1, -0.14);
    canvasAssembly.add(tlGroup);

    const tlSheetGeo = trackGeo(createCurvedSheetGeometry(tlW, tlH, 18, 12, tlBend, 0.12));
    const tlSheet = new THREE.Mesh(tlSheetGeo, timelineSheetMat);
    tlSheet.renderOrder = 0;
    tlGroup.add(tlSheet);

    const tlBorderGeo = trackGeo(createCurvedBorderTube(tlW, tlH, 0.12, 0.012, tlBend));
    const tlBorder = new THREE.Mesh(tlBorderGeo, rimSubtleMat);
    tlBorder.renderOrder = 0;
    tlGroup.add(tlBorder);

    // Floating wireframe 3D primitives resting over the timeline sheet
    const wireSphereGeo = trackGeo(new THREE.SphereGeometry(0.24, 14, 10));
    const wireSphere = new THREE.Mesh(wireSphereGeo, wireframeAccentMat);
    wireSphere.position.set(-0.22, -0.06, 0.24);
    tlGroup.add(wireSphere);

    const wireCubeGeo = trackGeo(new THREE.BoxGeometry(0.26, 0.26, 0.26));
    const wireCube = new THREE.Mesh(wireCubeGeo, wireframeAccentMat);
    wireCube.position.set(0.42, 0.14, 0.26);
    wireCube.rotation.set(0.4, 0.6, 0.2);
    tlGroup.add(wireCube);

    const miniTorusGeo = trackGeo(new THREE.TorusGeometry(0.16, 0.05, 12, 28));
    const miniTorus = new THREE.Mesh(miniTorusGeo, brushedTitaniumMat);
    miniTorus.position.set(0.32, -0.16, 0.28);
    miniTorus.rotation.set(0.9, 0.35, 0.2);
    tlGroup.add(miniTorus);

    // ------------------------------------------------------------------
    // 3. GLOWING VECTOR BÉZIER CURVE, ANCHOR NODES & HANDLES ON CANVAS
    // ------------------------------------------------------------------
    const zOn = (x: number, y: number, lift = 0.045) => mainBend(x, y) + lift;
    const pContact = new THREE.Vector3(-0.56, -0.66, zOn(-0.56, -0.66, 0.05));
    const pC1 = new THREE.Vector3(-1.05, -0.18, zOn(-1.05, -0.18, 0.07));
    const pC2 = new THREE.Vector3(-0.22, 0.36, zOn(-0.22, 0.36, 0.075));
    const pEnd = new THREE.Vector3(0.68, 0.38, zOn(0.68, 0.38, 0.06));

    const vectorCurve = new THREE.CubicBezierCurve3(pContact, pC1, pC2, pEnd);
    const vectorTubeGeo = trackGeo(
      createGradientTube(vectorCurve, 72, 0.026, 0xe46c50, 0xee8b73, 0x4dc4b2),
    );
    const vectorTube = new THREE.Mesh(vectorTubeGeo, bezierTubeMat);
    vectorTube.renderOrder = 4;
    canvasAssembly.add(vectorTube);

    // Anchor node cubes along the Bézier curve
    const nodeBoxGeo = trackGeo(new THREE.BoxGeometry(0.088, 0.088, 0.052));
    const anchorPositions = [
      pContact,
      vectorCurve.getPoint(0.36),
      vectorCurve.getPoint(0.72),
      pEnd,
    ];
    anchorPositions.forEach((p, idx) => {
      const node = new THREE.Mesh(nodeBoxGeo, idx === 0 ? emissiveCoralMat : nodeMat);
      node.position.copy(p);
      node.rotation.z = idx * 0.2;
      node.renderOrder = 5;
      canvasAssembly.add(node);
    });

    // Tangent handle line + endpoint spheres on middle control point
    const midPt = vectorCurve.getPoint(0.36);
    const tan = vectorCurve.getTangent(0.36).normalize();
    _vA.copy(midPt).addScaledVector(tan, -0.44);
    _vB.copy(midPt).addScaledVector(tan, 0.44);
    _vA.z = zOn(_vA.x, _vA.y, 0.065);
    _vB.z = zOn(_vB.x, _vB.y, 0.065);
    const handleLineGeo = trackGeo(new THREE.BufferGeometry().setFromPoints([_vA, _vB]));
    const handleLine = new THREE.Line(handleLineGeo, handleLineMat);
    handleLine.renderOrder = 4;
    canvasAssembly.add(handleLine);

    const handleSphereGeo = trackGeo(new THREE.SphereGeometry(0.036, 12, 12));
    const handleDotA = new THREE.Mesh(handleSphereGeo, emissiveJadeMat);
    handleDotA.position.copy(_vA);
    const handleDotB = new THREE.Mesh(handleSphereGeo, emissiveCoralMat);
    handleDotB.position.copy(_vB);
    canvasAssembly.add(handleDotA, handleDotB);

    // Nib contact spark cluster (sits right under the stylus tip)
    const sparkGroup = new THREE.Group();
    sparkGroup.position.copy(pContact);
    canvasAssembly.add(sparkGroup);

    const sparkCoreGeo = trackGeo(new THREE.SphereGeometry(0.068, 16, 16));
    const sparkCoreMat = trackMat(
      new THREE.MeshBasicMaterial({ color: 0xfff5f0, toneMapped: false }),
    );
    const sparkCore = new THREE.Mesh(sparkCoreGeo, sparkCoreMat);
    sparkCore.renderOrder = 6;
    sparkGroup.add(sparkCore);

    const sparkStarGeo = trackGeo(
      new THREE.ExtrudeGeometry(createSparkShape(0.24, 0.045), {
        depth: 0.015,
        bevelEnabled: false,
      }),
    );
    sparkStarGeo.center();
    const sparkStar = new THREE.Mesh(sparkStarGeo, emissiveCoralMat);
    sparkStar.position.z = 0.01;
    sparkStar.renderOrder = 6;
    sparkGroup.add(sparkStar);

    const rippleRingGeo = trackGeo(new THREE.TorusGeometry(0.18, 0.012, 10, 40));
    const rippleRingMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xe46c50,
        transparent: true,
        opacity: 0.72,
        toneMapped: false,
      }),
    );
    const rippleRing = new THREE.Mesh(rippleRingGeo, rippleRingMat);
    rippleRing.renderOrder = 5;
    sparkGroup.add(rippleRing);

    // ------------------------------------------------------------------
    // 4. HERO STYLUS PEN (Ergonomic LatheGeometry + Buttons + Glowing Rings)
    // Pivoted exactly at the nib tip (0,0,0) sitting flush on pContact!
    // ------------------------------------------------------------------
    const stylusGroup = new THREE.Group();
    stylusGroup.position.copy(pContact);
    // Natural drawing angle matching the moodboard composition
    stylusGroup.rotation.set(0.46, 0.14, -0.58);
    canvasAssembly.add(stylusGroup);

    // 4a. Precision metallic nib tip (0 -> 0.13)
    const nibPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.024, 0.06),
      new THREE.Vector2(0.048, 0.13),
      new THREE.Vector2(0.036, 0.13),
    ];
    const nibGeo = trackGeo(new THREE.LatheGeometry(nibPts, 24));
    const nibMesh = new THREE.Mesh(nibGeo, brushedTitaniumMat);
    stylusGroup.add(nibMesh);

    // 4b. Front matte polymer nose cone (0.12 -> 0.44)
    const conePts = [
      new THREE.Vector2(0.042, 0.12),
      new THREE.Vector2(0.088, 0.24),
      new THREE.Vector2(0.132, 0.40),
      new THREE.Vector2(0.140, 0.45),
    ];
    const coneGeo = trackGeo(new THREE.LatheGeometry(conePts, 32));
    const coneMesh = new THREE.Mesh(coneGeo, mattePolymerMat);
    stylusGroup.add(coneMesh);

    // 4c. Front glowing jade collar ring (around y = 0.455)
    const frontCollarGeo = trackGeo(new THREE.TorusGeometry(0.138, 0.015, 12, 36));
    frontCollarGeo.rotateX(Math.PI / 2);
    const frontCollar = new THREE.Mesh(frontCollarGeo, emissiveJadeMat);
    frontCollar.position.y = 0.455;
    stylusGroup.add(frontCollar);

    // 4d. Ergonomic rubberized grip sleeve (subtle contoured swell, 0.47 -> 1.38)
    const gripPts = [
      new THREE.Vector2(0.140, 0.47),
      new THREE.Vector2(0.156, 0.72),
      new THREE.Vector2(0.160, 0.96),
      new THREE.Vector2(0.152, 1.24),
      new THREE.Vector2(0.144, 1.38),
    ];
    const gripGeo = trackGeo(new THREE.LatheGeometry(gripPts, 36));
    const gripMesh = new THREE.Mesh(gripGeo, ergonomicGripMat);
    stylusGroup.add(gripMesh);

    // 4e. Dual sculpted side rocker buttons on ergonomic grip
    const buttonBaseGeo = trackGeo(new THREE.CapsuleGeometry(0.036, 0.34, 8, 12));
    const buttonBase = new THREE.Mesh(buttonBaseGeo, mattePolymerMat);
    buttonBase.position.set(-0.04, 0.94, 0.148);
    buttonBase.rotation.z = 0.02;
    stylusGroup.add(buttonBase);

    const buttonCapGeo = trackGeo(new THREE.CapsuleGeometry(0.024, 0.11, 6, 10));
    const buttonTop = new THREE.Mesh(buttonCapGeo, brushedTitaniumMat);
    buttonTop.position.set(-0.042, 1.05, 0.17);
    const buttonBot = new THREE.Mesh(buttonCapGeo, brushedTitaniumMat);
    buttonBot.position.set(-0.042, 0.84, 0.17);
    stylusGroup.add(buttonTop, buttonBot);

    // 4f. Prominent mid glowing jade ring (signature detail from moodboard)
    const midCollarGeo = trackGeo(new THREE.TorusGeometry(0.143, 0.018, 14, 40));
    midCollarGeo.rotateX(Math.PI / 2);
    const midCollar = new THREE.Mesh(midCollarGeo, emissiveJadeMat);
    midCollar.position.y = 1.40;
    stylusGroup.add(midCollar);

    // 4g. Upper brushed teal barrel (1.42 -> 2.18)
    const barrelPts = [
      new THREE.Vector2(0.142, 1.42),
      new THREE.Vector2(0.140, 1.78),
      new THREE.Vector2(0.132, 2.18),
    ];
    const barrelGeo = trackGeo(new THREE.LatheGeometry(barrelPts, 32));
    const barrelMesh = new THREE.Mesh(barrelGeo, upperBarrelMat);
    stylusGroup.add(barrelMesh);

    // 4h. Warm coral-copper accent band (replacing moodboard's warm brass band)
    const brassBandGeo = trackGeo(new THREE.CylinderGeometry(0.137, 0.137, 0.048, 36));
    const brassBand = new THREE.Mesh(brassBandGeo, coralBrassMat);
    brassBand.position.y = 1.98;
    stylusGroup.add(brassBand);

    // 4i. Brushed titanium tail section (2.18 -> 2.86)
    const tailPts = [
      new THREE.Vector2(0.132, 2.18),
      new THREE.Vector2(0.124, 2.58),
      new THREE.Vector2(0.106, 2.86),
      new THREE.Vector2(0.088, 2.90),
    ];
    const tailGeo = trackGeo(new THREE.LatheGeometry(tailPts, 32));
    const tailMesh = new THREE.Mesh(tailGeo, brushedTitaniumMat);
    stylusGroup.add(tailMesh);

    // 4j. Tail eraser / click cap
    const capGeo = trackGeo(new THREE.CapsuleGeometry(0.084, 0.10, 10, 20));
    const capMesh = new THREE.Mesh(capGeo, mattePolymerMat);
    capMesh.position.y = 2.94;
    stylusGroup.add(capMesh);

    // Subtle stylus point light attached near mid ring for metallic sheen
    const penRingLight = new THREE.PointLight(0x4dc4b2, 1.2, 2.5, 2);
    penRingLight.position.set(0.25, 1.38, 0.45);
    stylusGroup.add(penRingLight);

    // ------------------------------------------------------------------
    // 5. SUPPORTING MULTIMEDIA ACCENTS (Swatch Fan + Color Picker Tile)
    // ------------------------------------------------------------------
    // 5a. Fanned Color Swatch Deck (top-right behind canvas)
    const swatchFanGroup = new THREE.Group();
    swatchFanGroup.position.set(1.62, 0.72, -0.32);
    swatchFanGroup.rotation.set(0.08, -0.18, -0.08);
    canvasAssembly.add(swatchFanGroup);

    const swatchCardGeo = trackGeo(new THREE.BoxGeometry(0.22, 0.66, 0.022));
    const swatchColors = [0x072a2d, 0x0c5c60, 0x289c8c, 0x4dc4b2, 0xe46c50];
    swatchColors.forEach((hex, idx) => {
      const m = trackMat(
        new THREE.MeshStandardMaterial({
          color: hex,
          metalness: 0.12,
          roughness: 0.35,
        }),
      );
      const cardPivot = new THREE.Group();
      cardPivot.rotation.z = -0.12 - idx * 0.24;
      cardPivot.position.z = idx * 0.024;
      const card = new THREE.Mesh(swatchCardGeo, m);
      card.position.y = 0.24;
      cardPivot.add(card);
      swatchFanGroup.add(cardPivot);
    });
    const pinGeo = trackGeo(new THREE.CylinderGeometry(0.036, 0.036, 0.15, 16));
    pinGeo.rotateX(Math.PI / 2);
    const pinMesh = new THREE.Mesh(pinGeo, brushedTitaniumMat);
    pinMesh.position.z = 0.05;
    swatchFanGroup.add(pinMesh);

    // 5b. Floating Color-Picker Badge (lower-left, tethered to canvas)
    const pickerGroup = new THREE.Group();
    pickerGroup.position.set(-1.66, -0.58, 0.34);
    pickerGroup.rotation.set(0.08, 0.24, 0.06);
    canvasAssembly.add(pickerGroup);

    const pickerFrameGeo = trackGeo(new THREE.BoxGeometry(0.38, 0.38, 0.055));
    const pickerFrame = new THREE.Mesh(pickerFrameGeo, upperBarrelMat);
    pickerGroup.add(pickerFrame);

    const pickerFaceGeo = trackGeo(new THREE.PlaneGeometry(0.29, 0.29));
    const pickerFaceMat = trackMat(
      new THREE.MeshBasicMaterial({ map: gradientTileTex, toneMapped: false }),
    );
    const pickerFace = new THREE.Mesh(pickerFaceGeo, pickerFaceMat);
    pickerFace.position.z = 0.031;
    pickerGroup.add(pickerFace);

    // Subtle tether line linking picker tile to the front canvas border
    const tetherPts = [
      new THREE.Vector3(-1.46, -0.58, 0.32),
      new THREE.Vector3(-1.12, -0.56, zOn(-1.12, -0.56, 0.03)),
    ];
    const tetherGeo = trackGeo(new THREE.BufferGeometry().setFromPoints(tetherPts));
    const tetherLine = new THREE.Line(tetherGeo, handleLineMat);
    canvasAssembly.add(tetherLine);

    // ------------------------------------------------------------------
    // 6. AMBIENT FLOATING SPARK PARTICLES (InstancedMesh)
    // ------------------------------------------------------------------
    const sparkCount = 26;
    const moteGeo = trackGeo(new THREE.OctahedronGeometry(0.034, 0));
    const moteMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.72,
      }),
    );
    const moteInst = new THREE.InstancedMesh(moteGeo, moteMat, sparkCount);
    const moteData: { x: number; y: number; z: number; s: number; phase: number }[] = [];
    const cJade = new THREE.Color(0x4dc4b2);
    const cCoral = new THREE.Color(0xe46c50);

    for (let i = 0; i < sparkCount; i++) {
      // Deterministic golden-angle scatter around the canvas
      const angle = i * 2.39996;
      const radius = 1.45 + (i % 5) * 0.24;
      const x = Math.cos(angle) * radius;
      const y = (Math.sin(angle * 1.3) * 0.95) + 0.05;
      const z = ((i % 7) - 3) * 0.28;
      const s = 0.65 + (i % 4) * 0.28;
      moteData.push({ x, y, z, s, phase: i * 0.7 });

      _dummy.position.set(x, y, z);
      _dummy.scale.setScalar(s);
      _dummy.updateMatrix();
      moteInst.setMatrixAt(i, _dummy.matrix);
      moteInst.setColorAt(i, i % 3 === 0 ? cCoral : cJade);
    }
    moteInst.instanceMatrix.needsUpdate = true;
    if (moteInst.instanceColor) moteInst.instanceColor.needsUpdate = true;
    moteInst.computeBoundingSphere();
    rootGroup.add(moteInst);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // ---- Drag-only rotation & click stylus-pulse interaction ----
    let isDragging = false;
    let pointerDownX = 0;
    let pointerDownY = 0;
    let dragDist = 0;
    let dragRotY = 0;
    let dragRotX = 0;
    let velX = 0;
    let velY = 0;
    let pulse = 0;

    const domEl = renderer.domElement;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
      dragDist = 0;
      domEl.setPointerCapture?.(e.pointerId);
    };

    const onPointerMoveLocal = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - pointerDownX;
      const dy = e.clientY - pointerDownY;
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
      dragDist += Math.hypot(dx, dy);
      velY = dx * 0.009;
      velX = dy * 0.007;
      dragRotY += velY;
      dragRotX = THREE.MathUtils.clamp(dragRotX + velX, -0.85, 0.85);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      domEl.releasePointerCapture?.(e.pointerId);
      // Short click triggers stylus contact pulse
      if (dragDist < 8) {
        pulse = 1.0;
      }
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
    };
    domEl.addEventListener('pointerdown', onPointerDown);
    domEl.addEventListener('pointermove', onPointerMoveLocal);
    domEl.addEventListener('pointerup', onPointerUp);
    domEl.addEventListener('pointercancel', onPointerUp);
    domEl.addEventListener('webglcontextlost', onContextLost);

    cleanupListeners = () => {
      domEl.removeEventListener('pointerdown', onPointerDown);
      domEl.removeEventListener('pointermove', onPointerMoveLocal);
      domEl.removeEventListener('pointerup', onPointerUp);
      domEl.removeEventListener('pointercancel', onPointerUp);
      domEl.removeEventListener('webglcontextlost', onContextLost);
    };

    // ResizeObserver
    resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || !renderer || disposed) return;
      const w = Math.max(Math.round(entry.contentRect.width), 200);
      const h = Math.max(Math.round(entry.contentRect.height), 200);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    });
    resizeObserver.observe(container);

    // Theme switch without WebGL teardown
    let appliedTheme: 'light' | 'dark' | null = null;
    const syncTheme = () => {
      const cur = themeRef.current;
      if (cur === appliedTheme) return;
      appliedTheme = cur;
      if (cur === 'dark') {
        mainSheetMat.map = mainCanvasDarkTex;
        mainSheetMat.needsUpdate = true;
        timelineSheetMat.map = timelineDarkTex;
        timelineSheetMat.needsUpdate = true;
        rearSheetMat.color.setHex(0x135c60);
        rearSheetMat.opacity = 0.28;
        rimJadeMat.color.setHex(0x4dc4b2);
        rimJadeMat.emissive.setHex(0x289c8c);
        rimJadeMat.emissiveIntensity = 1.1;
        rimSubtleMat.color.setHex(0x31b3a1);
        rimSubtleMat.opacity = 0.72;
        hemiLight.color.setHex(0xc8f0ec);
        hemiLight.groundColor.setHex(0x0b2629);
        hemiLight.intensity = 1.05;
        keyLight.intensity = 2.4;
        rimLight.intensity = 2.25;
        nibSparkLight.intensity = 3.0;
        penRingLight.intensity = 1.6;
        upperBarrelMat.color.setHex(0x136d72);
        mattePolymerMat.color.setHex(0x113d40);
        ergonomicGripMat.color.setHex(0x09292c);
        wireframeAccentMat.opacity = 0.62;
      } else {
        mainSheetMat.map = mainCanvasLightTex;
        mainSheetMat.needsUpdate = true;
        timelineSheetMat.map = timelineLightTex;
        timelineSheetMat.needsUpdate = true;
        rearSheetMat.color.setHex(0x0c5c60);
        rearSheetMat.opacity = 0.16;
        rimJadeMat.color.setHex(0x0c5c60);
        rimJadeMat.emissive.setHex(0x289c8c);
        rimJadeMat.emissiveIntensity = 0.55;
        rimSubtleMat.color.setHex(0x0c5c60);
        rimSubtleMat.opacity = 0.45;
        hemiLight.color.setHex(0xeaf7f6);
        hemiLight.groundColor.setHex(0x284e50);
        hemiLight.intensity = 1.0;
        keyLight.intensity = 2.15;
        rimLight.intensity = 1.5;
        nibSparkLight.intensity = 2.0;
        penRingLight.intensity = 1.0;
        upperBarrelMat.color.setHex(0x0c5c60);
        mattePolymerMat.color.setHex(0x0b3639);
        ergonomicGripMat.color.setHex(0x072629);
        wireframeAccentMat.opacity = 0.58;
      }
    };

    // Animation loop (paced on software WebGL)
    let lastTime = performance.now();
    let elapsed = 0;

    let currentRotX = 0.12;
    let currentRotY = -0.22;

    const activeRenderer = renderer;
    function afterDraw(cb: () => void) {
      const gl = activeRenderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!prefersReducedMotion) {
        elapsed += delta;
      }

      syncTheme();

      // Drag momentum decay — holds user's chosen viewing angle
      if (!isDragging) {
        dragRotY += velY;
        dragRotX = THREE.MathUtils.clamp(dragRotX + velX, -1.0, 1.0);
        velX = THREE.MathUtils.damp(velX, 0, 5.0, delta);
        velY = THREE.MathUtils.damp(velY, 0, 5.0, delta);
      }

      const targetY = -0.22 + dragRotY + Math.sin(elapsed * 0.42) * 0.07;
      const targetX = 0.12 + dragRotX + Math.cos(elapsed * 0.36) * 0.04;

      currentRotY = THREE.MathUtils.damp(currentRotY, targetY, 7, delta);
      currentRotX = THREE.MathUtils.damp(currentRotX, targetX, 7, delta);

      rootGroup.rotation.y = currentRotY;
      rootGroup.rotation.x = currentRotX;
      rootGroup.position.y = Math.sin(elapsed * 1.05) * 0.07;

      // Subtle stylus drawing micro-hover & click pulse tap
      pulse = THREE.MathUtils.damp(pulse, 0, 4.2, delta);
      const nibLift = Math.abs(Math.sin(elapsed * 1.8)) * 0.018 + pulse * 0.045;
      stylusGroup.position.z = pContact.z + nibLift;
      stylusGroup.rotation.z = -0.58 + Math.sin(elapsed * 0.9) * 0.035;

      // Contact spark & expanding ripple ring
      sparkStar.rotation.z = elapsed * 0.65 + pulse * Math.PI * 0.5;
      const sparkScale = 0.95 + Math.sin(elapsed * 3.2) * 0.12 + pulse * 0.55;
      sparkStar.scale.setScalar(sparkScale);

      const waveT = (elapsed * 0.65) % 1;
      const rippleScale = 0.7 + waveT * 1.4 + pulse * 0.8;
      rippleRing.scale.setScalar(rippleScale);
      rippleRingMat.opacity = (1 - waveT) * (0.58 + pulse * 0.38);

      // Gentle float for satellite elements
      pickerGroup.position.y = -0.58 + Math.sin(elapsed * 1.3 + 0.8) * 0.055;
      swatchFanGroup.position.y = 0.72 + Math.cos(elapsed * 1.15 + 1.5) * 0.05;
      wireSphere.rotation.y = elapsed * 0.45;
      wireCube.rotation.x = 0.4 + elapsed * 0.42;
      wireCube.rotation.y = 0.6 + elapsed * 0.5;
      miniTorus.rotation.z = 0.2 + elapsed * 0.55;

      // Drift ambient sparks gently
      for (let i = 0; i < sparkCount; i++) {
        const d = moteData[i];
        _dummy.position.set(
          d.x,
          d.y + Math.sin(elapsed * 0.9 + d.phase) * 0.08,
          d.z,
        );
        _dummy.rotation.set(elapsed * 0.4 + d.phase, elapsed * 0.3, 0);
        _dummy.scale.setScalar(d.s);
        _dummy.updateMatrix();
        moteInst.setMatrixAt(i, _dummy.matrix);
      }
      moteInst.instanceMatrix.needsUpdate = true;

      try {
        activeRenderer.render(scene, camera);
      } catch (err) {
        console.error('[HeroMultimedia3D] render error:', err);
        disposed = true;
        return;
      }

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    syncTheme();
    tick();
    } catch (err) {
      console.error('[HeroMultimedia3D] init error:', err);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver?.disconnect();
      cleanupListeners();

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget?.dispose();
      if (renderer) {
        const el = renderer.domElement;
        renderer.dispose();
        if (el.parentNode === container) {
          container.removeChild(el);
        }
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D stylus pen and floating canvas sculpture"
      className={`select-none touch-none ${className}`}
    />
  );
}

export function HeroMultimedia3D(props: HeroMultimedia3DProps) {
  return (
    <Hero3DErrorBoundary>
      <HeroMultimedia3DInner {...props} />
    </Hero3DErrorBoundary>
  );
}
