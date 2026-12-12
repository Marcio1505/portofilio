import { Box, Button, Grid, Heading, HStack, Text } from "@chakra-ui/react";
import { Parallax } from "../hooks/parallax.jsx";
import { btnGhost, btnPrimary } from "./ui.jsx";
import { DATA } from "../data.js";

// órbitas de dentro para fora: tamanho do planeta, cor, duração e profundidade do mouse
const orbits = [
  { inset: "26%", dur: 9, size: 14, color: "#4de1ff", mouse: -12 },
  { inset: "13%", dur: 16, size: 18, color: "#ff5ca8", mouse: -20 },
  { inset: "0%", dur: 28, size: 22, color: "#7b5cff", mouse: -30 },
];

export default function Hero() {
  return (
    <Grid as="section" id="hero" position="relative" zIndex={1} maxW="1100px" mx="auto" px={5} pt="80px"
      minH="100vh" alignItems="center" gap={10}
      templateColumns={{ base: "1fr", lg: "1.1fr .9fr" }} textAlign={{ base: "center", lg: "left" }}>
      <Parallax speed={0.25} mouse={8}>
        <Text fontFamily="mono" fontSize="xs" color="space.muted" mb={4}>
          RA 05h 35m · DEC −05° 23′ · {DATA.location.toUpperCase()}
        </Text>
        <Heading as="h1" fontSize={{ base: "5xl", md: "7xl" }} lineHeight="1.02" letterSpacing="-0.02em">
          Olá, eu sou{" "}
          <Box as="span" bgImage="linear-gradient(90deg, #4de1ff, #7b5cff, #ff5ca8)" bgClip="text" color="transparent">
            {DATA.name}
          </Box>
        </Heading>
        <Text fontFamily="mono" color="space.aurora" mt={4} fontSize={{ base: "md", md: "lg" }}>
          {DATA.role} · {DATA.stackLine}
        </Text>
        <Text color="space.muted" fontSize="lg" maxW="520px" mx={{ base: "auto", lg: 0 }} mt={4} mb={8}>
          {DATA.lead}
        </Text>
        <HStack gap={3.5} wrap="wrap" justify={{ base: "center", lg: "flex-start" }}>
          <Button asChild {...btnPrimary}><a href="#projetos">Explorar projetos 🚀</a></Button>
          <Button asChild {...btnGhost}><a href="#contato">Iniciar contato</a></Button>
        </HStack>
      </Parallax>

      <Parallax speed={0.45} position="relative" w="min(420px, 80vw)" aspectRatio="1" mx="auto" aria-hidden="true">
        {orbits.map((o) => (
          <Parallax key={o.dur} mouse={o.mouse} position="absolute" inset={0}>
            <Box className="orbit" inset={o.inset} style={{ animationDuration: `${o.dur}s` }}>
              <b style={{ width: o.size, height: o.size, left: -o.size / 2, marginTop: -o.size / 2,
                background: o.color, boxShadow: `0 0 14px ${o.color}` }} />
            </Box>
          </Parallax>
        ))}
        <Parallax mouse={-6} position="absolute" inset="38%">
          <Box w="full" h="full" borderRadius="full"
            bg="radial-gradient(circle at 35% 35%, #fff3c4, #ffb347 45%, #ff6a3d 100%)"
            boxShadow="0 0 60px 10px rgba(255,179,71,.45), 0 0 140px 40px rgba(255,106,61,.15)" />
        </Parallax>
      </Parallax>
    </Grid>
  );
}
