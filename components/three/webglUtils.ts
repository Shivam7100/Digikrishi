import * as THREE from 'three';

export function detectSoftwareGl(): boolean {
  if (typeof document === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function createAfterDraw(
  renderer: THREE.WebGLRenderer,
  schedule: (id: number) => void
) {
  return (cb: () => void) => {
    const gl = renderer.getContext() as WebGL2RenderingContext | null;
    if (!gl || typeof gl.fenceSync !== 'function') {
      schedule(window.setTimeout(cb, 80));
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (!sync) {
        schedule(window.setTimeout(cb, 80));
        return;
      }
      const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        schedule(window.setTimeout(poll, 6));
      } else {
        gl.deleteSync(sync);
        schedule(window.setTimeout(cb, 85));
      }
    };
    schedule(window.setTimeout(poll, 6));
  };
}

export function createRadialShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.05,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, 'rgba(3, 14, 11, 0.72)');
    grad.addColorStop(0.45, 'rgba(4, 20, 16, 0.34)');
    grad.addColorStop(1, 'rgba(4, 20, 16, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createAnalyticsPanelTexture(
  kind: 'trajectory' | 'synergy' | 'search',
  maxAnisotropy: number
): THREE.CanvasTexture {
  const w = 512;
  const h = 300;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep forest glass card background
    ctx.fillStyle = 'rgba(7, 32, 26, 0.94)';
    ctx.fillRect(0, 0, w, h);

    // Subtle hairline border
    ctx.strokeStyle = 'rgba(142, 227, 181, 0.35)';
    ctx.lineWidth = 3;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    // Soft top glow accent line
    ctx.fillStyle = '#C6F36B';
    ctx.fillRect(28, 28, 56, 4);

    // Header typography (clean conceptual labels — zero fabricated numbers)
    ctx.fillStyle = '#F5F7EF';
    ctx.font = '600 22px system-ui, -apple-system, sans-serif';
    const title =
      kind === 'trajectory'
        ? 'GROWTH TRAJECTORY'
        : kind === 'synergy'
          ? 'CHANNEL SYNERGY'
          : 'SEARCH VISIBILITY';
    ctx.fillText(title, 28, 66);

    ctx.fillStyle = '#A5B3AC';
    ctx.font = '400 16px system-ui, -apple-system, sans-serif';
    const subtitle =
      kind === 'trajectory'
        ? 'Strategy · Content · Conversion'
        : kind === 'synergy'
          ? 'SEO · Social · Paid Search'
          : 'Technical · Intent · Local';
    ctx.fillText(subtitle, 28, 92);

    // Subtle horizontal guide lines
    ctx.strokeStyle = 'rgba(165, 179, 172, 0.14)';
    ctx.lineWidth = 1.5;
    for (let y = 132; y <= 248; y += 38) {
      ctx.beginPath();
      ctx.moveTo(28, y);
      ctx.lineTo(w - 28, y);
      ctx.stroke();
    }

    if (kind === 'trajectory') {
      // Ascending spline curve
      ctx.beginPath();
      ctx.moveTo(32, 244);
      ctx.bezierCurveTo(130, 232, 180, 198, 260, 182);
      ctx.bezierCurveTo(340, 166, 390, 134, 476, 122);
      ctx.strokeStyle = '#C6F36B';
      ctx.lineWidth = 5;
      ctx.stroke();

      // Nodes along curve
      const pts = [
        [32, 244],
        [176, 202],
        [318, 166],
        [476, 122],
      ];
      for (const [x, y] of pts) {
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fillStyle = '#092D25';
        ctx.fill();
        ctx.strokeStyle = '#C6F36B';
        ctx.lineWidth = 3;
        ctx.stroke();
      }
    } else if (kind === 'synergy') {
      // Interconnected geometric channel nodes
      const bars = [
        { label: 'SEO', h: 72, color: '#8EE3B5' },
        { label: 'SMM', h: 58, color: '#5EB68D' },
        { label: 'SEM', h: 90, color: '#C6F36B' },
        { label: 'WEB', h: 108, color: '#C6F36B' },
        { label: 'COPY', h: 80, color: '#8EE3B5' },
      ];
      const base = 248;
      bars.forEach((b, i) => {
        const x = 44 + i * 88;
        ctx.fillStyle = b.color;
        ctx.fillRect(x, base - b.h, 50, b.h);
        ctx.fillStyle = '#A5B3AC';
        ctx.font = '600 14px system-ui, sans-serif';
        ctx.fillText(b.label, x + 6, base + 24);
      });
    } else {
      // Concentric radar / search focus visual
      const cx = 128;
      const cy = 192;
      [62, 42, 22].forEach((r, idx) => {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = idx === 2 ? '#C6F36B' : 'rgba(142, 227, 181, 0.35)';
        ctx.lineWidth = idx === 2 ? 3 : 2;
        ctx.stroke();
      });
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fillStyle = '#C6F36B';
      ctx.fill();

      // Right-hand structured pillar bars
      const items = [
        ['Crawl Health', 0.88],
        ['Page Intent', 0.76],
        ['Schema Data', 0.94],
      ] as const;
      items.forEach(([label, ratio], i) => {
        const y = 148 + i * 44;
        ctx.fillStyle = '#F5F7EF';
        ctx.font = '500 16px system-ui, sans-serif';
        ctx.fillText(label, 224, y);
        ctx.fillStyle = 'rgba(255,255,255,0.12)';
        ctx.fillRect(224, y + 10, 240, 8);
        ctx.fillStyle = i === 2 ? '#C6F36B' : '#8EE3B5';
        ctx.fillRect(224, y + 10, 240 * ratio, 8);
      });
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(8, Math.max(1, maxAnisotropy));
  return texture;
}

export function disposeScene(scene: THREE.Scene) {
  scene.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    const mat = mesh.material;
    if (Array.isArray(mat)) {
      mat.forEach((m) => {
        const std = m as THREE.MeshStandardMaterial;
        std.map?.dispose();
        std.dispose();
      });
    } else if (mat) {
      const std = mat as THREE.MeshStandardMaterial;
      std.map?.dispose();
      std.dispose();
    }
  });
}
