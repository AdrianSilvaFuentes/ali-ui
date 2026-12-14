import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconCopy, IconDots, IconEye, IconPencil, IconShare, IconTrash } from "@tabler/icons-react";
import { Button } from "../button/Button.tsx";
import { IconButton } from "../icon-button/IconButton.tsx";
import { Menu, MenuItem, MenuSeparator } from "./Menu.tsx";

const trigger = <IconButton aria-label="Mais opções" icon={<IconDots />} />;

const meta = {
  title: "Components/Actions/Menu",
  component: Menu,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Menu de ações: abre a partir de um botão, quase sempre o ⋯ (IconButton com aria-label Mais opções), e lista o que dá para fazer com um item, como Editar, Duplicar e Excluir. Para escolher um valor num formulário, use o Select.\n\nTem o mesmo visual da lista do Select: fundo surface, contorno sutil, sombra de menus e itens de canto 8px que acendem em neutral-hovered. Cada item pode ter um ícone, que fica escondido do leitor de tela.\n\nAções que apagam ou não têm volta usam o MenuItem destructive: texto e ícone vermelhos e fundo rosado no destaque. Separe-as das outras com um MenuSeparator, e de preferência deixe-as por último. O texto diz a ação (Excluir), para a cor não ser o único aviso.\n\nPelo teclado: Enter, Espaço ou ↓ abrem, as setas andam, a primeira letra pula até a ação, Enter escolhe e Esc fecha. Ao fechar, o foco volta para o botão.",
      },
    },
  },
  args: {
    trigger,
    align: "end",
    side: "bottom",
    modal: false,
    children: null,
  },
  argTypes: {
    trigger: { control: false, description: "O botão que abre o menu." },
    children: { control: false, description: "As ações: MenuItem e MenuSeparator." },
    side: {
      control: "inline-radio",
      options: ["top", "right", "bottom", "left"],
      description: "Lado em que o menu abre. Se não couber, vai para o lado oposto.",
      table: { defaultValue: { summary: "bottom" } },
    },
    align: {
      control: "inline-radio",
      options: ["start", "center", "end"],
      description: "Alinhamento em relação ao botão.",
      table: { defaultValue: { summary: "end" } },
    },
    modal: {
      control: "boolean",
      description: "Trava a página por trás enquanto o menu está aberto.",
      table: { defaultValue: { summary: "false" } },
    },
  },
} satisfies Meta<typeof Menu>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <Menu {...args}>
      <MenuItem icon={<IconPencil />}>Editar</MenuItem>
      <MenuItem icon={<IconCopy />}>Duplicar</MenuItem>
      <MenuItem icon={<IconShare />}>Compartilhar</MenuItem>
      <MenuSeparator />
      <MenuItem icon={<IconTrash />} destructive>
        Excluir
      </MenuItem>
    </Menu>
  ),
};

export const Open: Story = {
  name: "Aberto",
  parameters: {
    docs: {
      description: {
        story:
          "O menu aberto, para ver a lista sem clicar. Passe o mouse para ver o destaque de cada item.",
      },
      story: { height: "260px" },
    },
  },
  render: (args) => (
    <Menu {...args} open>
      <MenuItem icon={<IconPencil />}>Editar</MenuItem>
      <MenuItem icon={<IconEye />}>Detalhes</MenuItem>
      <MenuSeparator />
      <MenuItem icon={<IconTrash />} destructive>
        Excluir
      </MenuItem>
    </Menu>
  ),
};

export const WithoutIcons: Story = {
  name: "Sem ícones",
  render: (args) => (
    <Menu {...args}>
      <MenuItem>Editar</MenuItem>
      <MenuItem>Detalhes</MenuItem>
      <MenuSeparator />
      <MenuItem destructive>Excluir</MenuItem>
    </Menu>
  ),
};

export const Disabled: Story = {
  name: "Item desabilitado",
  parameters: {
    docs: {
      description: {
        story:
          "Uma ação que existe mas não vale agora fica desabilitada, e não some: assim a pessoa sabe que ela existe. As setas pulam o item desabilitado.",
      },
    },
  },
  render: (args) => (
    <Menu {...args}>
      <MenuItem icon={<IconPencil />}>Editar</MenuItem>
      <MenuItem icon={<IconShare />} disabled>
        Compartilhar
      </MenuItem>
      <MenuSeparator />
      <MenuItem icon={<IconTrash />} destructive disabled>
        Excluir
      </MenuItem>
    </Menu>
  ),
};

export const WithButton: Story = {
  name: "Com Button",
  parameters: {
    docs: {
      description: {
        story: "Qualquer botão abre o menu. Com texto, o menu pode alinhar pelo começo.",
      },
    },
  },
  args: { align: "start" },
  render: (args) => (
    <Menu {...args} trigger={<Button variant="secondary">Ações</Button>}>
      <MenuItem icon={<IconPencil />}>Editar</MenuItem>
      <MenuItem icon={<IconCopy />}>Duplicar</MenuItem>
    </Menu>
  ),
};
