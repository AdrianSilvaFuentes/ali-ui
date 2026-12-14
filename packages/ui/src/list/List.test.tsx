// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Avatar } from "../avatar/Avatar.tsx";
import { List, ListItem } from "./List.tsx";

afterEach(cleanup);

/** Violações de acessibilidade (o contraste de cor é testado nos tokens). */
async function violations(container: HTMLElement) {
  const result = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
  return result.violations.map((v) => v.id);
}

describe("List", () => {
  it("é uma lista, com um item para cada linha", () => {
    render(
      <List>
        <ListItem title="Uber" />
        <ListItem title="Giassi" />
      </List>,
    );
    expect(screen.getByRole("list")).toBeTruthy();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });

  it("põe a linha fina entre os itens, e não depois do último", () => {
    render(<List />);
    const { className } = screen.getByRole("list");
    expect(className).toContain("[&>li:not(:last-child)]:border-b");
    expect(className).toContain("[&>li]:border-subtle");
  });
});

describe("ListItem", () => {
  it("mostra título, badge, descrição, valor e o detalhe do valor, com espaços para o leitor de tela", () => {
    render(
      <List>
        <ListItem
          title="Lançamento"
          badge={<span>Status</span>}
          description={["Nome", "Cartão", "Ontem"]}
          value="R$ 5,19"
          valueDescription="Casal"
        />
      </List>,
    );
    expect(screen.getByRole("listitem").textContent).toBe(
      "Lançamento Status Nome· Cartão· Ontem R$ 5,19 Casal",
    );
  });

  it("põe um · entre os itens da descrição, escondido do leitor de tela", () => {
    const { container } = render(
      <List>
        <ListItem title="Uber" description={["Lucas", null, "XP", "Hoje"]} />
      </List>,
    );
    const dots = container.querySelectorAll("[data-slot=divider]");
    expect(dots).toHaveLength(2);
    for (const dot of dots) {
      expect(dot.getAttribute("aria-hidden")).toBe("true");
      expect(dot.textContent).toBe("·");
    }
  });

  it("sem onClick nem asChild é só leitura", () => {
    render(
      <List>
        <ListItem title="Ali" />
      </List>,
    );
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.queryByRole("link")).toBeNull();
  });

  it("com onClick vira um botão com o texto da linha, que não envia formulários", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <List>
        <ListItem title="Uber" value="R$ 12,40" description="hoje" onClick={onClick} />
      </List>,
    );
    const button = screen.getByRole("button", { name: "Uber hoje R$ 12,40" });
    expect(button.getAttribute("type")).toBe("button");
    await user.tab();
    expect(document.activeElement).toBe(button);
    await user.keyboard("{Enter}");
    await user.click(button);
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it("com asChild vira um link", () => {
    render(
      <List>
        <ListItem asChild title="Lucas">
          {/* biome-ignore lint/a11y/useAnchorContent: o texto vem da linha do ListItem. */}
          <a href="/lucas" />
        </ListItem>
      </List>,
    );
    const link = screen.getByRole("link", { name: "Lucas" });
    expect(link.getAttribute("href")).toBe("/lucas");
    expect(link.className).toContain("outline-focus");
  });

  it("a ação fica fora da área de toque da linha", async () => {
    const user = userEvent.setup();
    const onRow = vi.fn();
    const onAction = vi.fn();
    render(
      <List>
        <ListItem
          title="Empréstimo"
          onClick={onRow}
          action={
            <button type="button" onClick={onAction}>
              Recebi
            </button>
          }
        />
      </List>,
    );
    const action = screen.getByRole("button", { name: "Recebi" });
    expect(screen.getByRole("button", { name: "Empréstimo" }).contains(action)).toBe(false);
    await user.click(action);
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(onRow).not.toHaveBeenCalled();
  });

  it("o título corta e a descrição é cortada; valor, badge e detalhe do valor não encolhem", () => {
    render(
      <List>
        <ListItem
          title="Título"
          badge={<span>Badge</span>}
          description="Descrição"
          value="R$ 1,00"
          valueDescription="Casal"
        />
      </List>,
    );
    expect(screen.getByText("Título").className).toContain("truncate");
    const description = screen.getByText("Descrição").parentElement as HTMLElement;
    expect(description.className).toContain("overflow-hidden");
    expect(description.className).toContain("whitespace-nowrap");
    expect(screen.getByText("Badge").parentElement?.className).toContain("shrink-0");
    const right = screen.getByText("R$ 1,00").parentElement as HTMLElement;
    expect(right.className).toContain("shrink-0");
    expect(screen.getByText("R$ 1,00").className).toContain("tabular-nums");
  });

  it("o cursor de clique fica só no título, não na linha toda", () => {
    render(
      <List>
        <ListItem title="Uber" description="Hoje" onClick={() => {}} />
        <ListItem title="Leitura" />
      </List>,
    );
    expect(screen.getByRole("button", { name: "Uber Hoje" }).className).not.toContain(
      "cursor-pointer",
    );
    expect(screen.getByText("Uber").className).toContain("cursor-pointer");
    expect(screen.getByText("Leitura").className).not.toContain("cursor-pointer");
  });

  it("não tem hover nem canto: a linha sempre está dentro de uma lista ou de um painel", () => {
    render(
      <List>
        <ListItem title="Botão" onClick={() => {}} />
      </List>,
    );
    const item = screen.getByRole("listitem");
    const button = screen.getByRole("button");
    for (const el of [item, button]) {
      expect(el.className).not.toContain("hover:");
      expect(el.className).not.toContain("rounded");
    }
  });
});

