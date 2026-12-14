import type { ComponentProps, ReactNode } from "react";
import { useId } from "react";
import { cn } from "../lib/cn.ts";

export interface PanelProps extends Omit<ComponentProps<"section">, "title"> {
  /** Ícone antes do título, de 24px: `icon={<IconCar />}`. Decorativo: o título já diz o que é. */
  icon?: ReactNode;
  /** O título do painel, em title-sm. Fica numa linha só e corta com "…" quando não cabe. */
  title: ReactNode;
  /** O nível do título na página. Padrão: `h2`. Use `h3` para um painel dentro de outra seção. */
  titleAs?: "h2" | "h3" | "h4";
  /** Embaixo do título, a 8px: o que o painel mostra, em body-md apagado. Quebra linha. */
  description?: ReactNode;
  /**
   * À direita do título: um Button ghost sm, como "Ver todos" com IconArrowUpRight, que leva para
   * a tela completa (`<Button asChild variant="ghost" size="sm" iconRight={…}><a href="/x" /></Button>`).
   */
  action?: ReactNode;
  /** No fim do painel, sempre embaixo: um Button secondary de largura total, como "Nova receita". */
  footer?: ReactNode;
  /** O conteúdo do painel: uma lista, um gráfico, valores. Cresce e empurra o rodapé para baixo. */
  children?: ReactNode;
}

/**
 * Painel de uma seção da página: título com ícone, descrição, uma ação no canto, o conteúdo e um
 * botão de rodapé. É a seção (section) nomeada pelo título. Para um bloco de métrica, como "Total
 * do mês", use o Card.
 */
export function Panel({
  icon,
  title,
  titleAs: Title = "h2",
  description,
  action,
  footer,
  children,
  className,
  "aria-labelledby": labelledBy,
  ...props
}: PanelProps) {
  const titleId = useId();
  return (
    <section
      aria-labelledby={labelledBy ?? titleId}
      className={cn(
        // Canto de 16px, um degrau acima dos 12px dos campos e botões que vão dentro dele.
        "flex flex-col gap-4 overflow-hidden rounded-2xl border border-subtle bg-surface-raised p-4 text-default",
        className,
      )}
      {...props}
    >
      {/* Cabeçalho: título e ação numa linha, a descrição embaixo, a 8px. */}
      <div className="flex flex-col gap-2">
        <div className="flex items-start gap-4">
          {/* O título fica centrado na altura do botão da ação (32px). */}
          <div className="flex min-h-8 min-w-0 flex-1 items-center gap-2">
            {icon ? (
              <span aria-hidden="true" className="flex shrink-0 text-icon-default [&_svg]:size-6">
                {icon}
              </span>
            ) : null}
            <Title id={titleId} className="truncate text-title-sm text-default">
              {title}
            </Title>
          </div>
          {action ? <div className="flex shrink-0">{action}</div> : null}
        </div>
        {description ? <p className="text-body-md text-subtle">{description}</p> : null}
      </div>
      {children != null ? <div className="min-h-0 flex-1">{children}</div> : null}
      {footer ? <div className="flex flex-col [&>*]:w-full">{footer}</div> : null}
    </section>
  );
}
