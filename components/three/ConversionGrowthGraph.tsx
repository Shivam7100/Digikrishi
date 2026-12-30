'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { createAfterDraw, detectSoftwareGl, disposeScene } from './webglUtils';

const _vec3 = new THREE.Vector3();
const _mat4 = new THREE.Matrix4();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3();

export default function ConversionGrowthGraph() {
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
      const height = Math.max(container.clientHeight, 220);

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      container.appendChild(renderer.domElement);

      scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 40);
      camera.position.set(0.4, 1.8, 7.6);
      camera.lookAt(0, 0.35, 0);

      scene.add(new THREE.HemisphereLight(0xb9f0d7, 0x061b16, 1.1));
      const key = new THREE.DirectionalLight(0xfff1d6, 1.9);
      key.position.set(5, 6, 6);
      scene.add(key);

      const group = new THREE.Group();
      scene.add(group);

      const barCount = 12;
      const barGeo = new THREE.BoxGeometry(0.28, 1, 0.28);
      const barMat = new THREE.MeshStandardMaterial({
        color: 0x1a5e4d,
        roughness: 0.32,
        metalness: 0.45,
      });
      const bars = new THREE.InstancedMesh(barGeo, barMat, barCount);
      bars.frustumCulled = false;

      const baseHeights = [0.45, 0.62, 0.78, 0.9, 1.15, 1.38, 1.56, 1.82, 2.08, 2.34, 2.66, 2.98];
      const splinePts: THREE.Vector3[] = [];
      for (let i = 0; i < barCount; i++) {
        const x = (i - (barCount - 1) / 2) * 0.56;
        const h = baseHeights[i];
        splinePts.push(new THREE.Vector3(x, h - 1.2 + 0.16, 0.02));
      }
      group.add(bars);

      const curve = new THREE.CatmullRomCurve3(splinePts);
      const splineMesh = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 48, 0.045, 10, false),
        new THREE.MeshBasicMaterial({ color: 0xc6f36b })
      );
      group.add(splineMesh);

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
        const h = Math.max(container.clientHeight, 220);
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

      const render = (now: number) => {
        if (disposed || !renderer || !scene) return;
        const elapsed = (now - start) * 0.001;
        if (inView || elapsed < 0.2) {
          for (let i = 0; i < barCount; i++) {
            const x = (i - (barCount - 1) / 2) * 0.56;
            const pulse = 1 + Math.sin(elapsed * 1.4 - i * 0.35) * 0.06;
            const h = baseHeights[i] * pulse;
            _vec3.set(x, h / 2 - 1.2, 0);
            _scale.set(1, h, 1);
            _mat4.compose(_vec3, _quat, _scale);
            bars.setMatrixAt(i, _mat4);
          }
          bars.instanceMatrix.needsUpdate = true;
          group.rotation.y = Math.sin(elapsed * 0.35) * 0.12 - 0.15;
          renderer.render(scene, camera);
        }
        if (prefersReduced) return;
        if (isSoftwareGl) afterDraw(() => render(performance.now()));
        else frameId = window.requestAnimationFrame(render);
      };

      render(start);

      return () => {
        disposed = true;
        window.cancelAnimationFrame(frameId);
        window.clearTimeout(timeoutId);
        io.disconnect();
        window.removeEventListener('resize', onResize);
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
    return null;
  }

  return (
    <div
      ref={containerRef}
      data-testid="conversion-3d-graph"
      aria-hidden="true"
      className="h-full w-full"
    />
  );
}