describe("valueTone", () => {
  it.each([
    ["default", ["text-default"]],
    ["success", ["text-success"]],
    ["caution", ["text-caution"]],
    ["danger", ["text-danger"]],
    ["struck", ["text-subtle", "line-through"]],
  ] as const)("%s pinta o valor com %s", (tone, classes) => {
    render(
      <List>
        <ListItem title="Item" value="R$ 5,19" valueTone={tone} />
      </List>,
    );
    const { className } = screen.getByText("R$ 5,19");
    for (const c of classes) expect(className).toContain(c);
  });
});

describe("multiline", () => {
  it("o título e a descrição quebram linha, e a linha se alinha ao topo", () => {
    render(
      <List>
        <ListItem
          multiline
          title="Lucas lançou Mercado, R$ 230,00, Casal, no Nubank"
          description={["10:32", "Gasto"]}
          value="R$ 230,00"
          action={<button type="button">Ação</button>}
        />
      </List>,
    );
    const title = screen.getByText(/Lucas lançou/);
    expect(title.className).not.toContain("truncate");
    expect(screen.getByText("10:32").closest("[class*='text-body-sm']")?.className).toContain(
      "flex-wrap",
    );
    expect(screen.getByRole("listitem").firstElementChild?.className).toContain("items-start");
    expect(screen.getByRole("button", { name: "Ação" }).parentElement?.className).toContain(
      "self-start",
    );
  });

  it("sem multiline o título corta, e a linha fica centralizada", () => {
    render(
      <List>
        <ListItem title="Uber" />
      </List>,
    );
    expect(screen.getByText("Uber").className).toContain("truncate");
    expect(screen.getByRole("listitem").firstElementChild?.className).toContain("items-center");
  });
});

describe("extra", () => {
  it("fica embaixo da linha, fora do botão, alinhado com o texto depois da mídia", async () => {
    const onClick = vi.fn();
    const onExtra = vi.fn();
    render(
      <List>
        <ListItem
          media={<Avatar size="lg" name="Lucas" />}
          title="Lucas lançou Mercado"
          onClick={onClick}
          extra={
            <button type="button" onClick={onExtra}>
              Ver o que mudou
            </button>
          }
        />
      </List>,
    );
    const extraButton = screen.getByRole("button", { name: "Ver o que mudou" });
    expect(screen.getByRole("button", { name: /Lucas lançou/ }).contains(extraButton)).toBe(false);
    const slot = extraButton.closest("[data-slot=extra]");
    expect(slot?.className).toContain("pl-14");
    await userEvent.click(extraButton);
    expect(onExtra).toHaveBeenCalledOnce();
    expect(onClick).not.toHaveBeenCalled();
  });

  it("sem mídia, começa na borda", () => {
    render(
      <List>
        <ListItem title="Item" extra={<p>Mais</p>} />
      </List>,
    );
    expect(screen.getByText("Mais").closest("[data-slot=extra]")?.className).not.toContain("pl-14");
  });
});

describe("arrastar", () => {
  it("passa ref e style para o item da lista", () => {
    let node: HTMLLIElement | null = null;
    render(
      <List>
        <ListItem
          ref={(el) => {
            node = el;
          }}
          style={{ transform: "translateY(4px)" }}
          title="Vendas"
        />
      </List>,
    );
    const li = screen.getByRole("listitem");
    expect(node).toBe(li);
    expect(li.style.transform).toBe("translateY(4px)");
  });

  it("arrastando, a linha sobe por cima das outras", () => {
    render(
      <List>
        <ListItem dragging title="Vendas" />
        <ListItem title="Orçamento" />
      </List>,
    );
    const [dragged, other] = screen.getAllByRole("listitem");
    expect(dragged?.dataset.dragging).toBe("true");
    for (const c of ["bg-surface-overlay", "shadow-overlay", "z-10", "-mx-4", "px-4"])
      expect(dragged?.className).toContain(c);
    expect(other?.dataset.dragging).toBeUndefined();
    expect(other?.className).not.toContain("shadow-overlay");
  });
});

describe("mídia", () => {
  it("usa o Avatar como mídia, e o selo fica no canto com o anel da cor da linha", () => {
    render(
      <List>
        <ListItem
          title="Uber"
          media={<Avatar shape="square" size="xl" icon={<svg data-testid="icon" />} />}
          mediaBadge={<Avatar size="xs" name="Lucas" />}
        />
      </List>,
    );
    // A mídia é o próprio Avatar quadrado xl, sem nada feito à mão em volta.
    expect(screen.getByTestId("icon").closest(".size-12.rounded-lg")).toBeTruthy();
    const badge = screen.getByRole("img", { name: "Lucas" }).parentElement as HTMLElement;
    expect(badge.className).toContain("absolute");
    expect(badge.className).toContain("ring-2");
  });
});

describe("acessibilidade", () => {
  it("não tem problemas em nenhum dos modos", async () => {
    const { container } = render(
      <List>
        <ListItem
          media={<Avatar shape="square" size="xl" icon={<svg />} />}
          mediaBadge={<Avatar size="xs" name="Lucas" />}
          description={["Lucas", "XP"]}
          valueDescription="Casal"
          title="Uber"
          value="R$ 12,40"
          onClick={() => {}}
          action={<button type="button">Recebi</button>}
        />
        <ListItem asChild title="Lucas">
          {/* biome-ignore lint/a11y/useAnchorContent: o texto vem da linha do ListItem. */}
          <a href="/lucas" />
        </ListItem>
        <ListItem title="Ali" description="Só leitura" />
      </List>,
    );
    expect(await violations(container)).toEqual([]);
  });
});
