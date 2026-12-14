import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconArrowRight, IconPlus, IconSearch } from "@tabler/icons-react";
import { IconButton } from "../icon-button/IconButton.tsx";
import { Button } from "./Button.tsx";

/** Ícones disponíveis nos controles do Storybook. */
const icons = {
  Nenhum: undefined,
  Plus: <IconPlus />,
  ArrowRight: <IconArrowRight />,
  Search: <IconSearch />,
};

const meta = {
  title: "Components/Actions/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          'Botão de ação. Use o primary para a ação principal da tela, de preferência um por tela, o secondary para as ações de apoio, como cancelar ou voltar, o ghost para ações discretas que se repetem, como em barras de ferramentas, cartões e listas, e os destructive para ações que apagam ou não têm volta. Ícones vão em iconLeft (antes do texto) e iconRight (depois) e ganham o tamanho certo para cada size; o leitor de tela ignora esses ícones. Botão só com ícone: use o IconButton.\n\nO visual traz um toque tátil, inspirado no skeumorfismo: um degradê na cor da marca, um brilho fino no topo (inset-shadow-highlight) como luz vinda de cima e uma sombra pequena embaixo. Ao pressionar, o brilho some e o botão parece afundar. A ideia é dar volume e resposta ao clique sem perder a leveza de uma interface plana.\n\nO secondary tem o mesmo volume, mas é neutro: fundo bg-neutral, borda border-subtle e texto default. Sem degradê, ele não disputa atenção com o primary.\n\nO ghost não tem fundo, borda nem volume: é só o texto, e o fundo neutro aparece no hover e ao pressionar. Por não ter contorno, funciona melhor com um ícone ou em lugares onde já fica claro que é clicável.\n\nO destructive repete o primary com um degradê vermelho: é a confirmação final, como o Excluir dentro do diálogo Tem certeza?. O destructive-secondary repete o secondary com borda e texto vermelhos e um fundo rosado no hover: é o gatilho que abre essa confirmação, como Excluir conta numa página de configurações. A cor nunca é o único aviso: o texto do botão diz a ação (Excluir, e não OK).\n\nNo mouse, o cursor vira a mãozinha de clique (cursor-pointer); desabilitado, mostra o de não permitido.\n\nExceção consciente: o texto branco sobre o degradê da marca fica perto de 2.35:1, abaixo dos 4.5:1 da WCAG AA, para a marca continuar viva. No modo mais contraste (data-contrast="more", ou a preferência do sistema), o degradê ganha uma camada preta de 30% e o texto passa de 4.5:1 em todas as marcas. Veja Foundations → Contrast.',
      },
    },
  },
  args: {
    children: "Salvar",
    variant: "primary",
    size: "sm",
    disabled: false,
  },
  argTypes: {
    children: { control: "text", description: "Texto do botão." },
    variant: {
      control: "inline-radio",
      options: ["primary", "secondary", "ghost", "destructive", "destructive-secondary"],
      description:
        "Estilo do botão: primary para a ação principal, secondary para as de apoio, ghost para as discretas, destructive e destructive-secondary para as que apagam ou não têm volta.",
      table: { defaultValue: { summary: "primary" } },
    },
    size: {
      control: "inline-radio",
      options: ["sm", "md"],
      description:
        "Altura e raio: sm 32px com raio lg (8px), para tabelas, barras e cartões; md 40px com raio xl (12px), o padrão.",
      table: { defaultValue: { summary: "md" } },
    },
    disabled: {
      control: "boolean",
      description: "Desabilita o botão.",
      table: { defaultValue: { summary: "false" } },
    },
    iconLeft: {
      control: "select",
      options: Object.keys(icons),
      mapping: icons,
      description: "Ícone antes do texto. Decorativo: o leitor de tela lê só o texto.",
    },
    iconRight: {
      control: "select",
      options: Object.keys(icons),
      mapping: icons,
      description: "Ícone depois do texto, por exemplo uma seta para avançar.",
    },
    asChild: {
      control: false,
      description: "Usa o filho (por exemplo um link) como elemento, com a aparência de botão.",
    },
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { iconLeft: "Plus" },
};

export const Secondary: Story = {
  args: { variant: "secondary", children: "Cancelar" },
};

export const Ghost: Story = {
  args: { variant: "ghost", children: "Mais opções", iconRight: "ArrowRight" },
};

export const Destructive: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "As duas versões juntas: o gatilho (destructive-secondary) abre a confirmação, e a confirmação final usa o destructive.",
      },
    },
  },
  render: (args) => (
    <div className="flex items-center gap-3">
      <Button {...args} variant="destructive-secondary">
        Excluir conta
      </Button>
      <Button {...args} variant="destructive">
        Excluir
      </Button>
    </div>
  ),
};

export const Variants: Story = {
  name: "Variantes juntas",
  parameters: {
    docs: {
      description: {
        story:
          "A hierarquia das três: o ghost para a ação discreta, o secondary para a de apoio e o primary para a principal.",
      },
    },
  },
  render: (args) => (
    <div className="flex items-center gap-3">
      <Button {...args} variant="ghost">
        Pular
      </Button>
      <Button {...args} variant="secondary">
        Cancelar
      </Button>
      <Button {...args} variant="primary">
        Salvar
      </Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
      <Button {...args} size="sm" />
      <Button {...args} size="md" />
    </div>
  ),
};

export const WithIcon: Story = {
  name: "Com ícone",
  render: (args) => (
    <div className="flex items-center gap-4">
      <Button {...args} iconLeft={<IconPlus />}>
        Criar
      </Button>
      <Button {...args} iconRight={<IconArrowRight />}>
        Continuar
      </Button>
    </div>
  ),
};

export const IconOnly: Story = {
  name: "Só ícone",
  parameters: {
    docs: {
      description: {
        story:
          "Para um botão só com ícone, use o IconButton: quadrado, com o aria-label obrigatório. Veja Components → Actions → IconButton.",
      },
    },
  },
  render: (args) => (
    <div className="flex items-center gap-4">
      <IconButton
        variant={args.variant}
        size="sm"
        disabled={args.disabled}
        aria-label="Pesquisar"
        icon={<IconSearch />}
      />
      <IconButton
        variant={args.variant}
        size="md"
        disabled={args.disabled}
        aria-label="Pesquisar"
        icon={<IconSearch />}
      />
    </div>
  ),
};

export const Focused: Story = {
  name: "Focado",
  parameters: {
    docs: {
      description: {
        story:
          "Contorno de foco na cor border-focus, que aparece ao navegar com o teclado (Tab). Aqui ele está fixo só para mostrar a aparência: no uso real, só o elemento focado tem o contorno.",
      },
    },
  },
  args: { className: "outline-2 outline-offset-2 outline-focus", iconLeft: "Plus" },
};

export const Disabled: Story = {
  name: "Desabilitado",
  args: { disabled: true },
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} variant="destructive-secondary">
        Excluir conta
      </Button>
      <Button {...args} variant="destructive">
        Excluir
      </Button>
      <Button {...args} variant="ghost">
        Pular
      </Button>
      <Button {...args} variant="secondary">
        Cancelar
      </Button>
      <Button {...args} variant="primary">
        Salvar
      </Button>
    </div>
  ),
};

export const AsLink: Story = {
  name: "Como link",
  render: (args) => (
    <Button {...args} asChild>
      <a href="https://github.com/AdrianSilvaFuentes/ali-ui">Ver no GitHub</a>
    </Button>
  ),
};
