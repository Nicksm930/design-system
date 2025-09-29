import { MantineThemeOverride } from "@mantine/core";
import tokens from "./theme.json";

type Tokens = typeof tokens;

export function themeFromTokens(cfg: Tokens): MantineThemeOverride {
  const colorsBrand = (cfg.brandColor.primaryScale as string[])
    .slice(0, 10)
    .concat(Array(10).fill(""))
    .slice(0, 10) as [
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string
  ];
  const neutralScale = (cfg.brandColor.neutralScale as string[])
    .slice(0, 10)
    .concat(Array(10).fill(""))
    .slice(0, 10) as [
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string
  ];

  return {
    fontFamily: cfg.typography.fontFamily,
    headings: {
      fontFamily: cfg.typography.headings.fontFamily,
      sizes: {
        h1: {
          fontSize: cfg.typography.headings.sizes.h1,
          lineHeight: cfg.typography.headings.lineHeight.h1,
          fontWeight: String(cfg.typography.headings.weights.h1),
        },
        h2: {
          fontSize: cfg.typography.headings.sizes.h2,
          lineHeight: cfg.typography.headings.lineHeight.h2,
          fontWeight: String(cfg.typography.headings.weights.h2),
        },
        h3: {
          fontSize: cfg.typography.headings.sizes.h3,
          lineHeight: cfg.typography.headings.lineHeight.h3,
          fontWeight: String(cfg.typography.headings.weights.h3),
        },
      },
    },
    colors: {
      brand: colorsBrand,
      gray: neutralScale,
    },
    primaryColor: "brand",
    defaultRadius: "md",
    spacing: cfg.spacing,
    primaryShade: { light: 5, dark: 7 },
  };
}
