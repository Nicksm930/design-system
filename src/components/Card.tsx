import { Card as MCard, type CardProps } from "@mantine/core";

export default function Card({
  radius = "lg",
  withBorder = true,
  shadow = "sm",
  ...rest
}: CardProps) {
  return (
    <MCard radius={radius} withBorder={withBorder} shadow={shadow} {...rest} />
  );
}
