import { Box } from "@chakra-ui/react";
import Starfield from "./components/Starfield.jsx";
import Backdrop from "./components/Backdrop.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import { About, Contact, Footer, Projects, Skills, Timeline, WhatsAppFloat } from "./components/Sections.jsx";

export default function App() {
  return (
    <Box position="relative" minH="100vh" overflow="hidden">
      <Starfield />
      <Backdrop />
      <Nav />
      <Box as="main" position="relative" zIndex={1}>
        <Hero />
        <About />
        <Timeline />
        <Projects />
        <Skills />
        <Contact />
      </Box>
      <Footer />
      <WhatsAppFloat />
    </Box>
  );
}
