"use client";

import { useRef, useEffect } from "react";

const ATOM_COUNT = 42;
const BOND_DIST_RATIO = 0.22;
const GREEN = "#22c55e";
const TEAL = "#20B2AA";
const LIGHT_GREEN = "#4ade80";
const TEAL_LIGHT = "#2dd4bf";

interface Atom {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  r: number;
  phase: number;
  colorType: number;
}

export function MolecularBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const atomsRef = useRef<Atom[]>([]);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const COLORS = [GREEN, TEAL, LIGHT_GREEN, TEAL_LIGHT];

    function initAtoms(w: number, h: number) {
      atomsRef.current = Array.from({ length: ATOM_COUNT }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random(),
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.28,
        vz: (Math.random() - 0.5) * 0.002,
        r: 3 + Math.random() * 6,
        phase: Math.random() * Math.PI * 2,
        colorType: Math.floor(Math.random() * COLORS.length),
      }));
    }

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      const w = canvas!.offsetWidth;
      const h = canvas!.offsetHeight;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.scale(dpr, dpr);
      initAtoms(w, h);
    }

    resize();
    window.addEventListener("resize", resize);

    const onMouse = (e: MouseEvent) => {
      mouseRef.current = {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      };
    };
    window.addEventListener("mousemove", onMouse);

    let t = 0;
    function draw() {
      const w = canvas!.offsetWidth;
      const h = canvas!.offsetHeight;
      const atoms = atomsRef.current;
      const bondDist = Math.min(w, h) * BOND_DIST_RATIO;

      ctx!.clearRect(0, 0, w, h);

      t += 0.008;

      for (let i = 0; i < atoms.length; i++) {
        const a = atoms[i];
        a.x += a.vx + Math.sin(t * 0.4 + a.phase) * 0.18;
        a.y += a.vy + Math.cos(t * 0.3 + a.phase * 1.3) * 0.15;
        a.z += a.vz;
        if (a.x < -30) a.x = w + 30;
        if (a.x > w + 30) a.x = -30;
        if (a.y < -30) a.y = h + 30;
        if (a.y > h + 30) a.y = -30;
        if (a.z < 0.2) a.vz = Math.abs(a.vz);
        if (a.z > 1) a.vz = -Math.abs(a.vz);
      }

      for (let i = 0; i < atoms.length; i++) {
        for (let j = i + 1; j < atoms.length; j++) {
          const a = atoms[i];
          const b = atoms[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < bondDist) {
            const alpha = (1 - dist / bondDist) * 0.45;
            ctx!.save();
            ctx!.strokeStyle = TEAL;
            ctx!.globalAlpha = alpha;
            ctx!.lineWidth = 1.2;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
            ctx!.restore();
          }
        }
      }

      for (let i = 0; i < atoms.length; i++) {
        const a = atoms[i];
        const pulse = 1 + Math.sin(t * 2 + a.phase) * 0.18;
        const radius = a.r * pulse * (0.6 + a.z * 0.4);
        const color = COLORS[a.colorType];
        const alpha = 0.55 + a.z * 0.35;

        ctx!.save();
        ctx!.globalAlpha = alpha;

        const grd = ctx!.createRadialGradient(a.x, a.y, 0, a.x, a.y, radius * 2.2);
        grd.addColorStop(0, color);
        grd.addColorStop(0.5, color + "bb");
        grd.addColorStop(1, color + "00");
        ctx!.fillStyle = grd;
        ctx!.beginPath();
        ctx!.arc(a.x, a.y, radius * 2.2, 0, Math.PI * 2);
        ctx!.fill();

        ctx!.globalAlpha = alpha;
        ctx!.fillStyle = color;
        ctx!.shadowColor = color;
        ctx!.shadowBlur = 10;
        ctx!.beginPath();
        ctx!.arc(a.x, a.y, radius, 0, Math.PI * 2);
        ctx!.fill();

        ctx!.restore();
      }

      const fadeH = Math.min(h * 0.35, 220);
      const fadeGrad = ctx!.createLinearGradient(0, h - fadeH, 0, h);
      fadeGrad.addColorStop(0, "rgba(240,253,244,0)");
      fadeGrad.addColorStop(1, "rgba(240,253,244,0.92)");
      ctx!.fillStyle = fadeGrad;
      ctx!.fillRect(0, h - fadeH, w, fadeH);

      rafRef.current = requestAnimationFrame(draw);
    }

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ zIndex: 0, display: "block" }}
    />
  );
}
