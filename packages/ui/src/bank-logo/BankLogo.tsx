import { IconBuildingBank } from "@tabler/icons-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn.ts";
import { type BankId, bankLogos, banks } from "./logos.ts";

export const bankLogoVariants = cva("inline-flex shrink-0 object-contain", {
  variants: {
    // sm 12px, no meio de um texto (a segunda linha do List); md 20px, como um ícone; lg 24px,
    // o espaço do ícone do Avatar lg, como a mídia de uma fatura.
    size: {
      sm: "size-3 rounded-sm",
      md: "size-5 rounded-sm",
      lg: "size-6 rounded-sm",
    },
  },
  defaultVariants: { size: "md" },
});

export interface BankLogoProps extends VariantProps<typeof bankLogoVariants> {
  /**
   * O banco: `nubank`, `xp`, `itau`, `amazon`, `c6`, `picpay`, `wise` ou `revolut`. Um banco fora
   * da lista (ou nenhum) mostra o ícone genérico de banco.
   */
  bank?: BankId | (string & {}) | null;
  /**
   * O nome do banco para o leitor de tela. Sem ele, o logo é decorativo: use assim quando o nome
   * já aparece ao lado, como em "Nubank" na descrição de um gasto.
   */
  label?: string;
  className?: string;
}

const isBank = (bank: string | null | undefined): bank is BankId =>
  bank != null && Object.hasOwn(bankLogos, bank);

/**
 * O favicon de um banco, para mostrar com que cartão ou conta algo foi pago. Os logos vêm dentro
 * do pacote (veja `banks`). Banco sem logo vira o ícone genérico de banco, no mesmo tamanho.
 */
export function BankLogo({ bank, size, label, className }: BankLogoProps) {
  const classes = cn(bankLogoVariants({ size }), className);
  if (!isBank(bank)) {
    return label ? (
      <IconBuildingBank role="img" aria-label={label} className={classes} />
    ) : (
      <IconBuildingBank aria-hidden="true" className={classes} />
    );
  }
  return (
    <img
      src={bankLogos[bank]}
      alt={label ?? ""}
      aria-hidden={label ? undefined : true}
      className={classes}
    />
  );
}

export { type BankId, banks };
