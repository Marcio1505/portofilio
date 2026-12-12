import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const config = defineConfig({
  globalCss: {
    html: { scrollBehavior: "smooth", bg: "space.void", colorScheme: "dark" },
    body: {
      bg: "space.void",
      color: "space.text",
      fontFamily: "body",
      lineHeight: "1.6",
      overflowX: "hidden",
    },
    a: { color: "inherit", textDecoration: "none" },
  },
  theme: {
    tokens: {
      fonts: {
        heading: { value: "'Space Grotesk', system-ui, sans-serif" },
        body: { value: "'Space Grotesk', system-ui, sans-serif" },
        mono: { value: "'JetBrains Mono', ui-monospace, monospace" },
      },
      colors: {
        space: {
          void: { value: "#05060f" },
          panel: { value: "rgba(18,22,52,.55)" },
          line: { value: "rgba(160,170,255,.14)" },
          text: { value: "#e8eaff" },
          muted: { value: "#9aa0c8" },
          star: { value: "#fff6d8" },
          nebula: { value: "#7b5cff" },
          pink: { value: "#ff5ca8" },
          aurora: { value: "#4de1ff" },
          sun: { value: "#ffb347" },
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
