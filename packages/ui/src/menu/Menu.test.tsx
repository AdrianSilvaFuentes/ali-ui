// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Menu, MenuItem, MenuSeparator } from "./Menu.tsx";

afterEach(cleanup);

/**
 * Violações de acessibilidade. O contraste de cor é testado nos tokens. A regra "region" fica de
 * fora: o menu abre num portal fora de qualquer landmark, o que é certo para um menu flutuante.
 */
async function violations(container: HTMLElement) {
  const result = await axe.run(container, {
    rules: { "color-contrast": { enabled: false }, region: { enabled: false } },
  });
  return result.violations.map((v) => v.id);
}

function Example({ onEdit = () => {}, onDelete = () => {} }) {
  return (
    <Menu trigger={<button type="button">Mais opções</button>}>
      <MenuItem icon={<svg data-testid="icon" />} onSelect={onEdit}>
        Editar
      </MenuItem>
      <MenuItem disabled>Compartilhar</MenuItem>
      <MenuSeparator />
      <MenuItem destructive onSelect={onDelete}>
        Excluir
      </MenuItem>
    </Menu>
  );
}

describe("Menu", () => {
  it("abre com clique e mostra as ações como itens de menu", async () => {
    const user = userEvent.setup();
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "Mais opções" });
    expect(trigger.getAttribute("aria-haspopup")).toBe("menu");
    await user.click(trigger);
    expect(screen.getByRole("menu")).toBeTruthy();
    expect(screen.getAllByRole("menuitem").map((el) => el.textContent)).toEqual([
      "Editar",
      "Compartilhar",
      "Excluir",
    ]);
    expect(screen.getByRole("separator")).toBeTruthy();
  });

  it("escolher uma ação roda o onSelect e fecha o menu", async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();
    render(<Example onEdit={onEdit} />);
    await user.click(screen.getByRole("button", { name: "Mais opções" }));
    await user.click(screen.getByRole("menuitem", { name: "Editar" }));
    expect(onEdit).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("menu")).toBeNull();
  });

  it("funciona pelo teclado: abre, anda pulando o desabilitado, escolhe e devolve o foco", async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();
    render(<Example onDelete={onDelete} />);
    const trigger = screen.getByRole("button", { name: "Mais opções" });

    await user.tab();
    await user.keyboard("{Enter}");
    expect(document.activeElement?.textContent).toBe("Editar");
    await user.keyboard("{ArrowDown}");
    expect(document.activeElement?.textContent).toBe("Excluir");
    await user.keyboard("{Enter}");
    expect(onDelete).toHaveBeenCalledTimes(1);
    expect(document.activeElement).toBe(trigger);
  });

  it("Esc fecha e devolve o foco ao botão", async () => {
    const user = userEvent.setup();
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "Mais opções" });
    await user.click(trigger);
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it("item desabilitado é anunciado e não roda a ação", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <Menu trigger={<button type="button">Abrir</button>}>
        <MenuItem disabled onSelect={onSelect}>
          Compartilhar
        </MenuItem>
      </Menu>,
    );
    await user.click(screen.getByRole("button"));
    const item = screen.getByRole("menuitem", { name: "Compartilhar" });
    expect(item.getAttribute("aria-disabled")).toBe("true");
    await user.click(item);
    expect(onSelect).not.toHaveBeenCalled();
  });

  it("esconde o ícone do leitor de tela", async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.click(screen.getByRole("button"));
    expect(screen.getByTestId("icon").parentElement?.getAttribute("aria-hidden")).toBe("true");
  });

  it("o item destrutivo usa as cores de risco; o comum, as neutras", async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.click(screen.getByRole("button"));
    const del = screen.getByRole("menuitem", { name: "Excluir" }).className;
    expect(del).toContain("text-danger");
    expect(del).toContain("data-highlighted:bg-danger-subtle-hovered");
    const edit = screen.getByRole("menuitem", { name: "Editar" }).className;
    expect(edit).toContain("text-default");
    expect(edit).toContain("data-highlighted:bg-neutral-hovered");
    expect(edit).not.toContain("danger");
  });

  it("a lista tem o visual da lista do Select", async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.click(screen.getByRole("button"));
    const { className } = screen.getByRole("menu");
    for (const token of ["rounded-xl", "bg-surface", "ring-subtle", "shadow-overlay"]) {
      expect(className).toContain(token);
    }
  });

  it("não tem problemas de acessibilidade aberto", async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.click(screen.getByRole("button"));
    expect(await violations(document.body)).toEqual([]);
  });
});
