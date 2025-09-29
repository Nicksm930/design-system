import type { MantineThemeOverride } from "@mantine/core";
import { themeFromTokens } from "./themeFromTokens";
import tokens from "./theme.json";

const theme: MantineThemeOverride = themeFromTokens(tokens);
export default theme;
