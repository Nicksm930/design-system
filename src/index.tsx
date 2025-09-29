import { createRoot } from "react-dom/client";
import {
  MantineProvider,
  ColorSchemeScript,
  Container,
  Title,
  Text,
} from "@mantine/core";
import Layout from "./components/Layout";
import theme from "./theme/theme";
import "@mantine/core/styles.css";

// Example static menu for local preview
const menu = [
  { label: "Dashboard", path: "/", icon: "🏠" },
  { label: "Master", path: "/users", icon: "👥" },
  {
    label: "Settings",
    path: "/settings",
    icon: "⚙",
    children: [
      { label: "Profile", path: "/settings/profile" },
      { label: "Billing", path: "/settings/billing" },
    ],
  },
];

const root = createRoot(document.getElementById("root")!);

root.render(
  <>
    <ColorSchemeScript defaultColorScheme="light" />
    <MantineProvider theme={theme} defaultColorScheme="light">
      <Layout menu={menu}>
        <Container>
          <Title order={1} c="brand.5" fw={700}>
            Design System Local Preview
          </Title>
          <Text size="lg" mt="sm">
            This preview is using <strong>{theme.fontFamily}</strong> and the
            brand color <strong>{theme.colors?.brand?.[5] || "#916123"}</strong>
            .
          </Text>
        </Container>
      </Layout>
    </MantineProvider>
  </>
);
