'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  createAfterDraw,
  createAnalyticsPanelTexture,
  createRadialShadowTexture,
  detectSoftwareGl,
  disposeScene,
} from './webglUtils';

const _vec3 = new THREE.Vector3();
const _mat4 = new THREE.Matrix4();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3();
const _euler = new THREE.Euler();

export default function HeroGrowthEcosystem() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let frameId = 0;
    let timeoutId = 0;
    let disposed = false;
    let inView = true;

    const isSoftwareGl = detectSoftwareGl();

    const triggerFallback = () => {
      window.setTimeout(() => {
        if (!disposed) setFallback(true);
      }, 0);
    };

    try {
      const width = Math.max(container.clientWidth, 320);
      const height = Math.max(container.clientHeight, 320);

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      renderer.shadowMap.enabled = !isSoftwareGl;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      container.appendChild(renderer.domElement);

      const handleContextLost = (e: Event) => {
        e.preventDefault();
        triggerFallback();
      };
      renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

      scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x092d25, 0.048);

      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      pmrem.dispose();

      // Camera pulled back to z=10.2 so outer floating panels breathe clearly
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
      camera.position.set(0, 0.3, 10.2);
      camera.lookAt(0, 0.05, 0);

      // Balanced studio 3-point lighting with warm key and cool hemisphere fill
      const hemi = new THREE.HemisphereLight(0xc2f2dc, 0x061b16, 1.05);
      scene.add(hemi);

      const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.1);
      keyLight.position.set(6, 7, 8);
      if (!isSoftwareGl) {
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(1024, 1024);
        keyLight.shadow.camera.near = 1;
        keyLight.shadow.camera.far = 26;
        keyLight.shadow.camera.left = -6;
        keyLight.shadow.camera.right = 6;
        keyLight.shadow.camera.top = 6;
        keyLight.shadow.camera.bottom = -6;
        keyLight.shadow.bias = -0.0005;
      }
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xc6f36b, 1.15);
      rimLight.position.set(-7, 3, -5);
      scene.add(rimLight);

      // Subtle architectural grid floor + radial contact shadow
      const grid = new THREE.GridHelper(18, 22, 0x266151, 0x133e34);
      grid.position.y = -2.8;
      scene.add(grid);

      const shadowGeo = new THREE.CircleGeometry(3.4, 40);
      shadowGeo.rotateX(-Math.PI / 2);
      const shadowMat = new THREE.MeshBasicMaterial({
        map: createRadialShadowTexture(),
        transparent: true,
        depthWrite: false,
        opacity: 0.65,
      });
      const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
      shadowDisc.position.y = -2.78;
      scene.add(shadowDisc);

      const ecosystem = new THREE.Group();
      scene.add(ecosystem);

      // Multi-part core sculpture
      const coreGroup = new THREE.Group();
      ecosystem.add(coreGroup);

      const innerCoreGeo = new THREE.IcosahedronGeometry(0.92, 1);
      const innerCoreMat = new THREE.MeshStandardMaterial({
        color: 0x0f4739,
        roughness: 0.22,
        metalness: 0.72,
        flatShading: true,
      });
      coreGroup.add(new THREE.Mesh(innerCoreGeo, innerCoreMat));

      const latticeGeo = new THREE.IcosahedronGeometry(1.18, 1);
      const latticeMat = new THREE.MeshBasicMaterial({
        color: 0x8ee3b5,
        wireframe: true,
        transparent: true,
        opacity: 0.36,
      });
      coreGroup.add(new THREE.Mesh(latticeGeo, latticeMat));

      const accentRingGeo = new THREE.TorusGeometry(1.36, 0.025, 16, 64);
      const accentRingMat = new THREE.MeshStandardMaterial({
        color: 0xc6f36b,
        emissive: 0x7cb126,
        emissiveIntensity: 0.55,
        roughness: 0.25,
        metalness: 0.8,
      });
      const innerBelt = new THREE.Mesh(accentRingGeo, accentRingMat);
      innerBelt.rotation.x = Math.PI * 0.42;
      coreGroup.add(innerBelt);

      // Tighter gyro rings so they stay cleanly inside the panel perimeter
      const gyroMat1 = new THREE.MeshStandardMaterial({
        color: 0x8ee3b5,
        roughness: 0.2,
        metalness: 0.88,
      });
      const gyro1 = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.02, 14, 72), gyroMat1);
      gyro1.rotation.set(0.75, 0.35, 0.2);
      ecosystem.add(gyro1);

      const gyroMat2 = new THREE.MeshStandardMaterial({
        color: 0xc6f36b,
        roughness: 0.28,
        metalness: 0.85,
      });
      const gyro2 = new THREE.Mesh(new THREE.TorusGeometry(2.08, 0.016, 12, 80), gyroMat2);
      gyro2.rotation.set(-0.62, 0.9, 0.3);
      ecosystem.add(gyro2);

      // Ascending growth spline routed BEHIND floating panels (negative z)
      const curvePoints = [
        new THREE.Vector3(-2.6, -1.9, -1.25),
        new THREE.Vector3(-1.3, -1.1, -0.85),
        new THREE.Vector3(-0.2, -0.45, -0.35),
        new THREE.Vector3(0.95, 0.45, -0.75),
        new THREE.Vector3(2.45, 1.55, -1.15),
      ];
      const growthCurve = new THREE.CatmullRomCurve3(curvePoints);
      const tubeGeo = new THREE.TubeGeometry(growthCurve, 48, 0.032, 10, false);
      const tubeMat = new THREE.MeshStandardMaterial({
        color: 0xc6f36b,
        emissive: 0x99cc38,
        emissiveIntensity: 0.65,
        roughness: 0.25,
        metalness: 0.4,
      });
      ecosystem.add(new THREE.Mesh(tubeGeo, tubeMat));

      // Traveling signal beacons along the growth curve
      const travelerGeo = new THREE.SphereGeometry(0.08, 12, 12);
      const travelerMat = new THREE.MeshBasicMaterial({ color: 0xe6ffad });
      const travelers = [0, 0.33, 0.66].map(() => {
        const m = new THREE.Mesh(travelerGeo, travelerMat);
        ecosystem.add(m);
        return m;
      });

      // 5 satellite channel nodes
      const satelliteGroup = new THREE.Group();
      const satGeo = new THREE.OctahedronGeometry(0.14, 0);
      const satMat = new THREE.MeshStandardMaterial({
        color: 0xc6f36b,
        roughness: 0.22,
        metalness: 0.85,
      });
      for (let i = 0; i < 5; i++) {
        const angle = (i / 5) * Math.PI * 2;
        const sat = new THREE.Mesh(satGeo, satMat);
        sat.position.set(Math.cos(angle) * 2.15, Math.sin(angle * 2) * 0.45, Math.sin(angle) * 1.45 - 0.5);
        satelliteGroup.add(sat);
      }
      ecosystem.add(satelliteGroup);

      // 3 crisp floating analytics panels pushed well outward so nothing overlaps labels
      const maxAniso = renderer.capabilities.getMaxAnisotropy();
      const panelDefs: Array<{
        kind: 'trajectory' | 'synergy' | 'search';
        pos: [number, number, number];
        rot: [number, number, number];
        size: [number, number];
      }> = [
        {
          kind: 'trajectory',
          pos: [2.72, 1.38, 0.35],
          rot: [0.06, -0.26, 0.02],
          size: [2.2, 1.3],
        },
        {
          kind: 'synergy',
          pos: [-2.75, 1.18, 0.3],
          rot: [0.08, 0.28, -0.02],
          size: [2.15, 1.26],
        },
        {
          kind: 'search',
          pos: [0.15, -2.05, 1.2],
          rot: [-0.14, -0.03, 0],
          size: [2.35, 1.38],
        },
      ];

      const panelMeshes: Array<{ group: THREE.Group; baseY: number; phase: number }> = [];
      for (let i = 0; i < panelDefs.length; i++) {
        const def = panelDefs[i];
        const pg = new THREE.Group();
        pg.position.set(...def.pos);
        pg.rotation.set(...def.rot);

        const tex = createAnalyticsPanelTexture(def.kind, maxAniso);
        const faceMat = new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          opacity: 0.96,
        });
        const face = new THREE.Mesh(new THREE.PlaneGeometry(def.size[0], def.size[1]), faceMat);
        pg.add(face);

        // Backing bevel frame for subtle 3D thickness
        const backingMat = new THREE.MeshStandardMaterial({
          color: 0x0b352c,
          roughness: 0.4,
          metalness: 0.65,
        });
        const backing = new THREE.Mesh(
          new THREE.BoxGeometry(def.size[0] + 0.08, def.size[1] + 0.08, 0.05),
          backingMat
        );
        backing.position.z = -0.032;
        pg.add(backing);

        ecosystem.add(pg);
        panelMeshes.push({ group: pg, baseY: def.pos[1], phase: i * 1.9 });
      }

      // 72 instanced ambient particles
      const particleCount = 72;
      const pGeo = new THREE.OctahedronGeometry(0.038, 0);
      const pMat = new THREE.MeshBasicMaterial({
        color: 0x8ee3b5,
        transparent: true,
        opacity: 0.65,
      });
      const particles = new THREE.InstancedMesh(pGeo, pMat, particleCount);
      particles.frustumCulled = false;

      const pSeeds = Array.from({ length: particleCount }, (_, i) => {
        const t = i / particleCount;
        const r = 2.8 + (i % 7) * 0.45;
        const angle = t * Math.PI * 2 * 5;
        return {
          x: Math.cos(angle) * r,
          y: (((i * 37) % 100) / 100 - 0.5) * 5.2,
          z: Math.sin(angle) * r * 0.65 - 1.2,
          speed: 0.35 + (i % 5) * 0.09,
          phase: i * 0.61,
          scale: 0.65 + (i % 4) * 0.28,
        };
      });
      scene.add(particles);

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      // Pointer & scroll damping state
      let targetX = 0;
      let targetY = 0;
      let smoothX = 0;
      let smoothY = 0;

      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      const onResize = () => {
        if (!renderer || !container) return;
        const w = Math.max(container.clientWidth, 320);
        const h = Math.max(container.clientHeight, 320);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        if (prefersReduced) {
          renderer.render(scene!, camera);
        }
      };
      window.addEventListener('resize', onResize);

      const io = new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
      );
      io.observe(container);

      const afterDraw = createAfterDraw(renderer, (id) => {
        timeoutId = id;
      });

      const startTime = performance.now();
      let lastTime = startTime;

      const updateScene = (elapsed: number, dt: number) => {
        smoothX = THREE.MathUtils.damp(smoothX, targetX, 3.2, dt);
        smoothY = THREE.MathUtils.damp(smoothY, targetY, 3.2, dt);

        ecosystem.rotation.y = smoothX * 0.14 + Math.sin(elapsed * 0.25) * 0.05;
        ecosystem.rotation.x = smoothY * 0.08 + Math.cos(elapsed * 0.22) * 0.025;

        coreGroup.rotation.y = elapsed * 0.36;
        coreGroup.rotation.x = Math.sin(elapsed * 0.4) * 0.16;

        gyro1.rotation.z = elapsed * 0.24;
        gyro2.rotation.y = -elapsed * 0.18;
        satelliteGroup.rotation.y = -elapsed * 0.22;

        travelers.forEach((tMesh, idx) => {
          const u = (elapsed * 0.18 + idx * 0.33) % 1;
          growthCurve.getPointAt(u, _vec3);
          tMesh.position.copy(_vec3);
        });

        panelMeshes.forEach((p) => {
          p.group.position.y = p.baseY + Math.sin(elapsed * 0.9 + p.phase) * 0.09;
        });

        for (let i = 0; i < particleCount; i++) {
          const s = pSeeds[i];
          const yy = s.y + Math.sin(elapsed * s.speed + s.phase) * 0.22;
          _vec3.set(s.x, yy, s.z);
          _euler.set(elapsed * 0.5 + s.phase, elapsed * 0.3, 0);
          _quat.setFromEuler(_euler);
          _scale.setScalar(s.scale);
          _mat4.compose(_vec3, _quat, _scale);
          particles.setMatrixAt(i, _mat4);
        }
        particles.instanceMatrix.needsUpdate = true;
      };

      const renderFrame = (now: number) => {
        if (disposed || !renderer || !scene) return;
        const elapsed = (now - startTime) * 0.001;
        const dt = Math.min((now - lastTime) * 0.001, 0.05);
        lastTime = now;

        if (inView || elapsed < 0.2) {
          updateScene(elapsed, dt);
          renderer.render(scene, camera);
        }

        if (prefersReduced) return;

        if (isSoftwareGl) {
          afterDraw(() => renderFrame(performance.now()));
        } else {
          frameId = window.requestAnimationFrame(renderFrame);
        }
      };

      renderFrame(startTime);

      return () => {
        disposed = true;
        window.cancelAnimationFrame(frameId);
        window.clearTimeout(timeoutId);
        io.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        renderer?.domElement.removeEventListener('webglcontextlost', handleContextLost);
        envTex.dispose();
        disposeScene(scene!);
        renderer?.dispose();
        if (renderer?.domElement && renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      triggerFallback();
    }
  }, []);

  if (fallback) {
    return (
      <div
        data-testid="hero-3d-fallback"
        className="relative flex h-full w-full items-center justify-center rounded-2xl border border-white/10 bg-[#07241e] p-8"
      >
        <div className="max-w-xs text-center">
          <p className="font-heading text-lg font-semibold text-[#F5F7EF]">
            Connected Growth System
          </p>
          <p className="mt-2 text-sm text-[#A5B3AC]">
            SEO, social media, Google Ads, content, and web architecture aligned to one strategy.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-testid="hero-3d-canvas"
      aria-label="Interactive 3D digital marketing ecosystem showing growth trajectory, channel synergy, and search visibility"
      className="h-full w-full"
    />
  );
}
