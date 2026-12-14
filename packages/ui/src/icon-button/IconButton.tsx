import { Slot, Slottable } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import type { ReactElement, ReactNode } from "react";
import { type ButtonProps, buttonVariants } from "../button/Button.tsx";
import { cn } from "../lib/cn.ts";

/**
 * O IconButton é o Button sem texto: os mesmos estilos, com largura igual à altura e sem o
 * padding dos lados. Assim ele acompanha qualquer mudança no Button.
 */
export const iconButtonVariants = cva("px-0", {
  variants: {
    size: {
      sm: "w-8",
      md: "w-10",
    },
  },
  defaultVariants: { size: "md" },
});

export interface IconButtonProps
  extends Omit<ButtonProps, "iconLeft" | "iconRight" | "children" | "aria-label"> {
  /**
   * O nome do botão para o leitor de tela, e não só para ele: sem texto na tela, é a única
   * coisa que diz o que o botão faz. Obrigatório. Escreva a ação: "Fechar", "Mais opções".
   */
  "aria-label": string;
  /** O ícone: `icon={<IconDots />}`. Ganha o tamanho certo para cada `size`. */
  icon: ReactNode;
  /** Só com `asChild`: o elemento que vira o botão, por exemplo um link vazio `<a href="/" />`. */
  children?: ReactElement;
}

/**
 * Botão só com ícone, quadrado. Para ações que se repetem e que o ícone deixa claras: fechar,
 * mais opções, navegação. O padrão é o ghost, o mais discreto.
 */
export function IconButton({
  className,
  variant = "ghost",
  size,
  asChild = false,
  type,
  icon,
  children,
  ...props
}: IconButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      // Sem `type`, um botão dentro de um formulário envia o formulário.
      type={asChild ? type : (type ?? "button")}
      className={cn(buttonVariants({ variant, size }), iconButtonVariants({ size }), className)}
      {...props}
    >
      {/* O nome vem do aria-label, nunca do ícone. */}
      <span aria-hidden="true" className="inline-flex shrink-0">
        {icon}
      </span>
      {asChild ? <Slottable>{children}</Slottable> : null}
    </Comp>
  );
}
