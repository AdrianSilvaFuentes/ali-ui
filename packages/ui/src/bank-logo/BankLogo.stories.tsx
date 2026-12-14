import type { Meta, StoryObj } from "@storybook/react-vite";
import { BankLogo, banks } from "./BankLogo.tsx";

const meta = {
  title: "Components/Data display/BankLogo",
  component: BankLogo,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "O favicon de um banco, para mostrar com que cartão ou conta algo foi pago. Os logos vêm dentro do pacote: Nubank, XP, Itaú, Amazon, C6, PicPay, Wise e Revolut. Um banco fora da lista, ou nenhum, mostra o ícone genérico de banco no mesmo tamanho.\n\nTrês tamanhos: sm 12px, para o meio de um texto, como na segunda linha do List; md 20px, como um ícone, por exemplo no leading de uma opção do Select; lg 24px, o espaço do ícone do Avatar lg, como a mídia de uma fatura no List. Canto sm (4px).\n\nSem label, o logo é decorativo: use assim quando o nome do banco já aparece ao lado. Com label, o leitor de tela anuncia o nome.",
      },
    },
  },
  args: { bank: "nubank", size: "md" },
  argTypes: {
    bank: {
      control: "select",
      options: [...banks.map((b) => b.id), "outro"],
      description: "O banco. Fora da lista, mostra o ícone genérico de banco.",
    },
    size: {
      control: "inline-radio",
      options: ["sm", "md", "lg"],
      description:
        "sm 12px, no meio de um texto; md 20px, como um ícone; lg 24px, dentro do Avatar lg.",
      table: { defaultValue: { summary: "md" } },
    },
    label: { control: "text", description: "O nome do banco para o leitor de tela." },
  },
} satisfies Meta<typeof BankLogo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const All: Story = {
  name: "Todos os bancos",
  render: (args) => (
    <div className="grid grid-cols-[auto_auto_auto_1fr] items-center gap-x-4 gap-y-3 text-body-md text-default">
      {banks.map((b) => (
        <div key={b.id} className="contents">
          <BankLogo {...args} bank={b.id} size="sm" />
          <BankLogo {...args} bank={b.id} size="md" />
          <BankLogo {...args} bank={b.id} size="lg" />
          <span>{b.name}</span>
        </div>
      ))}
      <BankLogo {...args} bank="outro" size="sm" />
      <BankLogo {...args} bank="outro" size="md" />
      <BankLogo {...args} bank="outro" size="lg" />
      <span className="text-subtle">Outro banco</span>
    </div>
  ),
};

export const InText: Story = {
  name: "No meio do texto",
  render: () => (
    <span className="flex items-center gap-1 text-body-sm text-subtle">
      <BankLogo bank="xp" size="sm" /> XP Lucas
    </span>
  ),
};
