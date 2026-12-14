import { Slot, Slottable } from "@radix-ui/react-slot";
import type { ComponentProps, MouseEventHandler, ReactElement, ReactNode } from "react";
import { cn } from "../lib/cn.ts";

export interface ListProps extends ComponentProps<"ul"> {}

/**
 * Lista "solta": sem fundo, sem canto e sem respiro dos lados, só uma linha fina entre os itens.
 * Vai dentro de um painel (Card), junto do título, para nenhum título ficar sobre o fundo da página.
 */
export function List({ className, ...props }: ListProps) {
  return (
    <ul
      className={cn(
        "flex flex-col [&>li:not(:last-child)]:border-b [&>li]:border-subtle",
        className,
      )}
      {...props}
    />
  );
}

export interface ListItemProps
  extends Omit<ComponentProps<"li">, "title" | "value" | "onClick" | "children"> {
  /**
   * O que vem antes do texto: um Avatar lg (40px). Para uma coisa, o quadrado com um ícone ou um
   * logo de 24px, `<Avatar shape="square" size="lg" icon={<IconCar />} />`; para uma pessoa, a foto.
   */
  media?: ReactNode;
  /**
   * Um selo no canto de baixo à direita da mídia, como o Avatar xs de quem pagou. Ganha um anel da
   * cor do fundo da linha, que o recorta da mídia.
   */
  mediaBadge?: ReactNode;
  /** O nome do item, na primeira linha. Corta com "…" quando não cabe. */
  title: ReactNode;
  /** Ao lado do título, a 6px, uma Badge sm de status. Nunca encolhe: o título corta antes. */
  badge?: ReactNode;
  /**
   * A segunda linha, em texto menor e apagado. Com uma lista, os itens ganham "·" entre eles, a 4px:
   * `["Nome", <><IconCreditCard /> Cartão</>, "Ontem"]`. Ícones têm 12px e ficam a 4px do texto.
   * O que não cabe é cortado.
   */
  description?: ReactNode | ReactNode[];
  /** O valor, à direita, com os números alinhados: `R$ 12,40`. */
  value?: ReactNode;
  /**
   * A cor do valor: `default`; `success` para dinheiro que entra (+R$ 800,00); `caution` para algo
   * em aberto, como um empréstimo a receber; `struck` (riscado e apagado) para o que já foi
   * resolvido ou desfeito, como um empréstimo recebido ou um estorno. A cor nunca é o único aviso:
   * diga o estado no texto da linha (uma Badge ou o detalhe do valor).
   */
  valueTone?: "default" | "success" | "caution" | "struck";
  /**
   * Embaixo do valor, em texto menor e apagado, também com ícone de 12px:
   * `<><IconUsers /> Casal</>`. Com uma lista, os itens ganham "·" entre eles.
   */
  valueDescription?: ReactNode | ReactNode[];
  /**
   * Uma ação à direita, fora da área de toque da linha, como um IconButton sm de mais opções ou
   * um Button sm "Recebi".
   */
  action?: ReactNode;
  /** Torna a linha um botão: tocar nela abre os detalhes, por exemplo. */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /**
   * Torna a linha um link: passe o link vazio como filho, `<ListItem asChild …><a href="/x" /></ListItem>`.
   * Também serve para o Link do Next.
   */
  asChild?: boolean;
  /** Só com `asChild`: o elemento que vira a linha, como um link. */
  children?: ReactElement;
}

/** As linhas de baixo (descrição e a do valor): body-sm apagado, ícones de 12px a 4px do texto. */
const secondLine = [
  "flex min-w-0 items-center gap-1 text-body-sm text-subtle",
  "[&_svg]:size-3 [&_svg]:shrink-0 [&_svg]:text-icon-default",
];

/** Cor do valor para cada `valueTone`. */
const valueTones = {
  default: "text-default",
  success: "text-success",
  caution: "text-caution",
  struck: "text-subtle line-through",
} as const;

