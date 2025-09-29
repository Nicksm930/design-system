import React, { useState } from "react";
import {
  AppShell,
  Text,
  Burger,
  useMantineTheme,
  Group,
  ActionIcon,
  ScrollArea,
  Stack,
  Center,
  UnstyledButton,
} from "@mantine/core";
import { Bell } from "lucide-react";

type MenuItem = {
  label: string;
  path: string;
  icon?: React.ReactNode;
};

type LayoutProps = {
  children: React.ReactNode;
  menu: MenuItem[];
  renderMenuItem?: (item: MenuItem) => React.ReactNode; // ✅ new prop
};

const Layout: React.FC<LayoutProps> = ({ children, menu, renderMenuItem }) => {
  const theme = useMantineTheme();
  const [opened, setOpened] = useState(false);

  return (
    <AppShell
      header={{ height: 50 }}
      footer={{ height: 30 }}
      navbar={{ width: 80, breakpoint: "sm", collapsed: { mobile: !opened } }}
      padding="xs"
    >
      {/* HEADER */}
      <AppShell.Header bg={theme.colors.brand?.[5] || "#cf5813"}>
        <Group justify="space-between" h="100%" px="sm">
          <Text fw={600} size="sm" c="white">
            🚀 Layout
          </Text>
          <ActionIcon variant="subtle" aria-label="Notifications" c="white">
            <Bell size={18} color="white" />
          </ActionIcon>
        </Group>
      </AppShell.Header>

      {/* NAVBAR */}
      <AppShell.Navbar p={4}>
        <ScrollArea h="100%">
          <Stack align="center" gap={6} justify="center">
            {menu.map((item) =>
              renderMenuItem ? (
                renderMenuItem(item) // ✅ let host decide
              ) : (
                <UnstyledButton key={item.path} w="100%">
                  <Stack align="center" gap={2}>
                    <Center w={28} h={28}>
                      {item.icon}
                    </Center>
                    <Text size="10px" ta="center">
                      {item.label}
                    </Text>
                  </Stack>
                </UnstyledButton>
              )
            )}
          </Stack>
        </ScrollArea>
      </AppShell.Navbar>

      {/* MAIN */}
      <AppShell.Main>{children}</AppShell.Main>

      {/* FOOTER */}
      <AppShell.Footer>
        <Group h="100%" px="xs" justify="center">
          <Text size="10px" c="dimmed">
            © 2025 My App
          </Text>
        </Group>
      </AppShell.Footer>
    </AppShell>
  );
};

export default Layout;
