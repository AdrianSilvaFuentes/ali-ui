import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconDots, IconHome, IconPlus, IconSearch, IconTrash, IconX } from "@tabler/icons-react";
import { Tooltip } from "../tooltip/Tooltip.tsx";
import { IconButton } from "./IconButton.tsx";

/** Ícones disponíveis nos controles do Storybook. */
const icons = {
  Dots: <IconDots />,
  X: <IconX />,
  Plus: <IconPlus />,
  Search: <IconSearch />,
  Trash: <IconTrash />,
};

const meta = {
  title: "Components/Actions/IconButton",
  component: IconButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Botão só com ícone, quadrado: 32px no sm e 40px no md, com o mesmo raio, as mesmas variantes e os mesmos estados do Button. Use para ações que se repetem e que o ícone deixa claras, como fechar, mais opções e navegação. O padrão é o ghost, o mais discreto; o primary serve para uma ação principal que é só um ícone, como o + de criar.\n\nO aria-label é obrigatório: sem texto na tela, é ele que diz ao leitor de tela o que o botão faz. Escreva a ação (Fechar, Mais opções), e não o nome do ícone (X, Três pontos). O ícone fica escondido do leitor de tela.\n\nQuando o ícone não for óbvio, coloque o botão dentro de um Tooltip com o mesmo texto do aria-label, para quem usa o mouse também saber o que ele faz.",
      },
    },
  },
  args: {
    "aria-label": "Mais opções",
    icon: "Dots",
    variant: "ghost",
    size: "md",
    disabled: false,
  },
  argTypes: {
    "aria-label": {
      control: "text",
      description: "O nome do botão, obrigatório. Escreva a ação: Fechar, Mais opções.",
    },
    icon: {
      control: "select",
      options: Object.keys(icons),
      mapping: icons,
      description:
        "O ícone. Ganha o tamanho certo para cada size e fica escondido do leitor de tela.",
    },
    variant: {
      control: "inline-radio",
      options: ["ghost", "secondary", "primary", "destructive", "destructive-secondary"],
      description: "As mesmas variantes do Button. O padrão é o ghost.",
      table: { defaultValue: { summary: "ghost" } },
    },
    size: {
      control: "inline-radio",
      options: ["sm", "md"],
      description:
        "sm: 32×32px, raio lg (8px), ícone de 16px. md: 40×40px, raio xl (12px), ícone de 20px.",
      table: { defaultValue: { summary: "md" } },
    },
    disabled: {
      control: "boolean",
      description: "Desabilita o botão.",
      table: { defaultValue: { summary: "false" } },
    },
    asChild: {
      control: false,
      description: "Usa o filho (por exemplo um link) como elemento, com a aparência de botão.",
    },
  },
} satisfies Meta<typeof IconButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  name: "Variantes",
  render: (args) => (
    <div className="flex items-center gap-3">
      <IconButton {...args} variant="ghost" aria-label="Mais opções" icon={<IconDots />} />
      <IconButton {...args} variant="secondary" aria-label="Pesquisar" icon={<IconSearch />} />
      <IconButton {...args} variant="primary" aria-label="Criar" icon={<IconPlus />} />
      <IconButton
        {...args}
        variant="destructive-secondary"
        aria-label="Excluir"
        icon={<IconTrash />}
      />
      <IconButton {...args} variant="destructive" aria-label="Excluir" icon={<IconTrash />} />
    </div>
  ),
};

export const Sizes: Story = {
  name: "Tamanhos",
  render: (args) => (
    <div className="flex items-center gap-4">
      <IconButton {...args} size="sm" />
      <IconButton {...args} size="md" />
    </div>
  ),
};

export const WithTooltip: Story = {
  name: "Com tooltip",
  parameters: {
    docs: {
      description: {
        story:
          "O Tooltip repete o aria-label para quem usa o mouse. Abre ao passar o mouse ou focar com o Tab.",
      },
    },
  },
  render: (args) => (
    <Tooltip content="Mais opções">
      <IconButton {...args} aria-label="Mais opções" icon={<IconDots />} />
    </Tooltip>
  ),
};

export const Disabled: Story = {
  name: "Desabilitado",
  args: { disabled: true },
  render: (args) => (
    <div className="flex items-center gap-3">
      <IconButton {...args} variant="ghost" />
      <IconButton {...args} variant="secondary" />
      <IconButton {...args} variant="primary" icon={<IconPlus />} aria-label="Criar" />
    </div>
  ),
};

export const AsLink: Story = {
  name: "Como link",
  parameters: {
    docs: {
      description: {
        story: "Com asChild, o botão vira o link (por exemplo numa barra de navegação).",
      },
    },
  },
  render: (args) => (
    <IconButton {...args} asChild aria-label="Início" icon={<IconHome />}>
      {/* biome-ignore lint/a11y/useAnchorContent: o nome vem do aria-label do IconButton. */}
      <a href="https://github.com/AdrianSilvaFuentes/ali-ui" />
    </IconButton>
  ),
};
