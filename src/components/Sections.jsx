import { Badge, Box, Button, Grid, Heading, HStack, Link, SimpleGrid, Text } from "@chakra-ui/react";
import { Parallax } from "../hooks/parallax.jsx";
import { Panel, Section, btnGhost, btnPrimary } from "./ui.jsx";
import { DATA } from "../data.js";

export function About() {
  return (
    <Section id="sobre" tag="// 01 · Diário de bordo" title="Sobre mim">
      <Grid templateColumns={{ base: "1fr", lg: "1.4fr 1fr" }} gap={6}>
        <Panel>
          {DATA.about.map((p, i) => (
            <Text key={i} color="space.muted" mb={3.5}>{p}</Text>
          ))}
        </Panel>
        <SimpleGrid columns={2} gap={3.5}>
          {DATA.stats.map((s) => (
            <Box key={s.label} p={4.5} borderRadius="14px" border="1px solid" borderColor="space.line" bg="rgba(10,12,30,.6)">
              <Text fontFamily="mono" fontSize="3xl" color="space.aurora" lineHeight="1.2">{s.value}</Text>
              <Text fontSize="sm" color="space.muted">{s.label}</Text>
            </Box>
          ))}
        </SimpleGrid>
      </Grid>
    </Section>
  );
}

export function Timeline() {
  return (
    <Section id="trajetoria" tag="// 02 · Trajetória orbital" title="Experiência e formação">
      <Box position="relative" pl="34px"
        _before={{ content: '""', position: "absolute", left: "9px", top: "6px", bottom: "6px", w: "2px",
          bgImage: "linear-gradient(#4de1ff, #7b5cff, #ff5ca8, transparent)" }}>
        {DATA.timeline.map((t, i) => (
          <Panel key={i} position="relative" mb={5}
            _before={{ content: '""', position: "absolute", left: "-31px", top: "30px", w: "14px", h: "14px",
              borderRadius: "full", bg: "space.void", border: "2px solid", borderColor: "space.aurora", boxShadow: "0 0 12px #4de1ff" }}>
            {t.when && <Text fontFamily="mono" fontSize="xs" color="space.sun">{t.when}</Text>}
            <Heading as="h3" fontSize="xl" my={1}>{t.role}</Heading>
            <Text color="space.aurora" fontSize="sm">{t.org}</Text>
            {t.desc && <Text color="space.muted" mt={2.5}>{t.desc}</Text>}
            {t.bullets.length > 0 && (
              <Box as="ul" mt={3} listStyleType="none">
                {t.bullets.map((b, j) => (
                  <HStack as="li" key={j} align="flex-start" gap={2.5} my={2} color="space.muted" fontSize="sm">
                    <Text as="span" color="space.aurora" mt="1px">✦</Text>
                    <Text as="span">{b}</Text>
                  </HStack>
                ))}
              </Box>
            )}
          </Panel>
        ))}
      </Box>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projetos" tag="// 03 · Sistemas explorados" title="Projetos">
      <SimpleGrid minChildWidth="290px" gap={5}>
        {DATA.projects.map((p) => (
          <Panel key={p.name} as="article" transition="all .3s"
            _hover={{ transform: "translateY(-6px)", borderColor: "rgba(77,225,255,.45)", boxShadow: "0 10px 40px rgba(77,225,255,.12)" }}>
            <Parallax speed={-0.12} mouse={6} className="ringed" position="relative" w="54px" h="54px" mb={5} borderRadius="full"
              bg={`radial-gradient(circle at 30% 30%, ${p.color[0]}, ${p.color[1]})`} boxShadow={`0 0 24px ${p.color[0]}66`} />
            <Heading as="h3" fontSize="lg" mb={2}>{p.name}</Heading>
            <Text color="space.muted" fontSize="sm" mb={3}>{p.desc}</Text>
            <Box as="ul" listStyleType="none" mb={4}>
              {p.highlights.map((h) => (
                <HStack as="li" key={h} align="flex-start" gap={2} my={1.5} fontSize="sm" color="space.text">
                  <Text as="span" color="space.sun" fontSize="xs" mt="3px">✦</Text>
                  <Text as="span">{h}</Text>
                </HStack>
              ))}
            </Box>
            <HStack wrap="wrap" gap={2}>
              {p.tech.map((t) => (
                <Badge key={t} fontFamily="mono" fontSize="2xs" px={2.5} py={1} borderRadius="full" bg="rgba(123,92,255,.14)"
                  color="space.text" border="1px solid" borderColor="space.line">{t}</Badge>
              ))}
            </HStack>
            {(p.repo || p.live) && (
              <HStack mt={4.5} gap={4} fontSize="sm">
                {p.repo && <Link href={p.repo} target="_blank" rel="noopener" color="space.aurora">Código ↗</Link>}
                {p.live && <Link href={p.live} target="_blank" rel="noopener" color="space.aurora">Demo ↗</Link>}
              </HStack>
            )}
          </Panel>
        ))}
      </SimpleGrid>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="habilidades" tag="// 04 · Constelações" title="Habilidades">
      <SimpleGrid minChildWidth="300px" gap={5}>
        {Object.entries(DATA.skills).map(([group, list]) => (
          <Panel key={group} p={6}>
            <Text fontFamily="mono" fontSize="sm" letterSpacing="0.15em" textTransform="uppercase" color="space.sun" mb={4}>
              <Text as="span" color="space.star" textShadow="0 0 8px #fff6d8" mr={2}>✦</Text>{group}
            </Text>
            <HStack wrap="wrap" gap={2}>
              {list.map((s) => (
                <Badge key={s} fontSize="xs" px={3} py={1} borderRadius="full" bg="rgba(123,92,255,.14)"
                  color="space.text" border="1px solid" borderColor="space.line" textTransform="none" fontWeight="normal"
                  h="auto" maxW="100%" whiteSpace="normal" wordBreak="break-word" textAlign="left">
                  {s}
                </Badge>
              ))}
            </HStack>
          </Panel>
        ))}
      </SimpleGrid>
    </Section>
  );
}

