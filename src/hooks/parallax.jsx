import { useEffect, useRef } from "react";
import { Box } from "@chakra-ui/react";

/*
  Motor de parallax: um único loop requestAnimationFrame para a página toda.
  Cada elemento registrado recebe as variáveis CSS --py (scroll) e --mx/--my (mouse);
  a classe .px (styles.css) compõe essas variáveis num translate3d.

  Opções:
    speed — fração do scroll. Negativo = parece "mais longe" (move mais devagar que a página).
    mouse — deslocamento máximo em px seguindo o cursor (negativo = sentido oposto).
    mode  — "center": relativo ao centro da viewport (elementos no fluxo da página)
            "page":   relativo ao topo da página (camadas de fundo e decorações)
*/
const items = new Set();
const reduce =
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let running = false;
let tmx = 0, tmy = 0, mx = 0, my = 0;

function tick() {
  mx += (tmx - mx) * 0.08;
  my += (tmy - my) * 0.08;
  const sy = window.scrollY;
  const vh = window.innerHeight;
  items.forEach(({ el, speed, mouse, mode }) => {
    if (speed) {
      let base = sy;
      if (mode === "center") {
        // mede o pai: o próprio elemento já está transladado
        const r = (el.parentElement || el).getBoundingClientRect();
        base = vh / 2 - (r.top + r.height / 2);
      }
      el.style.setProperty("--py", `${(base * speed).toFixed(1)}px`);
    }
    if (mouse) {
      el.style.setProperty("--mx", `${(mx * mouse).toFixed(1)}px`);
      el.style.setProperty("--my", `${(my * mouse).toFixed(1)}px`);
    }
  });
  requestAnimationFrame(tick);
}

function start() {
  if (running || reduce) return;
  running = true;
  if (window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("mousemove", (e) => {
      tmx = e.clientX / window.innerWidth - 0.5;
      tmy = e.clientY / window.innerHeight - 0.5;
    });
  }
  requestAnimationFrame(tick);
}

export function useParallax({ speed = 0, mouse = 0, mode = "center" } = {}) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const item = { el, speed, mouse, mode };
    items.add(item);
    start();
    return () => items.delete(item);
  }, [speed, mouse, mode]);
  return ref;
}

/* <Parallax speed={-0.2} mouse={10} {...qualquerPropDoChakraBox}>…</Parallax> */
export function Parallax({ speed, mouse, mode, className = "", children, ...rest }) {
  const ref = useParallax({ speed, mouse, mode });
  return (
    <Box ref={ref} className={`px ${className}`} {...rest}>
      {children}
    </Box>
  );
}
