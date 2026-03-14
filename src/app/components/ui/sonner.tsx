"use client";

import { useTheme } from "../../context/ThemeContext";
import { Toaster as Sonner, ToasterProps } from "sonner";

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--success-bg": "#D3000D",
          "--success-text": "#ffffff",
          "--success-border": "#D70025",
          "--error-bg": "#09082F",
          "--error-text": "#ffffff",
          "--error-border": "#11104D",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          success: "!bg-gradient-to-r !from-[#D3000D] !to-[#D70025] !text-white !border-none",
          error: "!bg-gradient-to-r !from-[#09082F] !to-[#11104D] !text-white !border-none",
          info: "!border-[#D3000D]",
          warning: "!border-[#D70025]",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };