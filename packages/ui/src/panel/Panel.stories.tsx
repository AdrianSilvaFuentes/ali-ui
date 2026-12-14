import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  IconArrowUpRight,
  IconCar,
  IconPlus,
  IconReceipt,
  IconShoppingCart,
  IconToolsKitchen2,
} from "@tabler/icons-react";
import { Avatar } from "../avatar/Avatar.tsx";
import { Button } from "../button/Button.tsx";
import { List, ListItem } from "../list/List.tsx";
import { Panel } from "./Panel.tsx";

const meta = {
  title: "Components/Layout/Panel",
  component: Panel,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          'Painel de uma seção da página: um título com ícone, uma descrição, uma ação no canto, o conteúdo e um botão de rodapé. É a seção (section) da página, nomeada pelo título para o leitor de tela. Para um bloco de métrica, como "Total do mês", use o Card.\n\nCanto de 16px (radius-2xl), um degrau acima dos 12px dos campos e botões que vão dentro dele; contorno sutil (border-subtle), superfície raised, sem sombra, e 16px de respiro e entre as partes.\n\n- No topo, o ícone de 24px (icon-default) e o título em title-sm, a 8px, numa linha só (corta com …). À direita, a 16px, a ação: um Button ghost sm, como "Ver todos" com IconArrowUpRight. O título fica centrado na altura do botão.\n- Embaixo do título, a 8px, a descrição em body-md apagado, que quebra linha.\n- O conteúdo (children) cresce e empurra o rodapé para baixo: uma List, um gráfico, valores.\n- No fim, o rodapé: um Button secondary de largura total, como "Nova receita".\n\nTudo menos o título é opcional, e o que não é passado não deixa espaço vazio.',
      },
    },
  },
  args: {
    title: "Titulo do painel",
    description: "Descrição sobre as informações que se encontram aqui",
  },
  argTypes: {
    title: { control: "text", description: "O título, em title-sm, numa linha só." },
    description: { control: "text", description: "Embaixo do título, em body-md apagado." },
    titleAs: {
      control: "inline-radio",
      options: ["h2", "h3", "h4"],
      description: "O nível do título na página.",
      table: { defaultValue: { summary: "h2" } },
    },
    icon: { control: false },
    action: { control: false },
    footer: { control: false },
    children: { control: false },
    className: { control: false },
  },
} satisfies Meta<typeof Panel>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <Panel
      {...args}
      icon={<IconCar />}
      action={
        <Button variant="ghost" size="sm" iconRight={<IconArrowUpRight />}>
          Ghost button
        </Button>
      }
      footer={<Button variant="secondary">Button secondary</Button>}
      className="w-md"
    />
  ),
};

export const WithList: Story = {
  name: "Com lista",
  parameters: {
    docs: {
      description: {
        story:
          'O uso mais comum: uma List no conteúdo e, no canto, "Ver todos" que leva para a tela completa.',
      },
    },
  },
  render: () => (
    <Panel
      icon={<IconReceipt />}
      title="Últimos gastos"
      description="Os três lançamentos mais recentes."
      action={
        <Button asChild variant="ghost" size="sm" iconRight={<IconArrowUpRight />}>
          <a href="#gastos">Ver todos</a>
        </Button>
      }
      footer={
        <Button variant="secondary" iconLeft={<IconPlus />}>
          Novo gasto
        </Button>
      }
      className="w-md"
    >
      <List>
        <ListItem
          media={<Avatar shape="square" size="lg" icon={<IconShoppingCart />} />}
          title="Giassi"
          description={["Lucas", "Hoje"]}
          value="R$ 28,90"
          onClick={() => {}}
        />
        <ListItem
          media={<Avatar shape="square" size="lg" icon={<IconToolsKitchen2 />} />}
          title="UniZushi"
          description={["Ali", "Ontem"]}
          value="R$ 112,00"
          onClick={() => {}}
        />
      </List>
    </Panel>
  ),
};

export const TitleOnly: Story = {
  name: "Só o título",
  parameters: {
    docs: {
      description: {
        story: "Sem ícone, descrição, ação nem rodapé: só o título e o conteúdo.",
      },
    },
  },
  render: () => (
    <Panel title="Contas fixas" className="w-md">
      <p className="text-body-md text-subtle">Nenhuma conta fixa cadastrada.</p>
    </Panel>
  ),
};
