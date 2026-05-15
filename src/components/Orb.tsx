import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface Dot {
  x: number; y: number; z: number;
  ax: number; ay: number; az: number;
  speed: number;
  rOff: number; rVel: number;
  phase: number; freq: number; amp: number;
}

function rotateAroundAxis(
  px: number, py: number, pz: number,
  ax: number, ay: number, az: number,
  angle: number,
) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const k = 1 - c;
  const dot = ax * px + ay * py + az * pz;
  return {
    x: px * c + (ay * pz - az * py) * s + ax * dot * k,
    y: py * c + (az * px - ax * pz) * s + ay * dot * k,
    z: pz * c + (ax * py - ay * px) * s + az * dot * k,
  };
}

interface OrbProps {
  className?: string;
  /** number of dots — scale down for tiny orbs */
  density?: number;
  /** tint as a CSS color string (rgb / hex) for the dots */
  color?: string;
  /** soft outer glow */
  glow?: boolean;
}

export function Orb({
  className,
  density = 700,
  color = "rgb(180, 200, 255)",
  glow = true,
}: OrbProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const dots: Dot[] = [];
    for (let i = 0; i < density; i++) {
      const y = 1 - (i / (density - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const phi = Math.PI * (3 - Math.sqrt(5)) * i;
      const x = Math.cos(phi) * r;
      const z = Math.sin(phi) * r;

      let axx = Math.random() * 2 - 1;
      let ayy = Math.random() * 2 - 1;
      let azz = Math.random() * 2 - 1;
      const len = Math.hypot(axx, ayy, azz) || 1;
      axx /= len; ayy /= len; azz /= len;

      dots.push({
        x, y, z,
        ax: axx, ay: ayy, az: azz,
        speed: 0.2 + Math.random() * 0.9,
        rOff: 0,
        rVel: 0,
        phase: Math.random() * Math.PI * 2,
        freq: 0.4 + Math.random() * 1.4,
        amp: 0.05 + Math.random() * 0.2,
      });
    }

    // Parse color → "r,g,b"
    const probe = document.createElement("div");
    probe.style.color = color;
    document.body.appendChild(probe);
    const computed = getComputedStyle(probe).color;
    document.body.removeChild(probe);
    const m = computed.match(/\d+(?:\.\d+)?/g) ?? ["180", "200", "255"];
    const rgb = `${m[0]},${m[1]},${m[2]}`;

    let raf = 0;
    let last = performance.now();
    const t0 = last;

    const render = (t: number) => {
      const dt = Math.min((t - last) / 1000, 0.05);
      last = t;
      const elapsed = (t - t0) / 1000;

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const pulse = 1 + Math.sin(elapsed * 1.4) * 0.04;
      const R = Math.min(width, height) * 0.42 * pulse;

      for (const d of dots) {
        d.ax += (Math.random() - 0.5) * dt * 2.0;
        d.ay += (Math.random() - 0.5) * dt * 2.0;
        d.az += (Math.random() - 0.5) * dt * 2.0;
        const al = Math.hypot(d.ax, d.ay, d.az) || 1;
        d.ax /= al; d.ay /= al; d.az /= al;

        const r = rotateAroundAxis(d.x, d.y, d.z, d.ax, d.ay, d.az, d.speed * dt);
        const pl = Math.hypot(r.x, r.y, r.z) || 1;
        d.x = r.x / pl; d.y = r.y / pl; d.z = r.z / pl;

        const target = Math.sin(elapsed * d.freq + d.phase) * d.amp;
        d.rVel += (Math.random() - 0.5) * dt * 1.5;
        d.rVel += (target - d.rOff) * 6 * dt;
        d.rVel *= Math.pow(0.5, dt * 1.4);
        d.rOff += d.rVel * dt;

        if (d.rOff > 0.22) { d.rOff = 0.22; d.rVel *= -0.35; }
        if (d.rOff < -0.5) { d.rOff = -0.5; d.rVel *= -0.35; }

        const radial = 1 + d.rOff;
        const persp = 1 / (1.9 - d.z * 0.55);
        const fx = cx + d.x * radial * R * persp;
        const fy = cy + d.y * radial * R * persp;

        const depth = (d.z + 1) / 2;
        const alpha = 0.2 + depth * 0.8;
        const sizeScale = R / 110;
        const dotR = (0.6 + depth * 1.3) * Math.max(0.4, sizeScale);

        ctx.beginPath();
        ctx.fillStyle = `rgba(${rgb},${alpha})`;
        ctx.arc(fx, fy, dotR, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [density, color]);

  return (
    <div
      ref={wrapRef}
      className={cn(
        "relative aspect-square shrink-0",
        glow && "drop-shadow-[0_0_30px_color-mix(in_oklab,var(--primary)_45%,transparent)]",
        className,
      )}
    >
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}
