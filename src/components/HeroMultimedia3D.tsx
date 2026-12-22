import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface HeroMultimedia3DProps {
  theme: 'light' | 'dark';
  className?: string;
}

const MAX_BLADE_ANGLE = 0.62;
const MIN_BLADE_ANGLE = 0.14;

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

function createLensRingTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const width = 1024;
  const height = 128;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#0B4E52';
    ctx.fillRect(0, 0, width, height);

    // Subtle brushed horizontal grain
    for (let y = 0; y < height; y += 2) {
      ctx.fillStyle = y % 4 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.04)';
      ctx.fillRect(0, y, width, 1);
    }

    // Precision tick marks
    const ticks = 64;
    for (let i = 0; i < ticks; i++) {
      const x = (i / ticks) * width;
      const major = i % 8 === 0;
      ctx.fillStyle = major ? 'rgba(235, 248, 246, 0.72)' : 'rgba(235, 248, 246, 0.30)';
      ctx.fillRect(x, major ? 16 : 26, major ? 2.5 : 1.5, major ? 22 : 12);
    }

    // Engraved lens specification text
    ctx.fillStyle = 'rgba(238, 248, 246, 0.86)';
    ctx.font = '600 22px "IBM Plex Mono", monospace';
    ctx.textBaseline = 'middle';
    const labels = ['50mm f/1.4', 'GRN MULTIMEDIA', '4K 60FPS', 'BNSP CERTIFIED'];
    labels.forEach((label, idx) => {
      const x = (idx / labels.length) * width + 24;
      ctx.fillText(label, x, 78);
    });

    // Subtle coral index mark
    ctx.fillStyle = '#E46C50';
    ctx.fillRect(14, 102, 22, 6);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.anisotropy = Math.min(maxAnisotropy, 8);
  return texture;
}

function createStarShape(outerR: number, innerR: number): THREE.Shape {
  const shape = new THREE.Shape();
  const points = 4;
  for (let i = 0; i < points * 2; i++) {
    const angle = (i / (points * 2)) * Math.PI * 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y);
    else {
      // Slightly concave curves to echo the Logo_GR central spark
      const prevAngle = ((i - 1) / (points * 2)) * Math.PI * 2;
      const midAngle = (prevAngle + angle) * 0.5;
      const ctrlR = innerR * 0.72;
      shape.quadraticCurveTo(
        Math.cos(midAngle) * ctrlR,
        Math.sin(midAngle) * ctrlR,
        x,
        y,
      );
    }
  }
  shape.closePath();
  return shape;
}

function createPlayShape(size: number): THREE.Shape {
  const shape = new THREE.Shape();
  shape.moveTo(-size * 0.55, -size * 0.72);
  shape.lineTo(size * 0.78, 0);
  shape.lineTo(-size * 0.55, size * 0.72);
  shape.closePath();
  return shape;
}

function createApertureBladeShape(): THREE.Shape {
  const shape = new THREE.Shape();
  shape.moveTo(0.08, -0.05);
  shape.lineTo(0.92, -0.22);
  shape.lineTo(1.06, 0.24);
  shape.lineTo(0.28, 0.56);
  shape.closePath();
  return shape;
}

const _dummy = new THREE.Object3D();

