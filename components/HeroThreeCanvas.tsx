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
 * Interactive Three.js 3D Architectural Core & Blue-Silver Orbital Sculpture
 * Tuned to Apple DESIGN.md Snow (#F5F5F7) light canvas with Deep Blue (#00224D),
 * Vivid Blue (#0071E3), and satin anodized aluminum PBR materials.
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
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = false;

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.appendChild(canvas);

    // Scene, Camera & Light Snow Atmospheric Fog
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf5f5f7, 0.048);

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 0.45, 9.4);
    renderer.setSize(width, height, false);

    // Studio RoomEnvironment for crisp aluminum & sapphire metallic reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Bright Apple Studio 3-Point Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xd2d2d7, 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.9);
    keyLight.position.set(5.5, 6.2, 5.5);
    scene.add(keyLight);

    const sapphireRimLight = new THREE.DirectionalLight(0x0071e3, 1.45);
    sapphireRimLight.position.set(-6.0, -2.5, -4.5);
    scene.add(sapphireRimLight);

    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(0, 1.45, -0.8);
    scene.add(sculptureGroup);

    // 1. Primary Silhouette: Faceted Satin Anodized Silver-Blue Core
    const coreGeo = new THREE.OctahedronGeometry(1.5, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.65,
      roughness: 0.24,
      flatShading: true,
      envMapIntensity: 1.1,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculptureGroup.add(coreMesh);

    // Deep Blue (#00224D) Precision Edge Wireframe Lattice
    const edgeGeo = new THREE.EdgesGeometry(coreGeo);
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0x00224d,
      transparent: true,
      opacity: 0.36,
    });
    const coreEdges = new THREE.LineSegments(edgeGeo, edgeMat);
    coreEdges.scale.setScalar(1.015);
    sculptureGroup.add(coreEdges);

    // Inner Vivid Blue (#0071E3) Tilak Diamond Core
    const innerDiamondGeo = new THREE.OctahedronGeometry(0.54, 0);
    const innerDiamondMat = new THREE.MeshStandardMaterial({
      color: 0x0071e3,
      emissive: 0x0066cc,
      emissiveIntensity: 0.65,
      metalness: 0.85,
      roughness: 0.16,
    });
    const innerDiamond = new THREE.Mesh(innerDiamondGeo, innerDiamondMat);
    innerDiamond.scale.set(0.72, 1.35, 0.72);
    sculptureGroup.add(innerDiamond);

    // 2. Secondary Read: Two Tilted Vivid Blue & Deep Blue Orbital Rings
    const outerRingGeo = new THREE.TorusGeometry(2.8, 0.02, 12, 96);
    const outerRingMat = new THREE.MeshStandardMaterial({
      color: 0x0071e3,
      metalness: 0.85,
      roughness: 0.2,
      emissive: 0x00224d,
      emissiveIntensity: 0.22,
      envMapIntensity: 1.25,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.set(Math.PI * 0.36, 0.25, 0);
    sculptureGroup.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(2.2, 0.015, 10, 80);
    const innerRingMat = new THREE.MeshStandardMaterial({
      color: 0x00224d,
      metalness: 0.82,
      roughness: 0.28,
      emissive: 0x001530,
      emissiveIntensity: 0.15,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.rotation.set(-Math.PI * 0.28, -0.4, 0.3);
    sculptureGroup.add(innerRing);

    // 3. Accent Detail: 120 Precision Orbital Nodes via InstancedMesh (1 draw call)
    const NODE_COUNT = 120;
    const nodeGeo = new THREE.OctahedronGeometry(0.034, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.75,
      roughness: 0.22,
    });
    const nodesMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, NODE_COUNT);
    nodesMesh.frustumCulled = false;

    const dummy = new THREE.Object3D();
    const colorScratch = new THREE.Color();
    const palette = [0x0071e3, 0x0066cc, 0x00224d, 0x86868b];

    for (let i = 0; i < NODE_COUNT; i++) {
      const goldenAngle = i * 2.399963229728653;
      const radius = 2.45 + (i % 7) * 0.44 + Math.sin(i * 1.7) * 0.28;
      const y = (i / NODE_COUNT - 0.5) * 4.4;
      const x = Math.cos(goldenAngle) * radius;
      const z = Math.sin(goldenAngle) * radius * 0.72;
      const s = 0.65 + (i % 5) * 0.2;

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
      scrollFactor = Math.min(
        1,
        Math.max(0, window.scrollY / Math.max(window.innerHeight * 1.1, 1)),
      );
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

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
        1.45 + Math.sin(elapsed * 0.7) * 0.12 - scrollFactor * 1.15,
        4.0,
        dt,
      );
      sculptureGroup.position.z = THREE.MathUtils.damp(
        sculptureGroup.position.z,
        -0.8 - scrollFactor * 1.8,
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
      outerRingMat.dispose();
      innerRingGeo.dispose();
      innerRingMat.dispose();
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
      className="pointer-events-none absolute inset-0 z-[1] opacity-55"
    />
  );
}
