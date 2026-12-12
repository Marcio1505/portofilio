import { Box } from "@chakra-ui/react";
import { Parallax } from "../hooks/parallax.jsx";

// Manchas de nebulosa: "closest-side" faz o gradiente chegar a 0 exatamente na borda da caixa,
// então não existe corte visível, não importa o quanto o parallax mova o elemento.
const blob = (rgb, a) => `radial-gradient(closest-side, rgba(${rgb},${a}), rgba(${rgb},${a * 0.45}) 45%, rgba(${rgb},0))`;
const nebulas = [
  { speed: -0.08, mouse: -15, size: "60vw", top: "10vh", right: "-12vw", bg: blob("123,92,255", 0.24) },
  { speed: -0.15, mouse: -25, size: "55vw", top: "140vh", left: "-15vw", bg: blob("255,92,168", 0.15) },
  { speed: -0.1, mouse: -20, size: "60vw", top: "260vh", right: "-12vw", bg: blob("90,120,255", 0.16) },
  { speed: -0.18, mouse: -30, size: "55vw", top: "380vh", left: "-12vw", bg: blob("123,92,255", 0.17) },
  { speed: -0.12, mouse: -18, size: "50vw", top: "470vh", right: "-5vw", bg: blob("255,92,168", 0.12) },
];

// Planetas decorativos espalhados pela página; cada um numa "distância" diferente.
const planets = [
  { speed: -0.35, mouse: 12, size: 140, top: "120vh", right: "4%", ring: true, opacity: 0.75,
    bg: "radial-gradient(circle at 30% 30%, #ffd29a, #c2562f 70%, #4a1a10)", glow: "rgba(255,140,80,.25)" },
  { speed: -0.55, mouse: 20, size: 70, top: "210vh", left: "3%", opacity: 0.7,
    bg: "radial-gradient(circle at 30% 30%, #a8f0ff, #2a5bff 70%, #0b1450)", glow: "rgba(77,225,255,.3)" },
  { speed: -0.2, mouse: 6, size: 220, top: "330vh", right: "-60px", ring: true, opacity: 0.55,
    bg: "radial-gradient(circle at 30% 30%, #e3c6ff, #6b3fd1 65%, #1a0b40)", glow: "rgba(123,92,255,.3)" },
  { speed: -0.7, mouse: 28, size: 40, top: "420vh", left: "8%", opacity: 0.6,
    bg: "radial-gradient(circle at 30% 30%, #fff, #9aa0c8 70%, #30344f)", glow: "transparent" },
];

export default function Backdrop() {
  return (
    <Box aria-hidden="true">
      <Box position="absolute" inset={0} overflow="hidden" pointerEvents="none" zIndex={0}>
        {nebulas.map((n, i) => (
          <Parallax key={i} mode="page" speed={n.speed} mouse={n.mouse}
            position="absolute" w={n.size} h={n.size} top={n.top} left={n.left} right={n.right} bg={n.bg} />
        ))}
        {planets.map((p, i) => (
          <Parallax key={i} mode="page" speed={p.speed} mouse={p.mouse}
            className={p.ring ? "ringed" : ""} position="absolute" borderRadius="full"
            w={{ base: `${p.size * 0.6}px`, md: `${p.size}px` }} h={{ base: `${p.size * 0.6}px`, md: `${p.size}px` }}
            top={p.top} left={p.left} right={p.right} opacity={p.opacity}
            bg={p.bg} boxShadow={`0 0 60px ${p.glow}`} />
        ))}
      </Box>
    </Box>
  );
}
