import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  IconArrowsExchange,
  IconArrowUpRight,
  IconBuildingBank,
  IconBurger,
  IconCar,
  IconCheck,
  IconChevronDown,
  IconDotsVertical,
  IconGripVertical,
  IconHome,
  IconReportMoney,
  IconScissors,
  IconShoppingCart,
  IconToolsKitchen2,
  IconUser,
  IconUsers,
} from "@tabler/icons-react";
import { type ReactNode, useState } from "react";
import { Avatar } from "../avatar/Avatar.tsx";
import { Badge } from "../badge/Badge.tsx";
import { BankLogo } from "../bank-logo/BankLogo.tsx";
import { Button } from "../button/Button.tsx";
import { Card } from "../card/Card.tsx";
import { IconButton } from "../icon-button/IconButton.tsx";
import { List, ListItem } from "./List.tsx";

const more = (name: string) => (
  <IconButton size="sm" aria-label={`Mais opções: ${name}`} icon={<IconDotsVertical />} />
);

const meta = {
  title: "Components/Data display/List",
  component: ListItem,
  subcomponents: { List },
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          'Lista de itens com mídia, título, descrição, valor e uma ação. Serve para listas de gastos, contas, cartões e qualquer coisa que tenha nome e valor.\n\nO List é a lista solta: sem fundo, canto ou respiro dos lados, só uma linha fina (border-subtle) entre os itens. Ele vai dentro de um Card, junto do título do painel, para nenhum título ficar sobre o fundo da página.\n\nCada ListItem tem 16px em cima e embaixo e três blocos a 12px um do outro:\n\n- à esquerda, a mídia: um Avatar lg (40px), quadrado com um ícone ou um logo de 24px para uma coisa (Avatar shape square, size lg, icon) ou a foto de uma pessoa. O mediaBadge põe um selo no canto, como o Avatar xs de quem pagou;\n- no meio, o título em label-lg, com uma badge a 6px (uma Badge sm de status), e embaixo, a 6px, a descrição em body-sm apagado. Passe a descrição como lista e os itens ganham · entre eles; ícones e o BankLogo sm têm 12px e ficam a 4px do texto;\n- à direita, o valor em label-lg com números alinhados e, embaixo, um detalhe com ícone, como a divisão do gasto. O valueTone muda a cor do valor: success (verde) para dinheiro que entra, caution para algo em aberto, danger (vermelho) para o que tira ou piora e struck (riscado e apagado) para o que já foi resolvido ou desfeito.\n\nUma ação, como o IconButton sm de mais opções, fica no fim, fora da área de toque.\n\nPara texto longo, como as frases do histórico, multiline faz o título e a descrição quebrarem linha, e a mídia, o valor e a ação se alinham ao topo. O extra põe um conteúdo embaixo da linha, alinhado com o texto e fora da área de toque, como um "Ver o que mudou" que abre. Para reordenar arrastando, o ListItem recebe o ref e o style do arrastar, a alça vai na action e dragging faz a linha subir enquanto é arrastada.\n\nCom onClick, a linha vira um botão; com asChild, um link. O cursor de clique aparece só sobre o título. Sem nenhum dos dois, é só leitura. A linha não tem hover nem canto, porque sempre fica dentro de uma lista ou de um painel; o foco aparece em volta dela. O leitor de tela lê o texto da linha inteira; a mídia e os · são decorativos.',
      },
    },
  },
  args: {
    title: "Lançamento",
    value: "R$ 5,19",
  },
  argTypes: {
    title: { control: "text", description: "O nome do item. Corta com … quando não cabe." },
    value: { control: "text", description: "O valor, à direita." },
    valueTone: {
      control: "inline-radio",
      options: ["default", "success", "caution", "danger", "struck"],
      description:
        "A cor do valor: default; success para dinheiro que entra; caution para algo em aberto; struck (riscado) para o que já foi resolvido ou desfeito.",
      table: { defaultValue: { summary: "default" } },
    },
    description: {
      control: false,
      description: "A segunda linha. Com uma lista, os itens ganham · entre eles.",
    },
    valueDescription: { control: false, description: "Embaixo do valor, com ícone de 12px." },
    media: {
      control: false,
      description: "Um Avatar lg: quadrado com ícone ou logo de 24px, ou a foto.",
    },
    mediaBadge: { control: false, description: "Selo no canto da mídia, como um Avatar xs." },
    badge: { control: false, description: "Ao lado do título: uma Badge sm de status." },
    action: { control: false, description: "Ação no fim da linha, fora da área de toque." },
    onClick: { control: false, description: "Torna a linha um botão." },
    asChild: {
      control: false,
      description: "Torna a linha um link (passe o link vazio como filho).",
    },
  },
} satisfies Meta<typeof ListItem>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <Card padding="lg" className="w-md">
      <List>
        <ListItem
          {...args}
          media={<Avatar shape="square" size="lg" icon={<IconCar />} />}
          mediaBadge={<Avatar size="xs" name="Lucas" />}
          badge={
            <Badge size="sm" tone="success">
              Status
            </Badge>
          }
          description={[
            "Nome",
            <>
              <BankLogo bank="nubank" size="sm" /> Nubank
            </>,
            "Ontem",
          ]}
          valueDescription={
            <>
              <IconUsers /> Casal
            </>
          }
          action={more(String(args.title))}
          onClick={() => {}}
        />
      </List>
    </Card>
  ),
};

