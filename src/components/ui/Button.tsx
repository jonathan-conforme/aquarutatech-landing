import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

export const buttonStyles = {
  base: "inline-flex items-center justify-center rounded-2xl px-6 py-3 text-sm font-bold transition-all duration-200 active:scale-[0.98]",
  variants: {
    // Botón Destacado (Plan Popular): CTA Sólido de Gran Contraste
    primary:
      "bg-sky-600 text-white shadow-md shadow-sky-500/20 hover:bg-sky-500 hover:shadow-lg hover:shadow-sky-500/30",
    
    // Botón Secundario (UX Atractivo): Tono suave, legible y con contraste claro
    secondary:
      "bg-sky-50/80 border border-sky-200/80 text-sky-950 hover:bg-sky-100 hover:border-sky-300 hover:text-sky-900 shadow-sm",
  },
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        buttonStyles.base,
        buttonStyles.variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}