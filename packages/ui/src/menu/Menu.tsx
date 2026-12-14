import { Content, Item, Portal, Root, Separator, Trigger } from "@radix-ui/react-dropdown-menu";
import type { ComponentProps, ReactElement, ReactNode } from "react";
import { cn } from "../lib/cn.ts";

export interface MenuProps {
  /** O que abre o menu: um botão, como `<IconButton aria-label="Mais opções" icon={<IconDots />} />`. */
  trigger: ReactElement;
  /** As ações: um `MenuItem` para cada, com `MenuSeparator` entre os grupos. */
  children: ReactNode;
  /** Lado em que o menu abre. Se não couber, ele vai para o lado oposto. */
  side?: "top" | "right" | "bottom" | "left";
  /** Alinhamento em relação ao gatilho. O padrão é `end`: o ⋯ costuma ficar na ponta direita. */
  align?: "start" | "center" | "end";
  /** Aberto ou fechado, quando quem usa controla. Use junto com `onOpenChange`. */
  open?: boolean;
  /** Avisa quando o menu abre ou fecha. */
  onOpenChange?: (open: boolean) => void;
  /**
   * Com `true`, a página por trás fica travada (sem rolar nem clicar) enquanto o menu está aberto.
   * O padrão é `false`: num menu curto de ações, travar a página faz ela pular no celular.
   */
  modal?: boolean;
  /** Classes da lista. */
  className?: string;
}

/**
 * Menu de ações: abre a partir de um botão e lista o que dá para fazer com um item. Mesmo visual
 * da lista do Select. Pelo teclado: Enter, Espaço ou ↓ abrem, as setas andam, a primeira letra
 * pula até a ação, Esc fecha e o foco volta para o botão.
 */
export function Menu({
  trigger,
  children,
  side = "bottom",
  align = "end",
  open,
  onOpenChange,
  modal = false,
  className,
}: MenuProps) {
  return (
    <Root open={open} onOpenChange={onOpenChange} modal={modal}>
      <Trigger asChild>{trigger}</Trigger>
      <Portal>
        <Content
          side={side}
          align={align}
          // 4px (spacing-1) do botão, como a lista do Select.
          sideOffset={4}
          // Longe das bordas da tela, para não encostar nelas no celular.
          collisionPadding={16}
          className={cn(
            "z-50 flex flex-col gap-0.5",
            // No máximo a altura que cabe na tela: a lista rola por dentro.
            "max-h-[var(--radix-dropdown-menu-content-available-height)] overflow-y-auto",
            // A mesma lista do Select md: canto de 12px, fundo surface, contorno e sombra de menus.
            "rounded-xl bg-surface p-1 ring-1 ring-subtle shadow-overlay",
            "inset-shadow-highlight animate-enter-exit",
            className,
          )}
        >
          {children}
        </Content>
      </Portal>
    </Root>
  );
}

export interface MenuItemProps extends Omit<ComponentProps<typeof Item>, "asChild"> {
  /** Ícone antes do texto: `icon={<IconPencil />}`. Decorativo: o leitor de tela lê só o texto. */
  icon?: ReactNode;
  /**
   * Ação que apaga ou não tem volta, como Excluir: texto e ícone em vermelho e fundo rosado no
   * destaque. A cor nunca é o único aviso: o texto diz a ação.
   */
  destructive?: boolean;
}

/** Uma ação do menu. `onSelect` roda ao clicar ou apertar Enter, e o menu fecha em seguida. */
export function MenuItem({
  className,
  icon,
  destructive = false,
  children,
  ...props
}: MenuItemProps) {
  return (
    <Item
      className={cn(
        "flex cursor-pointer items-center gap-2 select-none whitespace-nowrap",
        // As medidas do item do Select md: 10px à esquerda, 8px em cima e embaixo, canto de 8px.
        // À direita, 16px: sem o check do Select, o texto respira até a borda.
        "rounded-lg py-2 pr-4 pl-2.5",
        "text-body-md outline-none",
        "[&_svg]:size-4",
        destructive
          ? // O fundo rosado do Button destructive-secondary, onde o texto vermelho passa de 4.5:1.
            "text-danger [&_svg]:text-icon-danger data-highlighted:bg-danger-subtle-hovered"
          : // Destaque (mouse ou setas) em neutral-hovered, como a lista do Select.
            "text-default [&_svg]:text-icon-subtle data-highlighted:bg-neutral-hovered",
        "data-disabled:cursor-not-allowed data-disabled:text-disabled",
        "data-disabled:[&_svg]:text-icon-disabled",
        className,
      )}
      {...props}
    >
      {icon ? (
        <span aria-hidden="true" className="inline-flex shrink-0">
          {icon}
        </span>
      ) : null}
      {children}
    </Item>
  );
}

/** Linha entre grupos de ações, por exemplo antes do Excluir. O leitor de tela a anuncia como separador. */
export function MenuSeparator({ className }: { className?: string }) {
  return <Separator className={cn("mx-2 my-1 border-t border-subtle", className)} />;
}