/** Itens da segunda linha: cada um com ícone e texto a 4px; com uma lista, um "·" entre eles. */
function Parts({ children }: { children: ReactNode | ReactNode[] }) {
  if (!Array.isArray(children)) return <span className="flex items-center gap-1">{children}</span>;
  const items = children.filter((item) => item != null && item !== false && item !== "");
  return items.map((item, i) => (
    // A ordem dos itens não muda entre renderizações: o índice serve de chave.
    // biome-ignore lint/suspicious/noArrayIndexKey: lista fixa, sem reordenar.
    <span key={i} className="flex items-center gap-1">
      {/* O divisor é o "·" da fonte, numa caixa própria, a 4px do texto de cada lado (como no Figma). */}
      {i > 0 ? (
        <span aria-hidden="true" data-slot="divider" className="shrink-0">
          ·
        </span>
      ) : null}
      {i > 0 ? " " : null}
      {item}
    </span>
  ));
}

/**
 * Uma linha da lista: à esquerda a mídia, o título (com badge) e a descrição; à direita o valor e,
 * embaixo dele, um detalhe. Com `onClick` vira botão, com `asChild` vira link, e sem nenhum dos
 * dois é só leitura.
 */
export function ListItem({
  className,
  media,
  mediaBadge,
  title,
  badge,
  description,
  value,
  valueTone = "default",
  valueDescription,
  action,
  onClick,
  asChild = false,
  children,
  ...props
}: ListItemProps) {
  const interactive = asChild || Boolean(onClick);
  const rowClass = cn(
    // 16px em cima e embaixo, nada dos lados; 12px entre os blocos.
    "flex min-w-0 flex-1 items-center gap-3 py-4 text-left",
    interactive && [
      // O cursor de clique fica só no título (abaixo), não na linha toda.
      "cursor-default",
      // O foco aparece por fora da linha, como nos botões.
      "outline-focus focus-visible:outline-2 focus-visible:outline-offset-2",
    ],
  );

  /*
   * Os espaços (" ") entre as partes não aparecem, porque o flex os ignora, mas o leitor de tela
   * lê "Uber Casal R$ 12,40" no nome do botão, e não "UberCasalR$ 12,40".
   */
  const content = (
    <>
      {media ? (
        // O bloco tem sempre 44px: a mídia de 40px e mais 4px, o quanto o selo passa dela. Com ou sem selo, o texto começa no mesmo lugar em todas as linhas.
        <span data-slot="media" className="relative flex shrink-0 pr-1">
          {media}
          {mediaBadge ? (
            <span className="absolute right-0 bottom-0 flex rounded-full ring-2 ring-[var(--ali-color-background-neutral)] [&>*]:shadow-none">
              {mediaBadge}
            </span>
          ) : null}
        </span>
      ) : null}
      {/* Bloco do meio: título (com badge) e descrição, 6px entre as linhas. */}
      <span className="flex min-w-0 flex-1 flex-col gap-1.5">
        <span className="flex min-w-0 items-center gap-1.5">
          <span
            className={cn("truncate text-label-lg text-default", interactive && "cursor-pointer")}
          >
            {title}
          </span>
          {badge ? " " : null}
          {badge ? <span className="flex shrink-0">{badge}</span> : null}
        </span>
        {description ? " " : null}
        {description ? (
          <span className={cn(secondLine, "overflow-hidden whitespace-nowrap")}>
            <Parts>{description}</Parts>
          </span>
        ) : null}
      </span>
      {/* Bloco da direita: valor e o detalhe dele, alinhados à direita. */}
      {value != null || valueDescription ? " " : null}
      {value != null || valueDescription ? (
        <span className="flex shrink-0 flex-col items-end gap-1.5">
          {value != null ? (
            <span className={cn("text-label-lg tabular-nums", valueTones[valueTone])}>{value}</span>
          ) : null}
          {value != null && valueDescription ? " " : null}
          {valueDescription ? (
            <span className={cn(secondLine, "whitespace-nowrap")}>
              <Parts>{valueDescription}</Parts>
            </span>
          ) : null}
        </span>
      ) : null}
    </>
  );

  return (
    <li
      className={cn(
        // Sem hover nem canto: a linha sempre fica dentro de uma lista ou de um painel.
        "flex items-center gap-3",
        className,
      )}
      {...props}
    >
      {asChild ? (
        <Slot className={rowClass}>
          {content}
          <Slottable>{children}</Slottable>
        </Slot>
      ) : onClick ? (
        <button type="button" onClick={onClick} className={rowClass}>
          {content}
        </button>
      ) : (
        <div className={rowClass}>{content}</div>
      )}
      {action ? <span className="flex shrink-0">{action}</span> : null}
    </li>
  );
}