export function HeroMultimedia3D({
  theme,
  className = '',
}: HeroMultimedia3DProps) {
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

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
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
    camera.position.set(0, 0.15, 7.0);

    // Studio IBL environment for metallic & glass reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Balanced 3-point warm/cool studio lighting
    const hemiLight = new THREE.HemisphereLight(0xdff4f2, 0x1e3537, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1e3, 2.2);
    keyLight.position.set(4.5, 5.2, 5.0);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x4dc4b2, 1.8);
    rimLight.position.set(-4.8, 2.2, -3.5);
    scene.add(rimLight);

    const coralAccentLight = new THREE.PointLight(0xe46c50, 2.4, 12, 2);
    coralAccentLight.position.set(0.2, -0.4, 2.8);
    scene.add(coralAccentLight);

    // Collect disposable resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const lensRingTex = createLensRingTexture(maxAniso);
    textures.push(lensRingTex);

    // Materials matching Logo_GR palette (#0C5C60, #289C8C, #E46C50)
    const deepTealMetal = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0c5c60,
        metalness: 0.78,
        roughness: 0.28,
      }),
    );

    const darkHousingMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x093b3e,
        metalness: 0.65,
        roughness: 0.48,
      }),
    );

    const jadeMetal = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x289c8c,
        metalness: 0.82,
        roughness: 0.24,
      }),
    );

    const jadeBrightMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x4dc4b2,
        metalness: 0.55,
        roughness: 0.22,
      }),
    );

    const ringLabelMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: lensRingTex,
        metalness: 0.5,
        roughness: 0.36,
      }),
    );

    const bladeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0d4145,
        metalness: 0.72,
        roughness: 0.34,
        side: THREE.DoubleSide,
      }),
    );

    const coralMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xe46c50,
        emissive: 0x6b2213,
        emissiveIntensity: 0.38,
        metalness: 0.25,
        roughness: 0.22,
        clearcoat: 0.85,
        clearcoatRoughness: 0.14,
      }),
    );

    const lensGlassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xbaf0e8,
        metalness: 0.0,
        roughness: 0.06,
        ior: 1.52,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        transparent: true,
        opacity: isSoftwareGl ? 0.3 : 0.24,
        depthWrite: false,
      }),
    );

    // Master assembly group (scaled down ~20% for clean margin on all edges)
    const rootGroup = new THREE.Group();
    rootGroup.scale.setScalar(0.8);
    scene.add(rootGroup);

    // Core Cinema Lens Assembly
    const lensGroup = new THREE.Group();
    rootGroup.add(lensGroup);

    // 1. Outer machined lens barrel (open cylinder with engraved markings)
    const barrelGeo = trackGeo(new THREE.CylinderGeometry(1.38, 1.42, 0.92, 64, 1, true));
    barrelGeo.rotateX(Math.PI / 2);
    const barrelMesh = new THREE.Mesh(barrelGeo, ringLabelMat);
    barrelMesh.position.z = -0.18;
    lensGroup.add(barrelMesh);

    // 2. Solid rear lens mount ring
    const rearRingGeo = trackGeo(new THREE.TorusGeometry(1.32, 0.14, 24, 64));
    const rearRing = new THREE.Mesh(rearRingGeo, darkHousingMat);
    rearRing.position.z = -0.62;
    lensGroup.add(rearRing);

    // 3. Rear opaque backing disc so aperture sits in a crisp optical chamber
    const backingGeo = trackGeo(new THREE.CircleGeometry(1.32, 64));
    const backing = new THREE.Mesh(backingGeo, darkHousingMat);
    backing.position.z = -0.56;
    lensGroup.add(backing);

    // 4. Front jade bevel bezel
    const frontBezelGeo = trackGeo(new THREE.TorusGeometry(1.34, 0.085, 24, 64));
    const frontBezel = new THREE.Mesh(frontBezelGeo, jadeMetal);
    frontBezel.position.z = 0.28;
    lensGroup.add(frontBezel);

    // 5. Recessed inner deep-teal flange
    const innerFlangeGeo = trackGeo(new THREE.TorusGeometry(1.16, 0.06, 20, 64));
    const innerFlange = new THREE.Mesh(innerFlangeGeo, deepTealMetal);
    innerFlange.position.z = 0.16;
    lensGroup.add(innerFlange);

    // 6. Instanced knurled focus grip ribs around barrel
    const ribCount = 40;
    const ribGeo = trackGeo(new THREE.BoxGeometry(0.045, 0.055, 0.36));
    const ribInst = new THREE.InstancedMesh(ribGeo, deepTealMetal, ribCount);
    for (let i = 0; i < ribCount; i++) {
      const a = (i / ribCount) * Math.PI * 2;
      _dummy.position.set(Math.cos(a) * 1.43, Math.sin(a) * 1.43, -0.05);
      _dummy.rotation.set(0, 0, a);
      _dummy.scale.setScalar(1);
      _dummy.updateMatrix();
      ribInst.setMatrixAt(i, _dummy.matrix);
    }
    ribInst.instanceMatrix.needsUpdate = true;
    ribInst.computeBoundingSphere();
    lensGroup.add(ribInst);

    // 7. 6 articulated iris aperture blades (ExtrudeGeometry with bevel)
    const bladeCount = 6;
    const bladeShape = createApertureBladeShape();
    const bladeGeo = trackGeo(
      new THREE.ExtrudeGeometry(bladeShape, {
        depth: 0.035,
        bevelEnabled: true,
        bevelThickness: 0.008,
        bevelSize: 0.008,
        bevelSegments: 2,
      }),
    );
    const bladePivots: THREE.Group[] = [];
    const apertureGroup = new THREE.Group();
    apertureGroup.position.z = -0.14;
    lensGroup.add(apertureGroup);

    for (let i = 0; i < bladeCount; i++) {
      const angle = (i / bladeCount) * Math.PI * 2;
      const mount = new THREE.Group();
      mount.rotation.z = angle;

      const pivot = new THREE.Group();
      pivot.position.set(1.06, 0, i * 0.006); // tiny Z offset prevents Z-fighting
      pivot.rotation.z = Math.PI + MIN_BLADE_ANGLE;

      const bladeMesh = new THREE.Mesh(bladeGeo, bladeMat);
      pivot.add(bladeMesh);
      mount.add(pivot);
      apertureGroup.add(mount);
      bladePivots.push(pivot);
    }

    // 8. Center coral 4-point spark gem (echoing Logo_GR star center)
    const starShape = createStarShape(0.46, 0.19);
    const starGeo = trackGeo(
      new THREE.ExtrudeGeometry(starShape, {
        depth: 0.14,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.03,
        bevelSegments: 3,
      }),
    );
    starGeo.center();
    const starMesh = new THREE.Mesh(starGeo, coralMat);
    starMesh.position.z = -0.02;
    lensGroup.add(starMesh);

    // 9. Curved optical front glass dome
    const glassGeo = trackGeo(
      new THREE.SphereGeometry(1.48, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.34),
    );
    glassGeo.rotateX(Math.PI / 2);
    const glassMesh = new THREE.Mesh(glassGeo, lensGlassMat);
    glassMesh.position.z = -0.94;
    glassMesh.renderOrder = 2;
    lensGroup.add(glassMesh);

    // 10. Dual orbiting stabilizer gimbal rings (Drone / Gimbal motif)
    const outerGimbalGroup = new THREE.Group();
    const outerGimbalGeo = trackGeo(new THREE.TorusGeometry(1.88, 0.032, 16, 96));
    const outerGimbalMesh = new THREE.Mesh(outerGimbalGeo, jadeMetal);
    outerGimbalGroup.add(outerGimbalMesh);
    rootGroup.add(outerGimbalGroup);

    const innerGimbalGroup = new THREE.Group();
    const innerGimbalGeo = trackGeo(new THREE.TorusGeometry(1.66, 0.022, 12, 84));
    const innerGimbalMesh = new THREE.Mesh(innerGimbalGeo, deepTealMetal);
    innerGimbalGroup.add(innerGimbalMesh);
    rootGroup.add(innerGimbalGroup);

    // 11. Precision dial ticks around outer gimbal ring
    const tickCount = 36;
    const tickGeo = trackGeo(new THREE.BoxGeometry(0.022, 0.085, 0.022));
    const tickInst = new THREE.InstancedMesh(tickGeo, jadeBrightMat, tickCount);
    for (let i = 0; i < tickCount; i++) {
      const a = (i / tickCount) * Math.PI * 2;
      _dummy.position.set(Math.cos(a) * 1.98, Math.sin(a) * 1.98, 0);
      _dummy.rotation.set(0, 0, a - Math.PI / 2);
      const scale = i % 3 === 0 ? 1.25 : 0.72;
      _dummy.scale.set(1, scale, 1);
      _dummy.updateMatrix();
      tickInst.setMatrixAt(i, _dummy.matrix);
    }
    tickInst.instanceMatrix.needsUpdate = true;
    tickInst.computeBoundingSphere();
    outerGimbalGroup.add(tickInst);

    // 12. Orbiting creative multimedia satellites
    const satelliteGroup = new THREE.Group();
    rootGroup.add(satelliteGroup);

    // Satellite A: Beveled Play Prism (Videography)
    const playShape = createPlayShape(0.26);
    const playGeo = trackGeo(
      new THREE.ExtrudeGeometry(playShape, {
        depth: 0.09,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.02,
        bevelSegments: 2,
      }),
    );
    playGeo.center();
    const playNode = new THREE.Mesh(playGeo, coralMat);
    playNode.position.set(1.92, 0.85, 0.35);
    satelliteGroup.add(playNode);

    // Satellite B: Motion Keyframe Diamond (Editing / Animation)
    const diamondGeo = trackGeo(new THREE.OctahedronGeometry(0.21, 0));
    const diamondNode = new THREE.Mesh(diamondGeo, jadeBrightMat);
    diamondNode.position.set(-1.95, 0.55, 0.25);
    satelliteGroup.add(diamondNode);

    // Satellite C: Mini Color Swatch Stack (Graphic Design / Grading)
    const swatchGroup = new THREE.Group();
    swatchGroup.position.set(-1.45, -1.32, 0.55);
    const swatchGeo = trackGeo(new THREE.BoxGeometry(0.32, 0.2, 0.04));
    const swatch1 = new THREE.Mesh(swatchGeo, deepTealMetal);
    const swatch2 = new THREE.Mesh(swatchGeo, jadeMetal);
    swatch2.position.set(0.08, -0.05, 0.06);
    swatch2.rotation.z = -0.22;
    const swatch3 = new THREE.Mesh(swatchGeo, coralMat);
    swatch3.position.set(0.16, -0.1, 0.12);
    swatch3.rotation.z = -0.44;
    swatchGroup.add(swatch1, swatch2, swatch3);
    satelliteGroup.add(swatchGroup);

    // Satellite D: Small optical sensor cube (Drone / Tech)
    const sensorGeo = trackGeo(new THREE.IcosahedronGeometry(0.15, 0));
    const sensorNode = new THREE.Mesh(sensorGeo, deepTealMetal);
    sensorNode.position.set(1.62, -1.15, -0.22);
    satelliteGroup.add(sensorNode);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Drag-to-spin & click shutter pulse interaction
    let isDragging = false;
    let pointerDownX = 0;
    let pointerDownY = 0;
    let dragDist = 0;
    let dragRotY = 0;
    let dragRotX = 0;
    let velX = 0;
    let velY = 0;
    let shutterPulse = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
      dragDist = 0;
      renderer.domElement.setPointerCapture?.(e.pointerId);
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
      renderer.domElement.releasePointerCapture?.(e.pointerId);
      // Short click triggers camera aperture shutter snap
      if (dragDist < 8) {
        shutterPulse = 1.0;
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMoveLocal);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointercancel', onPointerUp);

    // Resize handling
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(Math.round(entry.contentRect.width), 200);
      const h = Math.max(Math.round(entry.contentRect.height), 200);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    });
    resizeObserver.observe(container);

    // Theme update helper (no WebGL teardown on theme switch)
    let appliedTheme: 'light' | 'dark' | null = null;
    const syncThemeLights = () => {
      const cur = themeRef.current;
      if (cur === appliedTheme) return;
      appliedTheme = cur;
      if (cur === 'dark') {
        hemiLight.color.setHex(0xc8f0ec);
        hemiLight.groundColor.setHex(0x0b2629);
        hemiLight.intensity = 1.05;
        keyLight.intensity = 2.4;
        rimLight.intensity = 2.2;
        coralAccentLight.intensity = 3.0;
        deepTealMetal.color.setHex(0x137478);
        jadeMetal.color.setHex(0x31b3a1);
        darkHousingMat.color.setHex(0x0b4346);
      } else {
        hemiLight.color.setHex(0xeaf7f6);
        hemiLight.groundColor.setHex(0x284e50);
        hemiLight.intensity = 1.0;
        keyLight.intensity = 2.15;
        rimLight.intensity = 1.5;
        coralAccentLight.intensity = 2.0;
        deepTealMetal.color.setHex(0x0c5c60);
        jadeMetal.color.setHex(0x289c8c);
        darkHousingMat.color.setHex(0x093b3e);
      }
    };

    // Animation loop with software WebGL pacing
    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    let currentRotX = 0.08;
    let currentRotY = -0.22;
    let currentBladeAngle = MIN_BLADE_ANGLE;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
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

      syncThemeLights();

      // Momentum decay when user releases drag (holds chosen rotation angle)
      if (!isDragging) {
        dragRotY += velY;
        dragRotX = THREE.MathUtils.clamp(dragRotX + velX, -1.1, 1.1);
        velX = THREE.MathUtils.damp(velX, 0, 5.0, delta);
        velY = THREE.MathUtils.damp(velY, 0, 5.0, delta);
      }

      // Gentle ambient motion + user drag rotation only (does not follow cursor hover)
      const targetY = -0.22 + dragRotY + Math.sin(elapsed * 0.45) * 0.08;
      const targetX = 0.08 + dragRotX + Math.cos(elapsed * 0.38) * 0.05;

      currentRotY = THREE.MathUtils.damp(currentRotY, targetY, 7, delta);
      currentRotX = THREE.MathUtils.damp(currentRotX, targetX, 7, delta);

      rootGroup.rotation.y = currentRotY;
      rootGroup.rotation.x = currentRotX;
      rootGroup.position.y = Math.sin(elapsed * 1.1) * 0.08;

      // Stabilizer gimbal rings counter-rotate gracefully
      outerGimbalGroup.rotation.x = 0.58 + elapsed * 0.22;
      outerGimbalGroup.rotation.y = elapsed * 0.16;

      innerGimbalGroup.rotation.y = -0.45 - elapsed * 0.28;
      innerGimbalGroup.rotation.z = elapsed * 0.18;

      // Shutter pulse on click
      shutterPulse = THREE.MathUtils.damp(shutterPulse, 0, 4.5, delta);
      const targetBlade = THREE.MathUtils.lerp(
        MIN_BLADE_ANGLE,
        MAX_BLADE_ANGLE,
        Math.min(1, shutterPulse * 0.95),
      );
      currentBladeAngle = THREE.MathUtils.damp(currentBladeAngle, targetBlade, 10, delta);

      for (let i = 0; i < bladePivots.length; i++) {
        bladePivots[i].rotation.z = Math.PI + currentBladeAngle;
      }

      // Coral spark rotation & shutter bounce
      starMesh.rotation.z = elapsed * 0.45 + shutterPulse * Math.PI * 0.5;
      const starScale = 1 + shutterPulse * 0.18 + Math.sin(elapsed * 1.8) * 0.03;
      starMesh.scale.setScalar(starScale);

      // Orbiting multimedia satellites
      playNode.rotation.y = elapsed * 0.7;
      playNode.rotation.x = Math.sin(elapsed * 0.9) * 0.25;
      playNode.position.y = 0.85 + Math.sin(elapsed * 1.4) * 0.1;

      diamondNode.rotation.y = -elapsed * 0.85;
      diamondNode.rotation.x = elapsed * 0.55;
      diamondNode.position.y = 0.55 + Math.cos(elapsed * 1.2) * 0.1;

      swatchGroup.rotation.y = Math.sin(elapsed * 0.7) * 0.3;
      swatchGroup.position.y = -1.32 + Math.sin(elapsed * 1.15 + 1.2) * 0.08;

      sensorNode.rotation.x = elapsed * 0.65;
      sensorNode.rotation.y = elapsed * 0.5;
      sensorNode.position.y = -1.15 + Math.cos(elapsed * 1.3 + 2.0) * 0.08;

      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    syncThemeLights();
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMoveLocal);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointercancel', onPointerUp);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D cinema lens multimedia sculpture"
      className={`select-none touch-none ${className}`}
    />
  );
}
