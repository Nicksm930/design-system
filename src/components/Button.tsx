import { Button as MButton, type ButtonProps } from "@mantine/core";

export type DSButtonProps = ButtonProps & { tone?: "primary" | "neutral" };

export default function Button({
  tone = "primary",
  radius = "md",
  size = "md",
  ...rest
}: DSButtonProps) {
  const variant = tone === "primary" ? "filled" : "light";
  return <MButton variant={variant} radius={radius} size={size} {...rest} />;
}
