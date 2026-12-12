import { useEffect, useRef } from "react";

/* Céu estrelado em canvas: estrelas cintilantes em profundidades diferentes
   (cada uma rola numa velocidade = parallax) e estrelas cadentes ocasionais. */
export default function Starfield() {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stars = [], shooters = [], W = 0, H = 0, raf;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      W = window.innerWidth; H = window.innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      cv.style.width = W + "px"; cv.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: Math.floor((W * H) / 2600) }, () => ({
        x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.3 + 0.2,
        p: Math.random() * Math.PI * 2, s: Math.random() * 0.02 + 0.005, z: Math.random() * 0.5 + 0.05,
      }));
    };

    const frame = () => {
      ctx.clearRect(0, 0, W, H);
      const off = window.scrollY;
      ctx.fillStyle = "#fff6d8";
      for (const s of stars) {
        s.p += s.s;
        ctx.globalAlpha = reduce ? 0.8 : 0.5 + Math.sin(s.p) * 0.5;
        const y = (((s.y - off * s.z) % H) + H) % H;
        ctx.beginPath(); ctx.arc(s.x, y, s.r * (0.6 + s.z), 0, Math.PI * 2); ctx.fill();
      }
      if (!reduce && Math.random() < 0.006) shooters.push({ x: Math.random() * W, y: Math.random() * H * 0.5, l: 0 });
      shooters = shooters.filter((m) => m.l < 60);
      for (const m of shooters) {
        m.l++;
        const x = m.x + m.l * 9, y = m.y + m.l * 4;
        const g = ctx.createLinearGradient(x, y, x - 90, y - 40);
        g.addColorStop(0, "rgba(255,255,255,.9)"); g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.globalAlpha = 1 - m.l / 60; ctx.strokeStyle = g; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 90, y - 40); ctx.stroke();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };

    window.addEventListener("resize", resize);
    resize(); frame();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={ref} aria-hidden="true" style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }} />;
}
