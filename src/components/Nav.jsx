import { Box, Flex, HStack, Link, Text } from "@chakra-ui/react";
import { DATA } from "../data.js";

const links = [
  ["#sobre", "Sobre"],
  ["#trajetoria", "Trajetória"],
  ["#projetos", "Projetos"],
  ["#habilidades", "Habilidades"],
  ["#contato", "Contato"],
];

export default function Nav() {
  return (
    <Box as="header" position="fixed" top={0} left={0} right={0} zIndex={10} backdropFilter="blur(10px)"
      bgImage="linear-gradient(to bottom, rgba(5,6,15,.85), rgba(5,6,15,.3))" borderBottom="1px solid" borderColor="space.line">
      <Flex as="nav" maxW="1100px" mx="auto" align="center" justify="space-between" px={5} py={3.5}>
        <Link href="#hero" display="flex" alignItems="center" gap={2.5} color="space.text" _hover={{ textDecoration: "none" }}>
          <Box w="10px" h="10px" borderRadius="full" bg="space.sun" boxShadow="0 0 12px #ffb347" />
          <Text fontFamily="mono" fontWeight="medium" letterSpacing="0.08em" color="space.text">
            {DATA.name.toUpperCase().replace(/\s+/g, ".")}
          </Text>
        </Link>
        <HStack as="ul" gap={6} listStyleType="none" fontSize="sm" color="space.muted" display={{ base: "none", md: "flex" }}>
          {links.map(([href, label]) => (
            <li key={href}>
              <Link href={href} color="space.muted" _hover={{ color: "space.text", textDecoration: "none" }}>{label}</Link>
            </li>
          ))}
        </HStack>
      </Flex>
    </Box>
  );
}