const whatsappUrl = `https://wa.me/${DATA.whatsapp}?text=${encodeURIComponent(DATA.whatsappMessage)}`;

function WhatsAppIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12 2a10 10 0 1 0 5.1 18.6L22 22l-1.4-4.9A10 10 0 0 0 12 2z" />
      <path fill="#128c4a" d="M8.5 7.5c-.3.3-.8 1-.5 2 .6 2 2.9 4.4 5 5 1 .3 1.7-.2 2-.5l.4-.9-1.6-.9-.8.6c-1.2-.4-2-1.3-2.4-2.4l.6-.8-.9-1.6z" />
    </svg>
  );
}

const btnWhatsApp = {
  bg: "#25d366",
  color: "#05290f",
  borderRadius: "full",
  px: 6,
  fontWeight: "medium",
  boxShadow: "0 0 24px rgba(37,211,102,.4)",
  _hover: { bg: "#3be07a", transform: "translateY(-2px)" },
  transition: "all .25s",
};

export function WhatsAppFloat() {
  return (
    <Link href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Conversar no WhatsApp" title="Conversar no WhatsApp"
      position="fixed" right={{ base: 4, md: 6 }} bottom={{ base: 4, md: 6 }} zIndex={20}
      w="56px" h="56px" borderRadius="full" display="grid" placeItems="center"
      bg="#25d366" color="#05290f" boxShadow="0 6px 24px rgba(37,211,102,.5)"
      _hover={{ bg: "#3be07a", transform: "scale(1.08)", textDecoration: "none" }} transition="all .25s">
      <WhatsAppIcon size={30} />
    </Link>
  );
}

export function Contact() {
  return (
    <Section id="contato" tag="// 05 · Transmissão">
      <Panel textAlign="center" py={14} px={6}
        bg="radial-gradient(circle at 50% 0%, rgba(123,92,255,.25), transparent 70%), rgba(18,22,52,.55)">
        <Parallax speed={-0.08}>
          <Heading as="h2" fontSize={{ base: "3xl", md: "4xl" }} lineHeight="1.15" mb={5}>Vamos construir algo além da órbita?</Heading>
        </Parallax>
        <Text color="space.muted" maxW="520px" mx="auto" mb={7}>
          Aberto a novas missões, colaborações e conversas sobre tecnologia.
        </Text>
        <HStack justify="center" gap={3.5} wrap="wrap">
          <Button asChild {...btnWhatsApp}>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Chamar no WhatsApp</a>
          </Button>
          <Button asChild {...btnPrimary}><a href={`mailto:${DATA.email}`}>Enviar sinal ✉</a></Button>
        </HStack>
        <Text fontFamily="mono" fontSize="sm" color="space.muted" mt={5}>
          {DATA.email} · {DATA.phone}
        </Text>
        <HStack justify="center" gap={3.5} wrap="wrap" mt={5.5}>
          {DATA.socials.map((s) => (
            <Button key={s.label} asChild {...btnGhost}><a href={s.url} target="_blank" rel="noopener">{s.label}</a></Button>
          ))}
        </HStack>
      </Panel>
    </Section>
  );
}

export function Footer() {
  return (
    <Box as="footer" position="relative" zIndex={1} textAlign="center" py={10} px={5} fontFamily="mono" fontSize="xs" color="space.muted">
      © {new Date().getFullYear()} {DATA.name} · Feito entre as estrelas ✦
    </Box>
  );
}