const expenses = [
  { title: "Uber", value: "R$ 12,40", split: "Individual", when: "Hoje", icon: <IconCar /> },
  {
    title: "UniZushi",
    value: "R$ 201,14",
    split: "Casal",
    when: "Hoje",
    icon: <IconToolsKitchen2 />,
  },
  {
    title: "Primeira Mesa",
    value: "R$ 18,00",
    split: "Individual",
    when: "Hoje",
    icon: <IconToolsKitchen2 />,
  },
  { title: "Giassi", value: "R$ 28,90", split: "Casal", when: "Hoje", icon: <IconShoppingCart /> },
  {
    title: "Splendore",
    value: "R$ 181,38",
    split: "Casal",
    when: "Ontem",
    icon: <IconToolsKitchen2 />,
  },
];

export const RecentExpenses: Story = {
  name: "Exemplo: últimos gastos",
  parameters: {
    docs: {
      description: {
        story:
          "Um painel completo: Card com título e o link Ver todos, e a lista de gastos. A foto no canto é quem pagou; a divisão fica embaixo do valor.",
      },
    },
  },
  render: () => (
    <Card padding="lg" className="flex w-xl flex-col gap-1">
      <div className="flex items-center justify-between">
        <h2 className="text-title-sm text-default">Últimos gastos</h2>
        <Button asChild variant="ghost" size="sm" iconRight={<IconArrowUpRight />}>
          <a href="#gastos">Ver todos</a>
        </Button>
      </div>
      <List>
        {expenses.map((e) => (
          <ListItem
            key={e.title + e.value}
            media={<Avatar shape="square" size="lg" icon={e.icon} />}
            mediaBadge={<Avatar size="xs" name="Lucas" />}
            title={e.title}
            description={[
              "Lucas",
              <>
                <BankLogo bank="xp" size="sm" /> XP
              </>,
              e.when,
            ]}
            value={e.value}
            valueDescription={
              <>
                {e.split === "Casal" ? <IconUsers /> : <IconUser />} {e.split}
              </>
            }
            action={more(e.title)}
            onClick={() => {}}
          />
        ))}
      </List>
    </Card>
  ),
};

