'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createAfterDraw, detectSoftwareGl, disposeScene } from './webglUtils';

export default function AboutIntelligenceOrb() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let frameId = 0;
    let timeoutId = 0;
    let disposed = false;
    let inView = true;

    const triggerFallback = () => {
      window.setTimeout(() => {
        if (!disposed) setFallback(true);
      }, 0);
    };

    try {
      const width = Math.max(container.clientWidth, 280);
      const height = Math.max(container.clientHeight, 280);

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      container.appendChild(renderer.domElement);

      const handleContextLost = (e: Event) => {
        e.preventDefault();
        triggerFallback();
      };
      renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

      scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      pmrem.dispose();

      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 40);
      camera.position.set(0, 0.35, 6.4);
      camera.lookAt(0, 0, 0);

      scene.add(new THREE.HemisphereLight(0xc2f2dc, 0x061b16, 1.0));
      const key = new THREE.DirectionalLight(0xfff1d6, 2.0);
      key.position.set(5, 5, 6);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0xc6f36b, 1.1);
      rim.position.set(-5, -2, -4);
      scene.add(rim);

      const orbGroup = new THREE.Group();
      scene.add(orbGroup);

      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.15, 1),
        new THREE.MeshStandardMaterial({
          color: 0x0f4c3d,
          roughness: 0.25,
          metalness: 0.78,
          flatShading: true,
        })
      );
      orbGroup.add(core);

      const lattice = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.42, 1),
        new THREE.MeshBasicMaterial({
          color: 0x8ee3b5,
          wireframe: true,
          transparent: true,
          opacity: 0.38,
        })
      );
      orbGroup.add(lattice);

      const ringMat = new THREE.MeshStandardMaterial({
        color: 0xc6f36b,
        roughness: 0.22,
        metalness: 0.9,
      });
      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.88, 0.025, 14, 72), ringMat);
      ring1.rotation.set(Math.PI * 0.4, 0.2, 0);
      orbGroup.add(ring1);

      const ring2 = new THREE.Mesh(
        new THREE.TorusGeometry(2.18, 0.018, 12, 72),
        new THREE.MeshStandardMaterial({ color: 0x8ee3b5, roughness: 0.28, metalness: 0.85 })
      );
      ring2.rotation.set(-Math.PI * 0.32, 0.65, 0.3);
      orbGroup.add(ring2);

      // Ascending spiral ribbon with 6 glowing milestone nodes
      const spiralPts: THREE.Vector3[] = [];
      for (let i = 0; i <= 48; i++) {
        const t = i / 48;
        const angle = t * Math.PI * 3.5;
        const r = 1.65 + t * 0.65;
        spiralPts.push(new THREE.Vector3(Math.cos(angle) * r, (t - 0.5) * 3.0, Math.sin(angle) * r));
      }
      const spiralCurve = new THREE.CatmullRomCurve3(spiralPts);
      const spiral = new THREE.Mesh(
        new THREE.TubeGeometry(spiralCurve, 64, 0.022, 8, false),
        new THREE.MeshStandardMaterial({
          color: 0xc6f36b,
          emissive: 0x7cb126,
          emissiveIntensity: 0.55,
          roughness: 0.3,
        })
      );
      orbGroup.add(spiral);

      const milestoneGeo = new THREE.SphereGeometry(0.085, 12, 12);
      const milestoneMat = new THREE.MeshBasicMaterial({ color: 0xeaffb8 });
      for (let i = 0; i < 6; i++) {
        const pt = spiralCurve.getPointAt(i / 5);
        const node = new THREE.Mesh(milestoneGeo, milestoneMat);
        node.position.copy(pt);
        orbGroup.add(node);
      }

      if (!isSoftwareGl) renderer.compile(scene, camera);

      const io = new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
      );
      io.observe(container);

      const onResize = () => {
        if (!renderer || !container) return;
        const w = Math.max(container.clientWidth, 280);
        const h = Math.max(container.clientHeight, 280);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        if (prefersReduced) renderer.render(scene!, camera);
      };
      window.addEventListener('resize', onResize);

      const afterDraw = createAfterDraw(renderer, (id) => {
        timeoutId = id;
      });
      const start = performance.now();

      const tick = (now: number) => {
        if (disposed || !renderer || !scene) return;
        const elapsed = (now - start) * 0.001;
        if (inView || elapsed < 0.2) {
          orbGroup.rotation.y = elapsed * 0.28;
          ring1.rotation.z = elapsed * 0.18;
          ring2.rotation.x = -Math.PI * 0.32 + Math.sin(elapsed * 0.35) * 0.15;
          renderer.render(scene, camera);
        }
        if (prefersReduced) return;
        if (isSoftwareGl) afterDraw(() => tick(performance.now()));
        else frameId = window.requestAnimationFrame(tick);
      };

      tick(start);

      return () => {
        disposed = true;
        window.cancelAnimationFrame(frameId);
        window.clearTimeout(timeoutId);
        io.disconnect();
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
      <div className="flex h-full w-full items-center justify-center rounded-2xl border border-white/10 bg-[#07241e] p-6 text-center text-sm text-[#A5B3AC]">
        Six-stage strategic growth architecture
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-testid="about-3d-orb"
      aria-label="3D strategic intelligence orb representing Digikrishi's six-stage methodology"
      className="h-full w-full"
    />
  );
}
