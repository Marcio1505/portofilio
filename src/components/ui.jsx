import { Box, Heading, Text } from "@chakra-ui/react";
import { Parallax } from "../hooks/parallax.jsx";
import { useReveal } from "../hooks/useReveal.js";

export function Panel({ children, ...rest }) {
  return (
    <Box bg="space.panel" border="1px solid" borderColor="space.line" borderRadius="18px"
      p={7} backdropFilter="blur(6px)" {...rest}>
      {children}
    </Box>
  );
}

export function Section({ id, tag, title, children }) {
  const [ref, visible] = useReveal();
  return (
    <Box as="section" id={id} ref={ref} className={`reveal ${visible ? "in" : ""}`}
      position="relative" zIndex={1} maxW="1100px" mx="auto" px={5} pt="110px" pb={10}>
      {tag && (
        <Text fontFamily="mono" fontSize="xs" letterSpacing="0.2em" textTransform="uppercase" color="space.aurora" mb={3}>
          {tag}
        </Text>
      )}
      {title && (
        <Parallax speed={-0.08}>
          <Heading as="h2" fontSize={{ base: "3xl", md: "4xl" }} lineHeight="1.15" mb={7}>
            {title}
          </Heading>
        </Parallax>
      )}
      {children}
    </Box>
  );
}

export const btnPrimary = {
  bgImage: "linear-gradient(90deg, #7b5cff, #ff5ca8)",
  color: "white",
  borderRadius: "full",
  px: 6,
  boxShadow: "0 0 24px rgba(123,92,255,.45)",
  _hover: { transform: "translateY(-2px)" },
  transition: "transform .25s",
};

export const btnGhost = {
  variant: "outline",
  color: "space.text",
  borderColor: "space.line",
  borderRadius: "full",
  px: 6,
  _hover: { borderColor: "space.aurora", color: "space.aurora", bg: "transparent", transform: "translateY(-2px)" },
  transition: "all .25s",
};