export const WithButtonAction: Story = {
  name: "Com badge e botão",
  parameters: {
    docs: {
      description: {
        story:
          "A badge fica ao lado do título e nunca encolhe. A ação pode ser um Button sm com texto, como Recebi, fora da área de toque da linha.",
      },
    },
  },
  render: () => (
    <Card padding="lg" className="w-xl">
      <List>
        <ListItem
          media={<Avatar shape="square" size="lg" icon={<IconBuildingBank />} />}
          title="Fatura do Nubank"
          badge={
            <Badge size="sm" tone="caution">
              Vence amanhã
            </Badge>
          }
          description={["Cartão de crédito", "final 1234"]}
          value="R$ 1.240,00"
          onClick={() => {}}
        />
        <ListItem
          media={<Avatar shape="square" size="lg" icon={<IconCar />} />}
          title="Empréstimo para a Ana"
          description={["A receber", "12 dez"]}
          value="R$ 80,00"
          action={
            <Button size="sm" variant="secondary" iconLeft={<IconCheck />}>
              Recebi
            </Button>
          }
        />
      </List>
    </Card>
  ),
};

export const LongText: Story = {
  name: "Texto longo",
  parameters: {
    docs: {
      description: {
        story:
          "O título corta com …, e a descrição é cortada no fim. O valor, a badge e o detalhe do valor ficam inteiros.",
      },
    },
  },
  render: () => (
    <Card padding="lg" className="w-sm">
      <List>
        <ListItem
          media={<Avatar shape="square" size="lg" icon={<IconToolsKitchen2 />} />}
          title="Restaurante com um nome bem comprido no centro da cidade"
          badge={
            <Badge size="sm" tone="success">
              Pago
            </Badge>
          }
          description={[
            "Lucas",
            <>
              <BankLogo bank="xp" size="sm" /> Cartão XP
            </>,
            "parcela 3 de 10",
            "12 de dezembro",
          ]}
          value="R$ 1.201,14"
          valueDescription={
            <>
              <IconUsers /> Casal
            </>
          }
          onClick={() => {}}
        />
      </List>
    </Card>
  ),
};

