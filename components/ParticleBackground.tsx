"use client";

import { useEffect, useRef } from "react";

export default function ParticleBackground() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let cancelled = false;
    const cleanup = { fn: () => {} };

    import("three").then((THREE) => {
      if (cancelled) return;

      // ── Glow sprite ───────────────────────────────────────────
      const canvas = document.createElement("canvas");
      canvas.width = 64; canvas.height = 64;
      const ctx = canvas.getContext("2d")!;
      const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0,    "rgba(167,139,250,1)");
      g.addColorStop(0.3,  "rgba(124,58,237,0.85)");
      g.addColorStop(0.65, "rgba(59,130,246,0.35)");
      g.addColorStop(1,    "transparent");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(32, 32, 32, 0, Math.PI * 2); ctx.fill();
      const sprite = new THREE.CanvasTexture(canvas);

      // ── Renderer ──────────────────────────────────────────────
      const w = mount.clientWidth  || window.innerWidth;
      const h = mount.clientHeight || window.innerHeight;

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setClearColor(0x000000, 0);
      mount.appendChild(renderer.domElement);

      const scene  = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 100);
      camera.position.z = 8;

      // ── Particle positions ────────────────────────────────────
      const COUNT = 160;

      // Static base positions (spherical distribution)
      const BASE = new Float32Array(COUNT * 3);
      for (let i = 0; i < COUNT; i++) {
        const r     = 3.5 + Math.random() * 4.5;
        const theta = Math.random() * Math.PI * 2;
        const phi   = Math.acos(2 * Math.random() - 1);
        BASE[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
        BASE[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        BASE[i * 3 + 2] = r * Math.cos(phi);
      }

      // Current lerp-smoothed positions (starts equal to BASE)
      const CURR = new Float32Array(BASE);

      const geo     = new THREE.BufferGeometry();
      const posAttr = new THREE.BufferAttribute(CURR, 3);
      geo.setAttribute("position", posAttr);

      const mat = new THREE.PointsMaterial({
        size: 0.24,
        map: sprite,
        transparent: true,
        opacity: 0.82,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

      const points = new THREE.Points(geo, mat);
      scene.add(points);

      // ── Mouse tracking (NDC) ──────────────────────────────────
      let ndcX = 0, ndcY = 0;
      const onMouse = (e: MouseEvent) => {
        ndcX = (e.clientX / window.innerWidth)  * 2 - 1;
        ndcY = -((e.clientY / window.innerHeight) * 2 - 1);
      };
      window.addEventListener("mousemove", onMouse, { passive: true });

      // ── Resize ────────────────────────────────────────────────
      const onResize = () => {
        const nw = mount.clientWidth, nh = mount.clientHeight;
        renderer.setSize(nw, nh);
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
      };
      window.addEventListener("resize", onResize, { passive: true });

      // ── Lerp constants ────────────────────────────────────────
      // Camera z=8, FOV=60 → half-height at z=0 plane = 4.619 world units
      // On a 1080p screen that is ~116px/world-unit, so 150px ≈ 1.3 world units
      const HALF_H       = 8 * Math.tan((60 * Math.PI / 180) / 2); // 4.619
      const REPEL_RADIUS = 1.5;  // world units (~150px on typical screen)
      const MAX_PUSH     = 2.8;  // max displacement when cursor is directly over particle
      const LERP_IN      = 0.1;  // how fast particles push away (snappy)
      const LERP_OUT     = 0.055; // how fast they drift back (slightly slower = natural)

      // ── Animation loop ────────────────────────────────────────
      let rafId: number;
      const animate = (t: number) => {
        const time = t * 0.001;

        // Very slow ambient rotation so the sphere feels alive
        points.rotation.y = time * 0.015;
        points.rotation.x = time * 0.008;

        // Mouse → approximate world space at z=0 plane
        const aspect = camera.aspect;
        const mwx = ndcX * HALF_H * aspect;
        const mwy = ndcY * HALF_H;

        for (let i = 0; i < COUNT; i++) {
          const bi = i * 3;
          const bx = BASE[bi], by = BASE[bi + 1], bz = BASE[bi + 2];

          // 2D distance from particle base to cursor (ignoring z depth)
          const dx   = bx - mwx;
          const dy   = by - mwy;
          const dist = Math.sqrt(dx * dx + dy * dy);

          let tx = bx, ty = by;
          const inRange = dist < REPEL_RADIUS && dist > 0.001;

          if (inRange) {
            // Quadratic falloff: stronger push when cursor is closer
            const strength = 1 - dist / REPEL_RADIUS;
            const push     = MAX_PUSH * strength * strength;
            tx = bx + (dx / dist) * push;
            ty = by + (dy / dist) * push;
          }

          // Lerp current position toward target
          const lf      = inRange ? LERP_IN : LERP_OUT;
          CURR[bi]     += (tx - CURR[bi])     * lf;
          CURR[bi + 1] += (ty - CURR[bi + 1]) * lf;
          CURR[bi + 2] += (bz - CURR[bi + 2]) * LERP_OUT; // z always returns to base
        }

        posAttr.needsUpdate = true;
        renderer.render(scene, camera);
        rafId = requestAnimationFrame(animate);
      };
      rafId = requestAnimationFrame(animate);

      cleanup.fn = () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("mousemove", onMouse);
        window.removeEventListener("resize",    onResize);
        geo.dispose();
        mat.dispose();
        sprite.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => { cancelled = true; cleanup.fn(); };
  }, []);

  return <div ref={mountRef} className="absolute inset-0" />;
}
