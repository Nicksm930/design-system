import type { ButtonProps } from "@mantine/core";
import type { ButtonHTMLAttributes } from "react";

export type DSButtonProps = ButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    tone?: "primary" | "neutral";
  };