/** Uma linha do histórico, com "Ver o que mudou" que abre a lista de mudanças embaixo. */
function HistoryRow({
  who,
  text,
  when,
  value,
  changes,
}: {
  who: string;
  text: string;
  when: string[];
  value?: string;
  changes: [string, string, string][];
}) {
  const [open, setOpen] = useState(false);
  return (
    <ListItem
      multiline
      media={<Avatar size="lg" name={who} />}
      title={
        <>
          {who} <span className="text-body-md">{text}</span>
        </>
      }
      description={when}
      value={value}
      extra={
        <div className="flex flex-col gap-2">
          <Button
            variant="ghost"
            size="sm"
            iconRight={<IconChevronDown className={open ? "rotate-180" : undefined} />}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="-ml-3 self-start"
          >
            {open ? "Esconder o que mudou" : "Ver o que mudou"}
          </Button>
          {open ? (
            <dl className="flex flex-col gap-1.5 rounded-lg bg-neutral-subtle p-3 text-body-sm">
              {changes.map(([label, before, after]) => (
                <div key={label}>
                  <dt className="text-subtle">{label}</dt>
                  <dd className="text-default">
                    <span className="text-subtle line-through">{before}</span> → {after}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      }
    />
  );
}

export const Multiline: Story = {
  name: "Frase longa e conteúdo embaixo",
  parameters: {
    docs: {
      description: {
        story:
          'Com multiline, o título e a descrição quebram linha em vez de cortar, e a mídia e o valor ficam no topo. O extra vai embaixo da linha, alinhado com o texto: aqui, o "Ver o que mudou" do histórico, que abre a lista de mudanças.',
      },
    },
  },
  render: () => (
    <Card padding="lg" className="w-md">
      <List>
        <HistoryRow
          who="Lucas"
          text="editou Mercado: mudou o valor e passou de Individual para Casal"
          when={["10:32", "Gasto"]}
          value="R$ 230,00"
          changes={[
            ["Valor", "R$ 200,00", "R$ 230,00"],
            ["Divisão", "Individual", "Casal"],
          ]}
        />
        <HistoryRow
          who="Ali"
          text="lançou Aluguel no Nubank Ali, dividido em valores livres"
          when={["Ontem", "Conta fixa"]}
          value="R$ 1.424,80"
          changes={[["Pago com", "Não informado", "Nubank Ali"]]}
        />
      </List>
    </Card>
  ),
};

const panels = ["Últimos gastos", "Provisões", "Vendas", "Orçamento"];

export const Reorder: Story = {
  name: "Reordenar",
  parameters: {
    docs: {
      description: {
        story:
          "Para arrastar, passe o ref e o style do arrastar (o do dnd-kit, por exemplo) ao ListItem e ponha a alça na action: um IconButton sm com IconGripVertical. Enquanto arrasta, dragging faz a linha subir: fundo de sobreposição, sombra e canto de 8px. O fundo passa 16px de cada lado, então o texto e a alça não saem do lugar. Aqui, Provisões está sendo arrastada.",
      },
    },
  },
  render: () => (
    <Card padding="lg" className="w-sm">
      <List>
        {panels.map((name) => (
          <ListItem
            key={name}
            title={name}
            dragging={name === "Provisões"}
            action={
              <IconButton
                size="sm"
                aria-label={`Mover ${name}`}
                icon={<IconGripVertical />}
                className="cursor-grab"
              />
            }
          />
        ))}
      </List>
    </Card>
  ),
};

export const ValueTones: Story = {
  name: "Mais e menos",
  parameters: {
    docs: {
      description: {
        story:
          "success para o que soma (+) e danger para o que tira (−), como no detalhe de um saldo. O sinal fica no texto: a cor nunca é o único aviso.",
      },
    },
  },
  render: () => (
    <Card padding="lg" className="w-sm">
      <List>
        <ListItem
          title="Mercado"
          description="Lucas pagou"
          value="+ R$ 115,00"
          valueTone="success"
        />
        <ListItem
          title="Pagamento do Ali"
          description="Pix"
          value="− R$ 500,00"
          valueTone="danger"
        />
      </List>
    </Card>
  ),
};

export const ReadOnly: Story = {
  name: "Só leitura e link",
  parameters: {
    docs: {
      description: {
        story:
          "Sem onClick, a linha é só leitura e não acende. Com asChild, vira um link (aqui, a segunda linha). Um Avatar lg com a foto também serve de mídia.",
      },
    },
  },
  render: () => (
    <Card padding="lg" className="w-md">
      <List>
        <ListItem
          media={<Avatar size="lg" name="Ali" />}
          title="Ali"
          description="Membro desde 2024"
        />
        <ListItem
          asChild
          media={<Avatar size="lg" name="Lucas" />}
          title="Lucas"
          description="Ver os gastos do Lucas"
        >
          {/* biome-ignore lint/a11y/useAnchorContent: o texto vem da linha do ListItem. */}
          <a href="#lucas" />
        </ListItem>
      </List>
    </Card>
  ),
};

const ali = <Avatar size="xs" name="Ali" />;
const lucas = <Avatar size="xs" name="Lucas" />;
const square = (icon: ReactNode) => <Avatar shape="square" size="lg" icon={icon} />;
const card = (bank: "xp" | "nubank", text: string) => (
  <>
    <BankLogo bank={bank} size="sm" /> {text}
  </>
);
const split = (icon: ReactNode, text: string) => (
  <>
    {icon} {text}
  </>
);

/** Um painel do Finanças com título, para a story de cenários. */
function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card padding="lg" className="flex w-xl flex-col gap-1">
      <h2 className="text-title-sm text-default">{title}</h2>
      <List>{children}</List>
    </Card>
  );
}

export const Scenarios: Story = {
  name: "Exemplo: todos os cenários do Finanças",
  // Só na página de docs do List, sem entrada própria na barra lateral.
  tags: ["!dev"],
  parameters: {
    docs: {
      description: {
        story:
          "Todos os tipos de linha do app Finanças com o mesmo componente: gastos (normal, previsão, empréstimo lançado e recebido, estorno), contas do mês (paga, lançada, vencida), recebimentos e vendas, e acertos.",
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4">
      <Panel title="Gastos">
        <ListItem
          media={square(<IconCar />)}
          mediaBadge={ali}
          title="Uber"
          description={["Ali", card("xp", "XP Ali"), "Ontem"]}
          value="R$ 5,19"
          valueDescription={split(<IconUsers />, "Casal")}
          action={more("Uber")}
          onClick={() => {}}
        />
        <ListItem
          media={square(<IconScissors />)}
          mediaBadge={lucas}
          title="Barbeiro"
          badge={
            <Badge size="sm" tone="info">
              Previsão
            </Badge>
          }
          description={["Lucas", card("xp", "XP Lucas"), "Ontem"]}
          value="R$ 5,19"
          valueDescription={split(<IconUser />, "Individual")}
          action={more("Barbeiro")}
          onClick={() => {}}
        />
        <ListItem
          media={square(<IconScissors />)}
          mediaBadge={lucas}
          title="Moedor de Alho"
          description={["Lucas", card("xp", "XP Lucas"), "Ontem"]}
          value="R$ 5,19"
          valueTone="caution"
          valueDescription={split(<IconArrowsExchange />, "Empréstimo")}
          action={more("Moedor de Alho")}
          onClick={() => {}}
        />
        <ListItem
          media={square(<IconBurger />)}
          mediaBadge={lucas}
          title="BurgerKing"
          description={["Lucas", card("xp", "XP Lucas"), "Ontem"]}
          value="R$ 20,88"
          valueTone="struck"
          valueDescription={split(<IconArrowsExchange />, "Empréstimo")}
          action={more("BurgerKing")}
          onClick={() => {}}
        />
        <ListItem
          media={square(<IconBurger />)}
          mediaBadge={ali}
          title="99"
          description={["Ali", card("nubank", "Nubank Ali"), "Ontem"]}
          value="R$ 20,88"
          valueTone="struck"
          valueDescription={split(<IconUsers />, "Casal")}
          action={more("99")}
          onClick={() => {}}
        />
      </Panel>

      <Panel title="Contas do mês">
        <ListItem
          media={square(<BankLogo bank="amazon" />)}
          mediaBadge={ali}
          title="Fatura Amazon"
          badge={
            <Badge size="sm" tone="success">
              Paga
            </Badge>
          }
          description={["Ali", "Ontem"]}
          value="R$ 340,25"
          action={more("Fatura Amazon")}
          onClick={() => {}}
        />
        <ListItem
          media={square(<BankLogo bank="nubank" />)}
          title="Fatura Nubank"
          badge={
            <Badge size="sm" tone="neutral">
              Lançada
            </Badge>
          }
          description="Vence 07/12"
          value="R$ 225,42"
          action={more("Fatura Nubank")}
          onClick={() => {}}
        />
        <ListItem
          media={square(<BankLogo bank="xp" />)}
          title="Fatura XP"
          badge={
            <Badge size="sm" tone="danger">
              Vencida
            </Badge>
          }
          description="Vence 07/12"
          value="R$ 250,10"
          action={more("Fatura XP")}
          onClick={() => {}}
        />
      </Panel>

      <Panel title="Recebimentos e vendas">
        <ListItem
          media={square(<IconReportMoney />)}
          mediaBadge={ali}
          title="Investimentos"
          description={["Ali", "Variável", "05/12"]}
          value="+R$ 800,00"
          valueTone="success"
          action={more("Investimentos")}
          onClick={() => {}}
        />
        <ListItem
          media={square(<IconHome />)}
          mediaBadge={lucas}
          title="Mesa"
          description={["Lucas", "Pix Lucas", "08/12"]}
          value="+R$ 800,00"
          valueTone="success"
          valueDescription={split(<IconUsers />, "Casal")}
          action={more("Mesa")}
          onClick={() => {}}
        />
      </Panel>

      <Panel title="Acertos">
        <ListItem
          media={square(<IconShoppingCart />)}
          mediaBadge={ali}
          title="Protetor Solar (2/2)"
          description={["Ali", card("xp", "XP Ali"), "Ontem"]}
          value="R$ 44,38"
          valueDescription="Ali deve"
          action={more("Protetor Solar")}
          onClick={() => {}}
        />
      </Panel>
    </div>
  ),
};
