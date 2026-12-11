'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface HeroThreeCanvasProps {
  /** Index of the currently selected Command World (0..3) to subtly shift orbital inclination */
  activeWorldIndex: number;
}

const WORLD_TILTS: readonly [number, number][] = [
  [0.18, 0.0],
  [0.32, 0.55],
  [-0.22, 1.15],
  [0.26, 1.75],
];

/**
 * Interactive Three.js 3D Architectural Core & Copper Orbital Field for the Tatvium Hero.
 *
 * - Composite multi-part procedural sculpture (`THREE.Group`):
 *   1. Faceted brushed-obsidian architectural core + precision copper edge lattice
 *   2. Counter-rotating metallic burnished-copper orbital rings (RoomEnvironment PBR)
 *   3. 120 instanced copper-gold orbital precision nodes (`THREE.InstancedMesh`)
 * - Strictly follows software-WebGL (`isSoftwareGl`) safety rules:
 *   reads GPU renderer string, caps pixel ratio at 1 on SwiftShader, paces continuous
 *   frames via `afterDraw` fence sync, pauses automatically when scrolled out of view,
 *   and renders a crisp still frame under `prefers-reduced-motion`.
 */
export function HeroThreeCanvas({ activeWorldIndex }: HeroThreeCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const worldIndexRef = useRef(activeWorldIndex);

  useEffect(() => {
    worldIndexRef.current = activeWorldIndex;
  }, [activeWorldIndex]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Detect software WebGL (SwiftShader/llvmpipe) strictly from renderer string
    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) ?? '');
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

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
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = false;

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.appendChild(canvas);

    // Scene, Camera & Atmospheric Fog
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0d0b09, 0.068);

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 0.45, 9.2);
    renderer.setSize(width, height, false);

    // Procedural Studio Environment Map for rich metallic copper PBR reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Warm/Cool Studio 3-Point Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0x8899b8, 0x2a1c12, 0.75);
    scene.add(hemiLight);

    const warmKeyLight = new THREE.DirectionalLight(0xffcb96, 2.4);
    warmKeyLight.position.set(5.5, 6.2, 5.0);
    scene.add(warmKeyLight);

    const copperRimLight = new THREE.DirectionalLight(0xd89b67, 1.85);
    copperRimLight.position.set(-6.0, -2.5, -4.5);
    scene.add(copperRimLight);

    // Root sculpture group (positioned behind the hero headline/deck focal zone)
    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(0, 1.35, -0.6);
    scene.add(sculptureGroup);

    // 1. Primary Silhouette: Faceted Brushed Obsidian Architectural Core
    const coreGeo = new THREE.OctahedronGeometry(1.55, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x18130f,
      metalness: 0.78,
      roughness: 0.34,
      flatShading: true,
      envMapIntensity: 1.15,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculptureGroup.add(coreMesh);

    // Precision Molten-Copper Edge Wireframe Lattice framing the core
    const edgeGeo = new THREE.EdgesGeometry(coreGeo);
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0xd89b67,
      transparent: true,
      opacity: 0.58,
    });
    const coreEdges = new THREE.LineSegments(edgeGeo, edgeMat);
    coreEdges.scale.setScalar(1.015);
    sculptureGroup.add(coreEdges);

    // Inner Glowing Tilak Diamond Core
    const innerDiamondGeo = new THREE.OctahedronGeometry(0.54, 0);
    const innerDiamondMat = new THREE.MeshStandardMaterial({
      color: 0xe6b27e,
      emissive: 0xc98a55,
      emissiveIntensity: 1.15,
      metalness: 0.9,
      roughness: 0.16,
    });
    const innerDiamond = new THREE.Mesh(innerDiamondGeo, innerDiamondMat);
    innerDiamond.scale.set(0.72, 1.35, 0.72);
    sculptureGroup.add(innerDiamond);

    // 2. Secondary Read: Two Tilted Burnished Copper Orbital Rings
    const outerRingGeo = new THREE.TorusGeometry(2.75, 0.022, 12, 96);
    const copperRingMat = new THREE.MeshStandardMaterial({
      color: 0xd89b67,
      metalness: 0.94,
      roughness: 0.18,
      emissive: 0x5c3618,
      emissiveIntensity: 0.45,
      envMapIntensity: 1.4,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, copperRingMat);
    outerRing.rotation.set(Math.PI * 0.36, 0.25, 0);
    sculptureGroup.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(2.15, 0.015, 10, 80);
    const bronzeRingMat = new THREE.MeshStandardMaterial({
      color: 0xa86a3a,
      metalness: 0.88,
      roughness: 0.32,
      emissive: 0x3b2210,
      emissiveIntensity: 0.3,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, bronzeRingMat);
    innerRing.rotation.set(-Math.PI * 0.28, -0.4, 0.3);
    sculptureGroup.add(innerRing);

    // 3. Accent Detail: 120 Precision Orbital Nodes via InstancedMesh (1 draw call)
    const NODE_COUNT = 120;
    const nodeGeo = new THREE.OctahedronGeometry(0.036, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xb97b49,
      emissiveIntensity: 0.65,
      metalness: 0.85,
      roughness: 0.25,
    });
    const nodesMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, NODE_COUNT);
    nodesMesh.frustumCulled = false;

    const dummy = new THREE.Object3D();
    const colorScratch = new THREE.Color();
    const palette = [0xf6d8b4, 0xd89b67, 0xa86a3a, 0x8a6445];

    for (let i = 0; i < NODE_COUNT; i++) {
      const goldenAngle = i * 2.399963229728653;
      const radius = 2.4 + (i % 7) * 0.42 + Math.sin(i * 1.7) * 0.28;
      const y = ((i / NODE_COUNT) - 0.5) * 4.4;
      const x = Math.cos(goldenAngle) * radius;
      const z = Math.sin(goldenAngle) * radius * 0.72;
      const s = 0.65 + (i % 5) * 0.22;

      dummy.position.set(x, y, z);
      dummy.rotation.set(i * 0.3, i * 0.5, 0);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      nodesMesh.setMatrixAt(i, dummy.matrix);

      colorScratch.setHex(palette[i % palette.length]);
      nodesMesh.setColorAt(i, colorScratch);
    }
    nodesMesh.instanceMatrix.needsUpdate = true;
    if (nodesMesh.instanceColor) nodesMesh.instanceColor.needsUpdate = true;
    sculptureGroup.add(nodesMesh);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer + Scroll state tracked via plain numbers (zero React re-renders)
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let scrollFactor = 0;
    let isVisible = true;
    let isDisposed = false;
    let contextLost = false;
    let frameId = 0;
    let timeoutId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    function handlePointerMove(e: PointerEvent) {
      if (e.pointerType !== 'mouse') return;
      targetMouseX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      targetMouseY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    }

    function handleScroll() {
      scrollFactor = Math.min(1, Math.max(0, window.scrollY / Math.max(window.innerHeight * 1.1, 1)));
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Pause WebGL render loop cleanly whenever Hero scrolls off-screen
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const nextVisible = Boolean(entry?.isIntersecting);
        if (nextVisible && !isVisible && !prefersReducedMotion && !isDisposed) {
          isVisible = true;
          lastTime = performance.now();
          scheduleNext();
        } else {
          isVisible = nextVisible;
        }
      },
      { threshold: 0.02 },
    );
    observer.observe(container);

    const resizeObserver = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect || rect.width < 10 || rect.height < 10 || isDisposed) return;
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
      renderer.setSize(rect.width, rect.height, false);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    });
    resizeObserver.observe(container);

    function handleContextLost(e: Event) {
      e.preventDefault();
      contextLost = true;
    }

    function handleContextRestored() {
      contextLost = false;
      if (!prefersReducedMotion && isVisible && !isDisposed) {
        lastTime = performance.now();
        scheduleNext();
      }
    }

    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    // Software-WebGL fence-synced pacer (never stalls headless Chromium or screenshots)
    function afterDraw(cb: () => void) {
      const gl = renderer.getContext();
      if (typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext) {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (isDisposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (status === gl.UNSIGNALED) {
            timeoutId = window.setTimeout(poll, 8);
          } else {
            if (sync) gl.deleteSync(sync);
            timeoutId = window.setTimeout(cb, 90);
          }
        };
        timeoutId = window.setTimeout(poll, 8);
      } else {
        timeoutId = window.setTimeout(cb, 110);
      }
    }

    function renderFrame(dt: number) {
      elapsed += dt;

      const [tiltX, yawOffset] = WORLD_TILTS[worldIndexRef.current % WORLD_TILTS.length];
      smoothMouseX = THREE.MathUtils.damp(smoothMouseX, targetMouseX, 3.2, dt);
      smoothMouseY = THREE.MathUtils.damp(smoothMouseY, targetMouseY, 3.2, dt);

      sculptureGroup.rotation.y = THREE.MathUtils.damp(
        sculptureGroup.rotation.y,
        elapsed * 0.16 + smoothMouseX * 0.35 + yawOffset,
        3.5,
        dt,
      );
      sculptureGroup.rotation.x = THREE.MathUtils.damp(
        sculptureGroup.rotation.x,
        tiltX + smoothMouseY * 0.22,
        3.5,
        dt,
      );
      sculptureGroup.position.y = THREE.MathUtils.damp(
        sculptureGroup.position.y,
        1.35 + Math.sin(elapsed * 0.7) * 0.12 - scrollFactor * 1.15,
        4.0,
        dt,
      );
      sculptureGroup.position.z = THREE.MathUtils.damp(
        sculptureGroup.position.z,
        -0.6 - scrollFactor * 1.8,
        4.0,
        dt,
      );

      outerRing.rotation.z += dt * 0.14;
      innerRing.rotation.z -= dt * 0.2;
      innerDiamond.rotation.y -= dt * 0.45;
      nodesMesh.rotation.y += dt * 0.055;

      renderer.render(scene, camera);
    }

    function scheduleNext() {
      if (isDisposed || !isVisible || contextLost) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    function tick() {
      if (isDisposed || !isVisible || contextLost) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;
      renderFrame(dt);
      scheduleNext();
    }

    // Draw initial hero pose immediately
    renderFrame(0.016);
    if (!prefersReducedMotion) {
      scheduleNext();
    }

    return () => {
      isDisposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timeoutId);
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);

      coreGeo.dispose();
      coreMat.dispose();
      edgeGeo.dispose();
      edgeMat.dispose();
      innerDiamondGeo.dispose();
      innerDiamondMat.dispose();
      outerRingGeo.dispose();
      copperRingMat.dispose();
      innerRingGeo.dispose();
      bronzeRingMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      data-testid="hero-three-canvas"
      className="pointer-events-none absolute inset-0 z-[1] opacity-85"
    />
  );
}
